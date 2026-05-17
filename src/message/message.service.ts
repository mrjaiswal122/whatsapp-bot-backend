import { Inject, Injectable } from '@nestjs/common';
import { MessageDto } from './message.validation';
import { db } from 'db/drizzle';
import {
  customersTable,
  messagesHistoryTable,
  template,
} from 'db/drizzle/schema';
import { desc, eq, inArray } from 'drizzle-orm';
import axios from 'axios';
import { ClientProxy } from '@nestjs/microservices';
import { throwCustomBadRequest } from 'utils/error';
import { REQUEST } from '@nestjs/core';

@Injectable()
export class MessageService {
  constructor(
    @Inject('ORDERS_SERVICE') private rabbitClient: ClientProxy,
    @Inject(REQUEST) private request: Request,
  ) {}

  async sendmessage(message: MessageDto) {
    console.log(
      message.customerId,
      message.message,
      message.templetId,
      message.parameter,
    );
    const customers = await db
      .select()
      .from(customersTable)
      .where(inArray(customersTable.id, message.customerId));

    if (customers.length === 0) {
      throw new Error('No customers found for the given IDs');
    }

    // Do something with the customer details
    const customerNumbers = customers.map(
      // (customer) => `${customer.countryCode}${customer.mobileNumber}`,
      (customer) => ({
        customerId: customer.id,
        phoneNumber: `${customer.countryCode}${customer.mobileNumber}`,
        userId: customer.userId,
      }),
    );
    console.log(customerNumbers, 'customerNumbers');
    // let token =
    //   'EAALnRdoGzawBOxYUeA19vbSXCp2zTf11K5g0jUfy7BMnDWzCvEIF8Ou6cgIgoPNEbJeO2b84ehIZCLf9MBcPP0fx2VePtJkJlkJiOyXyJi8R5Dd4TXmjJSBhoH4WT2EkMQ7fxHnB2XE9F5GGx2x6yAdm2Q9GiQ2uQZBAW4Jh29e1X0uUcwajt2aX8zXKTZCf5crEIY7AZBborX5NF8wZD';
    let templateData = null;
    if (message.templetId) {
      templateData = await db
        .select({
          templeteName: template.templeteName,
          templatePerameter: template.templeteParameter,
        })
        .from(template)
        .where(eq(template.id, message.templetId));
      console.log(templateData[0], 'dataaaaaaaaaaa');

      if (!templateData || !templateData.length) {
        throwCustomBadRequest('template_empty', 'template does not exist');
      }
      console.log(
        templateData[0]['templatePerameter'],
        "templateData[0]['templatePerameter']",
      );
      if (
        templateData[0]['templatePerameter'].length !== message.parameter.length
      ) {
        throwCustomBadRequest(
          'templete',
          `Please provide ${templateData[0]['templatePerameter']} parameter`,
        );
      }
    }
    // console.log(customers);
    // console.log(customerNumbers);
    console.log(message.templetId);
    for (const number of customerNumbers) {
      let data = null;
      if (message.templetId) {
        data = {
          messaging_product: 'whatsapp',
          to: number.phoneNumber,
          type: 'template',
          template: {
            name: templateData[0]['templeteName'],
            language: {
              code: 'en_US',
            },
          },
        };
        const perameters = message.parameter.map((text) => ({
          type: 'text',
          text: text,
        }));
        if (perameters.length) {
          data['template']['components'] = [
            {
              type: 'body',
              parameters: perameters,
            },
          ];
        }
      } else {
        data = {
          messaging_product: 'whatsapp',
          to: number.phoneNumber,
          text: { body: message.message },
        };
      }

      console.log(data);
      const allData = {
        data: data,
        customeId: number.customerId,
        userId: number.userId,
      };
      if (message.templetId) {
        allData['templetId'] = message.templetId;
      }

      if (message.parameter) {
        allData['parameter'] = message.parameter;
      }
      if (message.message) {
        allData['message'] = message.message;
      }

      console.log(allData);

      this.rabbitClient.emit('order-placed', allData);

      // this.rabbitClient.emit('order-placed', data);
      // try {
      //   const response = await axios.post(
      //     'https://graph.facebook.com/v19.0/341402439059500/messages',
      //     data,
      //     { headers: { Authorization: `Bearer ${token}` } },
      //   );
      //   console.log(`Message sent to ${number}:`, response.data);
      // } catch (error) {
      //   console.error(`Error sending message to ${number}:`, error);
      //   // Optionally handle the error (e.g., continue sending to other numbers)
      // }
    }
    return 'Messages sent';
  }

  async getAllCustomer() {
    const user = this.request['user'];
    console.log(user, 'user');
    // const customerId = await db
    //   .select({
    //     id: messagesHistoryTable.customerId,
    //   })
    //   .from(messagesHistoryTable)
    //   .where(eq(messagesHistoryTable.userId, user.id))
    //   .orderBy(desc(messagesHistoryTable.updatedAt));
    // console.log(customerId, 'customerId');
    // const customerIdArray = customerId.map((customer) => customer.id);
    // console.log(customerIdArray, 'customerIdArray');

    // // Fetch the customer details for all customer IDs in the array using inArray
    // const customerDetails = await db
    //   .select()
    //   .from(customersTable)
    //   .where(inArray(customersTable.id, customerIdArray));

    const customerDetails = await db
      .select()
      .from(customersTable)
      .where(
        inArray(
          customersTable.id,
          db
            .select({ id: messagesHistoryTable.customerId })
            .from(messagesHistoryTable)
            .where(eq(messagesHistoryTable.userId, user.id))
            .orderBy(desc(messagesHistoryTable.updatedAt)), // Order by `updatedAt` in descending order
        ),
      );
    console.log(customerDetails, 'customerDetails');
    return customerDetails;
  }

  async getAllMessage(id: number) {
    const messages = await db
      .select({
        message: messagesHistoryTable.message,
      })
      // .select()
      .from(messagesHistoryTable)
      .where(eq(messagesHistoryTable.customerId, id))
      .orderBy(desc(messagesHistoryTable.updatedAt));

    console.log(messages, 'messages');
    return messages;
  }
}
