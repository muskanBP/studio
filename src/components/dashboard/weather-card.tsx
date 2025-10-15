'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sun, Cloud, CloudRain, Zap, CloudDrizzle } from 'lucide-react';

const weatherData = {
  current: {
    temp: 32,
    condition: 'Sunny',
    icon: <Sun className="w-10 h-10 text-secondary" />,
  },
  forecast: [
    { day: 'Mon', temp: 34, icon: <Sun className="w-6 h-6 text-secondary" /> },
    { day: 'Tue', temp: 31, icon: <Cloud className="w-6 h-6 text-gray-400" /> },
    { day: 'Wed', temp: 28, icon: <CloudRain className="w-6 h-6 text-blue-400" /> },
    { day: 'Thu', temp: 29, icon: <CloudDrizzle className="w-6 h-6 text-blue-300" /> },
  ],
};

export function WeatherCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Weather Forecast</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            {weatherData.current.icon}
            <div>
              <p className="text-4xl font-bold">{weatherData.current.temp}°C</p>
              <p className="text-muted-foreground">{weatherData.current.condition}</p>
            </div>
          </div>
        </div>
        <div className="flex justify-between text-center">
          {weatherData.forecast.map((day) => (
            <div key={day.day} className="flex flex-col items-center space-y-1">
              <p className="text-sm font-medium text-muted-foreground">{day.day}</p>
              {day.icon}
              <p className="text-sm font-semibold">{day.temp}°C</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
