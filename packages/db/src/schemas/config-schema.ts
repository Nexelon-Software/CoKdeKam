import { relations } from "drizzle-orm";
import { index, pgTable, text, timestamp } from "drizzle-orm/pg-core";

import { user } from "./auth-schema";

// App Configuration (stores admin-configurable application settings)
export const appConfig = pgTable(
  "app_config",
  {
    key: text("key").primaryKey(), // Configuration key (e.g., 'requireSubscriptionForCreditPurchase')
    value: text("value").notNull(), // JSON or text value
    description: text("description"), // Optional description of what this config does
    updatedAt: timestamp("updated_at")
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
    updatedBy: text("updated_by").references(() => user.id, {
      onDelete: "set null",
    }), // User who last updated this config (nullable)
  },
  (t) => ({
    keyIdx: index("app_config_key_idx").on(t.key), // Index on key for quick lookups
    updatedByIdx: index("app_config_updated_by_idx").on(t.updatedBy), // Index for tracking who updated configs
  }),
);

// Relations
export const appConfigRelations = relations(appConfig, ({ one }) => ({
  updatedByUser: one(user, {
    fields: [appConfig.updatedBy],
    references: [user.id],
  }),
}));
