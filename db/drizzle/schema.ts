import { relations } from 'drizzle-orm';
import {
  integer,
  pgTable,
  serial,
  text,
  timestamp,
  boolean,
  jsonb,
  bigint,
} from 'drizzle-orm/pg-core';

export const usersTable = pgTable('users_table', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  companyName: text('company_name').notNull(),
  email: text('email').notNull().unique(),
  password: text('password').notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at')
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
});

export const usersRelations = relations(usersTable, ({ many }) => ({
  tokan: many(tokensTable),
  customers: many(customersTable),
}));

export const tokensTable = pgTable('tokens_table', {
  id: serial('id').primaryKey(),
  token: text('token').notNull().unique(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at')
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
  isBlacklisted: boolean('is_blacklisted').default(false),
  // tokenType: text('token_type').notNull(),
  exp: timestamp('exp').notNull(),
  userId: integer('user_id')
    .notNull()
    .references(() => usersTable.id, {
      onDelete: 'cascade',
    }),
  // userId: integer('user_id')
  //   .notNull()
  //   .references(() => usersTable.id, { onDelete: 'cascade' }),
});

export const tokanRelations = relations(tokensTable, ({ one }) => ({
  author: one(usersTable, {
    fields: [tokensTable.userId],
    references: [usersTable.id],
  }),
}));

export type InsertUser = typeof usersTable.$inferInsert;
export type SelectUser = typeof usersTable.$inferSelect;

export type InsertToken = typeof tokensTable.$inferInsert;
export type SelectToken = typeof tokensTable.$inferSelect;

export const customersTable = pgTable('customers_table', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  mobileNumber: text('mobile_number').notNull(),
  email: text('email').notNull(),
  companyName: text('company_name').notNull(),
  userId: integer('user_id')
    .notNull()
    .references(() => usersTable.id, {
      onDelete: 'cascade',
    }),
  countryCode: text('country_code').notNull().default('+91'), // Add countryCode field
  // tags: textArray('tags').default([]), // Add tags field as an array of strings with a default empty array
  tags: jsonb('tags').default([]),
  // country code +91
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at')
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),

  // tags array of strings ["Fdsaf", "fdsfdsf", "Fdsfds"]
});

export const customersRelations = relations(customersTable, ({ one }) => ({
  user: one(usersTable, {
    fields: [customersTable.userId],
    references: [usersTable.id],
  }),
}));

export type InsertCustomer = typeof customersTable.$inferInsert;
export type SelectCustomer = typeof customersTable.$inferSelect;

export const messagesHistoryTable = pgTable('messages_history', {
  id: serial('id').primaryKey(),
  message_status: text('message_status').notNull(),
  userId: integer('user_id'),
  customerId: integer('customer_id'),
  messageId: text('message_id'), //whatsapp message
  message: text('message'),
  templetId: integer('templete_id'),
  parameter: jsonb('tags').default([]),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at')
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
});

export const template = pgTable('template', {
  id: serial('id').primaryKey(),
  template_id: bigint('template_id', { mode: 'bigint' }).unique(),
  templeteName: text('templete_name').notNull(),
  templeteParameter: jsonb('template_parameter').default([]),
  status: text('status').notNull(),
  category: text('category'),
  text: text('text'),
  body: text('body'),
  length: integer('length'),
  urlText: text('urlText'),
  url: text('url'),
});
