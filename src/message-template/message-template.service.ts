import { Inject, Injectable } from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import axios from 'axios';
import { db } from 'db/drizzle';
import { template } from 'db/drizzle/schema';

@Injectable()
export class MessageTemplateService {
  constructor(@Inject(REQUEST) private request: Request) {}

  async getAllTemplates(query: any) {
    const user = this.request['user'];
    let token = process.env.TOKEN_TAMPLATE;
    // console.log(token, 'inside token');
    // console.log(query, 'request');
    let url =
      'https://graph.facebook.com/v20.0/message_template_library?limit=25&language=en';

    if (query?.after) {
      url += `&after=${query.after}`;
    }
    if (query?.before) {
      url += `&before=${query.before}`;
    }
    if (query?.search) {
      url += `&search=${query?.search}`;
    }
    // console.log(url, 'url');
    try {
      const response = await axios.get(url, {
        // headers: { Authorization: `Bearer ${token}` },
      });

      console.log(response.data, 'response template');
      const filteredTemplates = {
        data: response.data.data.map((template) => {
          return {
            usecase: template.usecase,
            body: template.body,
            id: template.id,
            body_params: template.body_params,
            body_param_types: template.body_param_types,
            buttons: template.buttons
              ?.map((button) => ({
                text: button.text,
                url: button.url || null, // Only include buttons with URLs
              }))
              .filter((button) => button.url), // Exclude buttons without URLs
          };
        }),
        paging: {
          before:
            response.data.paging.previous &&
            response.data.paging.cursors.before,
          after:
            response.data.paging.next && response.data.paging.cursors.after,
        },
      };

      return filteredTemplates;
    } catch (error) {
      //   console.error(`Error`, error);
      return error;
    }
  }

  async getCustomeTemplate(query: any) {
    let token = process.env.TOKEN_TAMPLATE;
    console.log(token, 'inside token');
    console.log(query, 'request');
    let url =
      'https://graph.facebook.com/v20.0/318148164723105/message_templates';
    console.log(url, 'url');
    try {
      const response = await axios.get(url, {
        headers: { Authorization: `Bearer ${token}` },
      });

      console.log(response.data, 'response template');
      // const filteredTemplates = response.data;
      const filteredTemplates = {
        data: response.data.data.map((res) => {
          const headerComponent = res.components.find(
            (component) => component.type === 'HEADER',
          );
          const bodyComponent = res.components.find(
            (component) => component.type === 'BODY',
          );
          const ButtonComponent = res.components.find(
            (component) => component.type === 'BUTTONS',
          );

          return {
            templeteName: res.name,
            status: res.status,
            category: res.category,
            id: res.id,
            text: headerComponent ? headerComponent.text : '',
            body: bodyComponent ? bodyComponent.text : '',
            length:
              bodyComponent &&
              bodyComponent.example &&
              bodyComponent.example.body_text
                ? bodyComponent.example.body_text[0].length
                : 0,
            urlText: ButtonComponent && ButtonComponent.buttons[0].text,
            url: ButtonComponent && ButtonComponent.buttons[0].url,

            templeteParameter:
              bodyComponent &&
              bodyComponent.example &&
              bodyComponent.example.body_text
                ? bodyComponent.example.body_text[0]
                : [],
          };
        }),
        paging: {
          before:
            response.data.paging.previous &&
            response.data.paging.cursors.before,
          after:
            response.data.paging.next && response.data.paging.cursors.after,
        },
      };
      return filteredTemplates;
      console.log(filteredTemplates.data, 'dataa');
      // return await db.insert(template).values(filteredTemplates.data);
    } catch (error) {
      //   console.error(`Error`, error);
      return error;
    }
  }

  async getCustomeTemplateFromDatabase() {
    const data = await db.select().from(template);
    console.log(data);
    return { data: data };
  }
}
