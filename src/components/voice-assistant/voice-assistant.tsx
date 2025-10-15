'use client';

import { useState, useRef, useEffect, MouseEvent as ReactMouseEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Mic, Loader2, Play, Pause } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { getIrrigationAdvice } from '@/ai/flows/chatbot-irrigation-advice';
import { getVoiceAssistedIrrigationRecommendation } from '@/ai/flows/voice-assisted-irrigation-recommendations';
import { cn } from '@/lib/utils';

type VoiceAssistantState = 'idle' | 'listening' | 'loading' | 'speaking';

export default function VoiceAssistant() {
  const [state, setState] = useState<VoiceAssistantState>('idle');
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const { toast } = useToast();
  const recognitionRef = useRef<any>(null);

  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Set initial position after component mounts on the client
    setPosition({ x: window.innerWidth - 80, y: window.innerHeight - 180 });

    // Clean up audio on component unmount
    return () => {
      if (audio) {
        audio.pause();
      }
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, [audio]); // Only re-run if audio object changes

  const handleMouseDown = (e: ReactMouseEvent<HTMLButtonElement>) => {
    if (state !== 'idle') return;

    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    };
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        setPosition({
          x: e.clientX - dragStartRef.current.x,
          y: e.clientY - dragStartRef.current.y,
        });
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);


  const handleVoiceCommand = () => {
    if (isDragging) return;
    if (audio) {
      audio.pause();
      setAudio(null);
      setIsPlaying(false);
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast({
        variant: 'destructive',
        title: 'Browser Not Supported',
        description: 'Your browser does not support speech recognition.',
      });
      return;
    }
    
    recognitionRef.current = new SpeechRecognition();
    recognitionRef.current.lang = 'ur-PK'; 
    recognitionRef.current.interimResults = false;

    recognitionRef.current.onstart = () => {
      setState('listening');
      toast({ title: 'Suniye...', description: 'Aapka sawaal poocho.' });
    };

    recognitionRef.current.onresult = async (event: any) => {
      const userQuery = event.results[0][0].transcript;
      setState('loading');
      toast({ title: 'Processing...', description: `You asked: "${userQuery}"`});
      
      try {
        const response = await getIrrigationAdvice({ query: userQuery });
        playTTS(response.advice);
      } catch (error) {
        console.error('Chatbot error:', error);
        toast({
          variant: 'destructive',
          title: 'Chatbot Error',
          description: 'Could not get advice.',
        });
        setState('idle');
      }
    };

    recognitionRef.current.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error);
      if (event.error === 'no-speech') {
        toast({ description: "Kuch poochiye... mic sun raha hai 🎙️" });
      } else {
        toast({
          variant: 'destructive',
          title: 'Mic Error',
          description: 'Could not recognize speech.',
        });
      }
      setState('idle');
    };
    
    recognitionRef.current.onend = () => {
       if (state === 'listening') {
        setState('idle');
      }
    };

    recognitionRef.current.start();
  };

  const playTTS = async (text: string) => {
    try {
      const response = await getVoiceAssistedIrrigationRecommendation({
        soilMoisture: Math.floor(Math.random() * 60) + 20,
        rainForecastInDays: Math.floor(Math.random() * 50),
        cropType: 'wheat',
        growthStage: 'vegetative',
        previousIrrigationPattern: `Last irrigated ${Math.floor(Math.random() * 5) + 1} days ago`,
      });
      const newAudio = new Audio(response.recommendation);
      
      newAudio.onplay = () => {
        setState('speaking');
        setIsPlaying(true);
      };
      newAudio.onpause = () => setIsPlaying(false);
      newAudio.onended = () => {
        setIsPlaying(false);
        setAudio(null);
        setState('idle');
      };
      
      setAudio(newAudio);
      newAudio.play();
    } catch (error) {
       console.error('TTS error:', error);
        toast({
          variant: 'destructive',
          title: 'Audio Error',
          description: 'Could not play voice recommendation.',
        });
        setState('idle');
    }
  };


  const togglePlayback = () => {
    if (audio) {
      if (isPlaying) {
        audio.pause();
      } else {
        audio.play();
      }
    }
  };

  const getButtonState = () => {
    switch (state) {
      case 'loading':
        return { icon: <Loader2 className="h-8 w-8 animate-spin" />, disabled: true, color: 'bg-gray-400' };
      case 'listening':
        return { icon: <Mic className="h-8 w-8" />, disabled: false, color: 'bg-amber-500 animate-pulse' };
      case 'speaking':
        return { icon: isPlaying ? <Pause className="h-8 w-8" /> : <Play className="h-8 w-8" />, disabled: false, color: 'bg-green-800' };
      case 'idle':
      default:
        return { icon: <Mic className="h-8 w-8" />, disabled: false, color: 'btn-gradient' };
    }
  };

  const { icon, disabled, color } = getButtonState();
  const clickAction = isDragging ? undefined : (state === 'speaking' ? togglePlayback : handleVoiceCommand);


  return (
    <Button
      ref={buttonRef}
      variant="secondary"
      size="icon"
      onMouseDown={handleMouseDown}
      onClick={clickAction}
      disabled={disabled}
      style={{ 
        position: 'fixed', 
        left: position.x, 
        top: position.y,
        cursor: state === 'idle' ? (isDragging ? 'grabbing' : 'grab') : 'default',
        touchAction: 'none'
      }}
      className={cn("h-16 w-16 rounded-full shadow-lg text-white z-50", color)}
    >
      {icon}
      <span className="sr-only">Voice Assistant</span>
    </Button>
  );
}
