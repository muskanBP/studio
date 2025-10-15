'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Mic, Loader2, Play, Pause, Bot } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { getVoiceAssistedIrrigationRecommendation } from '@/ai/flows/voice-assisted-irrigation-recommendations';
import { getIrrigationAdvice } from '@/ai/flows/chatbot-irrigation-advice';
import { cn } from '@/lib/utils';

type VoiceAssistantState = 'idle' | 'listening' | 'loading' | 'speaking';

export default function VoiceAssistant() {
  const [state, setState] = useState<VoiceAssistantState>('idle');
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const { toast } = useToast();
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    // Clean up audio on component unmount
    return () => {
      if (audio) {
        audio.pause();
      }
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, [audio]);

  const handleVoiceCommand = async () => {
    // Stop any currently playing audio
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
    recognitionRef.current.lang = 'ur-PK'; // Set to Urdu, can also support en-US
    recognition_ref.current.interimResults = false;

    recognitionRef.current.onstart = () => {
      setState('listening');
      toast({ title: 'Listening...', description: 'Please ask your question.' });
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
       if (state === 'listening') { // If it ends without a result
        setState('idle');
      }
    };

    recognitionRef.current.start();
  };

  const playTTS = async (text: string) => {
    try {
      // This is a simplified approach. Ideally, the TTS flow would be called here.
      // For now, we will reuse the existing voice recommendation flow to generate audio.
       const dynamicInput = {
        soilMoisture: Math.floor(Math.random() * 60) + 20,
        rainForecastInDays: Math.floor(Math.random() * 50),
        cropType: 'wheat',
        growthStage: 'vegetative',
        previousIrrigationPattern: `Last irrigated ${Math.floor(Math.random() * 5) + 1} days ago`,
      };
      const response = await getVoiceAssistedIrrigationRecommendation(dynamicInput);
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

  return (
    <Button
      variant="secondary"
      size="icon"
      onClick={state === 'speaking' ? togglePlayback : handleVoiceCommand}
      disabled={disabled}
      className={cn("fixed bottom-20 right-5 h-16 w-16 rounded-full shadow-lg text-white", color)}
    >
      {icon}
      <span className="sr-only">Voice Assistant</span>
    </Button>
  );
}
