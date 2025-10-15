'use client';
import { useState } from 'react';
import type { SendDailyIrrigationNotificationOutput } from '@/ai/flows/daily-irrigation-notifications';
import { RecommendationCard } from './recommendation-card';
import { ControlPanel } from './control-panel';
import { WeatherCard } from './weather-card';
import { IrrigationHistoryTable } from './irrigation-history-table';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Sprout } from 'lucide-react';

export default function DashboardPage() {
  const [recommendation, setRecommendation] = useState<SendDailyIrrigationNotificationOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRecommendation = (data: SendDailyIrrigationNotificationOutput | null, error?: string) => {
    setRecommendation(data);
    setError(error || null);
  };

  return (
    <div className="space-y-6">
       <h1 className="text-3xl font-bold font-headline">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="md:col-span-2 lg:col-span-1">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <Sprout className="text-primary" />
              Current Crop
              </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">Wheat</p>
            <p className="text-muted-foreground">Vegetative Stage</p>
          </CardContent>
        </Card>
        <div className="md:col-span-2 lg:col-span-2">
            <WeatherCard />
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RecommendationCard recommendation={recommendation} isLoading={isLoading} />
        </div>
        <div className="lg:col-span-1">
          <ControlPanel setRecommendation={handleRecommendation} setIsLoading={setIsLoading} />
        </div>
      </div>
      <div>
        <IrrigationHistoryTable />
      </div>
    </div>
  );
}
