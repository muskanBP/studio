'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Mic, Loader2, Play, Pause } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { getVoiceAssistedIrrigationRecommendation } from '@/ai/flows/voice-assisted-irrigation-recommendations';

export default function VoiceAssistant() {
  const [isLoading, setIsLoading] = useState(false);
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const { toast } = useToast();

  const handleVoiceCommand = async () => {
    setIsLoading(true);
    if(audio) {
      audio.pause();
      setAudio(null);
      setIsPlaying(false);
    }

    try {
      // In a real app, you would get this data from state or sensors.
      const dynamicInput = {
        soilMoisture: Math.floor(Math.random() * 60) + 20, // Random moisture between 20-80%
        rainForecastInDays: Math.floor(Math.random() * 50), // Random rain between 0-50mm
        cropType: 'wheat',
        growthStage: 'vegetative',
        previousIrrigationPattern: `Last irrigated ${Math.floor(Math.random() * 5) + 1} days ago`,
      };
      const response = await getVoiceAssistedIrrigationRecommendation(dynamicInput);
      
      const newAudio = new Audio(response.recommendation);
      newAudio.onplay = () => setIsPlaying(true);
      newAudio.onpause = () => setIsPlaying(false);
      newAudio.onended = () => {
        setIsPlaying(false);
        setAudio(null);
      };

      setAudio(newAudio);
      newAudio.play();

    } catch (error) {
      console.error('Voice assistant error:', error);
      toast({
        variant: 'destructive',
        title: 'Voice Error',
        description: 'Could not get voice recommendation.',
      });
    } finally {
      setIsLoading(false);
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


  return (
    <Button
      variant="secondary"
      size="icon"
      onClick={audio ? togglePlayback : handleVoiceCommand}
      className="fixed bottom-4 right-4 h-16 w-16 rounded-full shadow-lg bg-secondary hover:bg-secondary/90"
    >
      {isLoading ? (
        <Loader2 className="h-8 w-8 animate-spin text-secondary-foreground" />
      ) : isPlaying ? (
        <Pause className="h-8 w-8 text-secondary-foreground" />
      ) : audio ? (
        <Play className="h-8 w-8 text-secondary-foreground" />
      ) : (
        <Mic className="h-8 w-8 text-secondary-foreground" />
      )}
      <span className="sr-only">Voice Assistant</span>
    </Button>
  );
}
