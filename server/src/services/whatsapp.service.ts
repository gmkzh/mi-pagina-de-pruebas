import axios from 'axios';

import { env } from '../config/env';
import { logger } from '../config/logger';

const BASE_URL = 'https://graph.facebook.com/v19.0';

export class WhatsAppService {
  private client = axios.create({
    baseURL: `${BASE_URL}/${env.WHATSAPP_PHONE_NUMBER_ID}`,
    headers: {
      Authorization: `Bearer ${env.WHATSAPP_ACCESS_TOKEN}`,
      'Content-Type': 'application/json',
    },
  });

  public async sendTextMessage(to: string, body: string) {
    try {
      const payload = {
        messaging_product: 'whatsapp',
        to,
        type: 'text',
        text: { body },
      };

      const response = await this.client.post('/messages', payload);
      return response.data;
    } catch (error) {
      logger.error(error, 'Error enviando mensaje de WhatsApp');
      throw error;
    }
  }
}
