-- Čo? Kde? Kam? event schema (greenfield migration)
-- Drop legacy story/audio tables if they exist, then create event tables.

DROP TABLE IF EXISTS "playback_history" CASCADE;
DROP TABLE IF EXISTS "story_ratings" CASCADE;
DROP TABLE IF EXISTS "story_likes" CASCADE;
DROP TABLE IF EXISTS "story_collections" CASCADE;
DROP TABLE IF EXISTS "user_free_stories" CASCADE;
DROP TABLE IF EXISTS "story_purchases" CASCADE;
DROP TABLE IF EXISTS "credit_transactions" CASCADE;
DROP TABLE IF EXISTS "user_credits" CASCADE;
DROP TABLE IF EXISTS "subscriptions" CASCADE;
DROP TABLE IF EXISTS "userAccess" CASCADE;
DROP TABLE IF EXISTS "stories" CASCADE;

DO $$ BEGIN
  CREATE TYPE "public"."event_category" AS ENUM('koncerty', 'festivaly', 'jedlo-pitie', 'rodina', 'sport', 'biznis', 'kultura', 'nocny-zivot');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE TYPE "public"."event_status" AS ENUM('draft', 'published', 'hidden');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE TYPE "public"."promotion_type" AS ENUM('featured', 'top', 'spotlight');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE TYPE "public"."event_promotion_status" AS ENUM('pending', 'active', 'expired');
EXCEPTION WHEN duplicate_object THEN null; END $$;

CREATE TABLE IF NOT EXISTS "organizers" (
  "id" text PRIMARY KEY NOT NULL,
  "user_id" text REFERENCES "user"("id") ON DELETE cascade,
  "name" text NOT NULL,
  "logo" text,
  "description" text,
  "website" text,
  "created_at" timestamp DEFAULT now() NOT NULL,
  "updated_at" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE IF NOT EXISTS "events" (
  "id" text PRIMARY KEY NOT NULL,
  "organizer_id" text REFERENCES "organizers"("id") ON DELETE set null,
  "created_by_user_id" text REFERENCES "user"("id") ON DELETE set null,
  "title" text NOT NULL,
  "description" text NOT NULL,
  "short_description" text NOT NULL,
  "category" "event_category" NOT NULL,
  "status" "event_status" DEFAULT 'draft' NOT NULL,
  "event_date" text NOT NULL,
  "event_time" text NOT NULL,
  "end_time" text,
  "venue" text NOT NULL,
  "address" text NOT NULL,
  "city" text NOT NULL,
  "latitude" real,
  "longitude" real,
  "price" text NOT NULL,
  "price_value" real,
  "image_url" text,
  "image_key" text,
  "ticket_url" text,
  "is_free" boolean DEFAULT false NOT NULL,
  "is_indoor" boolean DEFAULT false NOT NULL,
  "is_promoted" boolean DEFAULT false NOT NULL,
  "promotion_type" "promotion_type",
  "promoted_until" timestamp,
  "tags" jsonb DEFAULT '[]'::jsonb,
  "attendees" integer,
  "distance_label" text,
  "view_count" integer DEFAULT 0 NOT NULL,
  "click_count" integer DEFAULT 0 NOT NULL,
  "save_count" integer DEFAULT 0 NOT NULL,
  "created_at" timestamp DEFAULT now() NOT NULL,
  "updated_at" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE IF NOT EXISTS "saved_events" (
  "id" text PRIMARY KEY NOT NULL,
  "user_id" text NOT NULL REFERENCES "user"("id") ON DELETE cascade,
  "event_id" text NOT NULL REFERENCES "events"("id") ON DELETE cascade,
  "created_at" timestamp DEFAULT now() NOT NULL,
  UNIQUE("user_id", "event_id")
);

CREATE TABLE IF NOT EXISTS "user_preferences" (
  "id" text PRIMARY KEY NOT NULL,
  "user_id" text NOT NULL UNIQUE REFERENCES "user"("id") ON DELETE cascade,
  "followed_categories" jsonb DEFAULT '[]'::jsonb,
  "followed_cities" jsonb DEFAULT '[]'::jsonb,
  "notifications_enabled" boolean DEFAULT true NOT NULL,
  "created_at" timestamp DEFAULT now() NOT NULL,
  "updated_at" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE IF NOT EXISTS "event_promotions" (
  "id" text PRIMARY KEY NOT NULL,
  "event_id" text NOT NULL REFERENCES "events"("id") ON DELETE cascade,
  "plan_id" text NOT NULL,
  "amount" real NOT NULL,
  "status" "event_promotion_status" DEFAULT 'pending' NOT NULL,
  "starts_at" timestamp,
  "ends_at" timestamp,
  "created_at" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE IF NOT EXISTS "push_tokens" (
  "id" text PRIMARY KEY NOT NULL,
  "user_id" text NOT NULL REFERENCES "user"("id") ON DELETE cascade,
  "token" text NOT NULL,
  "platform" "platform" NOT NULL,
  "device_id" text,
  "created_at" timestamp DEFAULT now() NOT NULL,
  "updated_at" timestamp DEFAULT now() NOT NULL,
  UNIQUE("user_id", "token")
);
