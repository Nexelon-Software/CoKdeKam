import { pgEnum } from "drizzle-orm/pg-core";

export const userRoleEnum = pgEnum("user_role", ["user", "admin"]);

export const eventCategoryEnum = pgEnum("event_category", [
  "koncerty",
  "festivaly",
  "jedlo-pitie",
  "rodina",
  "sport",
  "biznis",
  "kultura",
  "nocny-zivot",
]);

export const eventStatusEnum = pgEnum("event_status", [
  "draft",
  "published",
  "hidden",
]);

export const promotionTypeEnum = pgEnum("promotion_type", [
  "featured",
  "top",
  "spotlight",
]);

export const eventPromotionStatusEnum = pgEnum("event_promotion_status", [
  "pending",
  "active",
  "expired",
]);

export const platformEnum = pgEnum("platform", ["ios", "android", "web"]);
