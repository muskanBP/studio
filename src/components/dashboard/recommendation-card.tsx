'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Droplet, CloudRain, Hourglass, Loader2 } from 'lucide-react';
import type { SendDailyIrrigationNotificationOutput } from '@/ai/flows/daily-irrigation-notifications';
import { cn } from '@/lib/utils';

interface RecommendationCardProps {
  recommendation: SendDailyIrrigationNotificationOutput | null;
  isLoading: boolean;
}

const RecommendationIcon = ({ recommendation, isLoading }: RecommendationCardProps) => {
  if (isLoading) {
    return <Loader2 className="w-16 h-16 animate-spin text-primary" />;
  }

  if (!recommendation) {
    return <Hourglass className="w-16 h-16 text-muted-foreground" />;
  }

  if (recommendation.shouldIrrigate) {
    return <Droplet className="w-16 h-16 text-blue-500" />;
  }

  return <CloudRain className="w-16 h-16 text-gray-500" />;
};

export function RecommendationCard({ recommendation, isLoading }: RecommendationCardProps) {
  const getCardStyles = () => {
    if (isLoading || !recommendation) return 'bg-card';
    return recommendation.shouldIrrigate ? 'bg-blue-50 border-blue-200' : 'bg-gray-50 border-gray-200';
  };

  const getTitle = () => {
    if (isLoading) return 'Analyzing Data...';
    if (!recommendation) return 'Awaiting Input';
    if (recommendation.shouldIrrigate) return 'Irrigation Recommended';
    return 'No Irrigation Needed';
  };

  const getMessage = () => {
    if (isLoading) return 'Please wait while we process the data for your crops.';
    if (!recommendation) return 'Fill out the control panel to get your irrigation advice.';
    return recommendation.message;
  };

  const getDetails = () => {
    if (!recommendation || !recommendation.shouldIrrigate) return null;
    return `Recommended Amount: ${recommendation.amount}`;
  };

  return (
    <Card className={cn('transition-colors', getCardStyles())}>
      <CardHeader>
        <CardTitle className="text-2xl font-headline">{getTitle()}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
          <div className="flex-shrink-0">
            <RecommendationIcon recommendation={recommendation} isLoading={isLoading} />
          </div>
          <div>
            <p className="text-xl font-bold text-foreground">{getMessage()}</p>
            {getDetails() && <p className="text-md text-muted-foreground mt-1">{getDetails()}</p>}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
