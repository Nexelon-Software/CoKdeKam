ALTER TABLE "stories" ADD COLUMN "series_head_id" text;--> statement-breakpoint
ALTER TABLE "stories" ADD COLUMN "next_chapter_id" text;--> statement-breakpoint
ALTER TABLE "stories" ADD COLUMN "chapter_number" integer;--> statement-breakpoint
ALTER TABLE "stories" ADD CONSTRAINT "stories_series_head_id_stories_id_fk" FOREIGN KEY ("series_head_id") REFERENCES "public"."stories"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "stories" ADD CONSTRAINT "stories_next_chapter_id_stories_id_fk" FOREIGN KEY ("next_chapter_id") REFERENCES "public"."stories"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "stories_series_head_id_idx" ON "stories" USING btree ("series_head_id");--> statement-breakpoint
CREATE INDEX "stories_next_chapter_id_idx" ON "stories" USING btree ("next_chapter_id");