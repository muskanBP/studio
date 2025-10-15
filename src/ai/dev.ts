import { config } from 'dotenv';
config();

import '@/ai/flows/daily-irrigation-notifications.ts';
import '@/ai/flows/voice-assisted-irrigation-recommendations.ts';
import '@/ai/flows/chatbot-irrigation-advice.ts';