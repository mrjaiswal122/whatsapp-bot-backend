// webhook.service.ts
import { Injectable } from '@nestjs/common';
import axios from 'axios';
import { db } from 'db/drizzle';
import { messagesHistoryTable } from 'db/drizzle/schema';
import { eq } from 'drizzle-orm';

@Injectable()
export class WebhookService {
  async processWebhook(body: any) {
    console.log('Incoming webhook message:', JSON.stringify(body, null, 2));

    const message = body.entry?.[0]?.changes?.[0]?.value?.messages?.[0];
    // const status = body.entry?.[0]?.changes?.[0]?.statuses?.[0];
    const status = body.entry?.[0]?.changes?.[0]?.value?.statuses?.[0]?.status;
    const messageId = body.entry?.[0]?.changes?.[0]?.value?.statuses?.[0]?.id;
    console.log(status, ' and ', messageId);
    if (status === 'delivered' || status === 'sent' || status === 'read') {
      await db
        .update(messagesHistoryTable)
        .set({ message_status: status })
        .where(eq(messagesHistoryTable.messageId, messageId));
    }

    if (message?.type === 'text') {
      const businessPhoneNumberId =
        body.entry?.[0]?.changes?.[0]?.value?.metadata?.phone_number_id;

      const GRAPH_API_TOKEN = process.env.GRAPH_API_TOKEN;

      await axios({
        method: 'POST',
        url: `https://graph.facebook.com/v18.0/${businessPhoneNumberId}/messages`,
        headers: {
          Authorization: `Bearer ${GRAPH_API_TOKEN}`,
        },
        data: {
          messaging_product: 'whatsapp',
          to: message.from,
          text: { body: 'Abey salley message kaiko kiya' },
          context: {
            message_id: message.id,
          },
        },
      });

      await axios({
        method: 'POST',
        url: `https://graph.facebook.com/v18.0/${businessPhoneNumberId}/messages`,
        headers: {
          Authorization: `Bearer ${GRAPH_API_TOKEN}`,
        },
        data: {
          messaging_product: 'whatsapp',
          status: 'read',
          message_id: message.id,
        },
      });
    }
  }
}
