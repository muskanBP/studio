'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Droplet, CloudRain, Hourglass, Loader2, BrainCircuit } from 'lucide-react';
import type { SendDailyIrrigationNotificationOutput } from '@/ai/flows/daily-irrigation-notifications';
import { cn } from '@/lib/utils';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

interface RecommendationCardProps {
  recommendation: SendDailyIrrigationNotificationOutput | null;
  isLoading: boolean;
}

const RecommendationIcon = ({ recommendation, isLoading }: RecommendationCardProps) => {
  if (isLoading) {
    return <Loader2 className="w-12 h-12 animate-spin text-primary" />;
  }

  if (!recommendation) {
    return <Hourglass className="w-12 h-12 text-muted-foreground" />;
  }

  if (recommendation.shouldIrrigate) {
    return <Droplet className="w-12 h-12 text-blue-500" />;
  }

  return <CloudRain className="w-12 h-12 text-gray-500" />;
};

export function RecommendationCard({ recommendation, isLoading }: RecommendationCardProps) {
  const getCardStyles = () => {
    if (isLoading || !recommendation) return 'bg-card';
    return recommendation.shouldIrrigate ? 'bg-blue-50 border-blue-200' : 'bg-gray-50 border-gray-200';
  };
  
  const titleText = recommendation?.shouldIrrigate
    ? 'Irrigation Recommended'
    : 'No Irrigation Needed';

  return (
    <Card className="h-full">
       <CardHeader>
        <CardTitle className="font-headline text-2xl font-bold flex items-center gap-2">
            <BrainCircuit className="w-7 h-7 text-primary" />
            Today's Recommendation
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
           <div className="flex flex-col items-center justify-center h-48 gap-4">
            <Loader2 className="w-16 h-16 animate-spin text-primary" />
            <p className="text-muted-foreground">Analyzing data...</p>
          </div>
        ) : recommendation ? (
            <Alert className={cn('flex flex-col md:flex-row items-center gap-6 text-center md:text-left', getCardStyles())}>
                <div className="flex-shrink-0">
                    <RecommendationIcon recommendation={recommendation} isLoading={isLoading} />
                </div>
                <div>
                    <AlertTitle className="text-xl font-bold text-foreground">{titleText}</AlertTitle>
                    <AlertDescription className="text-md text-muted-foreground mt-1">
                        {recommendation.message}
                        {recommendation.shouldIrrigate && ` Amount: ${recommendation.amount}`}
                    </AlertDescription>
                </div>
            </Alert>
        ) : (
            <div className="flex flex-col items-center justify-center h-48 gap-4 text-center">
                <Hourglass className="w-16 h-16 text-muted-foreground" />
                <p className="text-muted-foreground">Enter crop and soil data to get your first AI-powered irrigation recommendation.</p>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
