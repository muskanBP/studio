'use client';
import { useState } from 'react';
import type { SendDailyIrrigationNotificationOutput } from '@/ai/flows/daily-irrigation-notifications';
import { RecommendationCard } from './recommendation-card';
import { ControlPanel } from './control-panel';
import { WeatherCard } from './weather-card';
import { IrrigationHistoryTable } from './irrigation-history-table';

export default function PageClient() {
  const [recommendation, setRecommendation] = useState<SendDailyIrrigationNotificationOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRecommendation = (data: SendDailyIrrigationNotificationOutput | null, error?: string) => {
    setRecommendation(data);
    setError(error || null);
  };

  return (
    <div className="grid gap-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RecommendationCard recommendation={recommendation} isLoading={isLoading} />
        </div>
        <div className="space-y-6">
          <ControlPanel setRecommendation={handleRecommendation} setIsLoading={setIsLoading} />
          <WeatherCard />
        </div>
      </div>
      <div>
        <IrrigationHistoryTable />
      </div>
    </div>
  );
}
