DO $$ BEGIN
  CREATE TYPE "public"."user_role" AS ENUM ('user', 'admin');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;
--> statement-breakpoint

ALTER TABLE "user"
  ADD COLUMN IF NOT EXISTS "role" "user_role" DEFAULT 'user' NOT NULL;
--> statement-breakpoint

ALTER TABLE "userAccess"
  ADD COLUMN IF NOT EXISTS "granted_by_user_id" text;

ALTER TABLE "userAccess"
  ADD COLUMN IF NOT EXISTS "granted_at" timestamp DEFAULT now() NOT NULL;

ALTER TABLE "userAccess"
  ADD COLUMN IF NOT EXISTS "grant_reason" text;

DO $$ BEGIN
  ALTER TABLE "userAccess"
    ADD CONSTRAINT "userAccess_granted_by_user_id_user_id_fk"
    FOREIGN KEY ("granted_by_user_id") REFERENCES "public"."user"("id")
    ON DELETE SET NULL ON UPDATE NO ACTION;
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

CREATE INDEX IF NOT EXISTS "userAccess_granted_by_user_idx"
  ON "userAccess" ("granted_by_user_id");

DO $$ BEGIN
  ALTER TYPE "public"."free_story_type" ADD VALUE 'weekly_free';
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  ALTER TYPE "public"."user_free_story_source_type" ADD VALUE 'weekly_free';
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

