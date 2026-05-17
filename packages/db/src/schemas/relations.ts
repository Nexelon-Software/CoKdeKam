import { relations } from "drizzle-orm";

import { account, session, user, verification } from "./auth-schema";
import { appConfig } from "./config-schema";
import {
  eventPromotions,
  events,
  organizers,
  savedEvents,
  userPreferences,
} from "./events-schema";
import { pushTokens } from "./notifications-schema";

export const userRelations = relations(user, ({ many, one }) => ({
  sessions: many(session),
  accounts: many(account),
  organizer: one(organizers),
  createdEvents: many(events),
  savedEvents: many(savedEvents),
  preferences: one(userPreferences),
  pushTokens: many(pushTokens),
  updatedConfigs: many(appConfig),
}));

export const sessionRelations = relations(session, ({ one }) => ({
  user: one(user, {
    fields: [session.userId],
    references: [user.id],
  }),
}));

export const accountRelations = relations(account, ({ one }) => ({
  user: one(user, {
    fields: [account.userId],
    references: [user.id],
  }),
}));

export const verificationRelations = relations(verification, () => ({}));

export {
  organizersRelations,
  eventsRelations,
  savedEventsRelations,
  userPreferencesRelations,
  eventPromotionsRelations,
} from "./events-schema";

export { appConfigRelations } from "./config-schema";
export { pushTokensRelations } from "./notifications-schema";
