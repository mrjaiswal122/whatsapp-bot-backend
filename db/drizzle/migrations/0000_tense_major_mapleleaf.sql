CREATE TABLE IF NOT EXISTS "customers_table" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"mobile_number" text NOT NULL,
	"email" text NOT NULL,
	"company_name" text NOT NULL,
	"user_id" integer NOT NULL,
	"country_code" text DEFAULT '+91' NOT NULL,
	"tags" jsonb DEFAULT '[]'::jsonb,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "messages_history" (
	"id" serial PRIMARY KEY NOT NULL,
	"message_status" text NOT NULL,
	"user_id" integer,
	"customer_id" integer,
	"message_id" text,
	"message" text,
	"templete_id" integer,
	"tags" jsonb DEFAULT '[]'::jsonb,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "template" (
	"id" serial PRIMARY KEY NOT NULL,
	"template_id" serial NOT NULL,
	"templete_name" text NOT NULL,
	"template_parameter" jsonb DEFAULT '[]'::jsonb,
	"status" text NOT NULL,
	"category" text,
	"text" text,
	"body" text,
	"length" integer,
	"urlText" text,
	"url" text,
	CONSTRAINT "template_template_id_unique" UNIQUE("template_id")
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "tokens_table" (
	"id" serial PRIMARY KEY NOT NULL,
	"token" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	"is_blacklisted" boolean DEFAULT false,
	"exp" timestamp NOT NULL,
	"user_id" integer NOT NULL,
	CONSTRAINT "tokens_table_token_unique" UNIQUE("token")
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "users_table" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"company_name" text NOT NULL,
	"email" text NOT NULL,
	"password" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "users_table_email_unique" UNIQUE("email")
);
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "customers_table" ADD CONSTRAINT "customers_table_user_id_users_table_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users_table"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "tokens_table" ADD CONSTRAINT "tokens_table_user_id_users_table_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users_table"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
