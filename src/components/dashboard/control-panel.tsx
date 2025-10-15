'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { sendDailyIrrigationNotification } from '@/ai/flows/daily-irrigation-notifications';
import type { SendDailyIrrigationNotificationOutput } from '@/ai/flows/daily-irrigation-notifications';
import { Loader2 } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const formSchema = z.object({
  soilMoisture: z.coerce.number().min(0).max(100, 'Must be between 0 and 100'),
  rainForecast: z.coerce.number().min(0).max(100, 'Must be between 0 and 100'),
  cropType: z.string().min(1, 'Crop type is required'),
  growthStage: z.string().min(1, 'Growth stage is required'),
  previousIrrigation: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: 'Invalid date format',
  }),
});

type ControlPanelFormValues = z.infer<typeof formSchema>;

interface ControlPanelProps {
  setRecommendation: (data: SendDailyIrrigationNotificationOutput | null, error?: string) => void;
  setIsLoading: (isLoading: boolean) => void;
}

export function ControlPanel({ setRecommendation, setIsLoading }: ControlPanelProps) {
  const form = useForm<ControlPanelFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      soilMoisture: 35,
      rainForecast: 10,
      cropType: 'wheat',
      growthStage: 'vegetative',
      previousIrrigation: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    },
  });

  const { isSubmitting } = form.formState;

  async function onSubmit(values: ControlPanelFormValues) {
    setIsLoading(true);
    setRecommendation(null);
    try {
      const result = await sendDailyIrrigationNotification(values);
      setRecommendation(result);
    } catch (error) {
      console.error(error);
      setRecommendation(null, 'Failed to get recommendation.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Control Panel</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="soilMoisture"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Soil Moisture (%)</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="e.g., 35" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="rainForecast"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Rain Forecast (3 days, %)</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="e.g., 10" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="cropType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Crop Type</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a crop" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="wheat">Wheat</SelectItem>
                      <SelectItem value="sugarcane">Sugarcane</SelectItem>
                      <SelectItem value="cotton">Cotton</SelectItem>
                      <SelectItem value="rice">Rice</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="growthStage"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Growth Stage</FormLabel>
                   <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a stage" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="seedling">Seedling</SelectItem>
                      <SelectItem value="vegetative">Vegetative</SelectItem>
                      <SelectItem value="flowering">Flowering</SelectItem>
                      <SelectItem value="maturity">Maturity</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="previousIrrigation"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Previous Irrigation Date</FormLabel>
                  <FormControl>
                    <Input type="date" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Get Advice
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
