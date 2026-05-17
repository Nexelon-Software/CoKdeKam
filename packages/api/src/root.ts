import { authRouter } from "./router/auth-router";
import { eventRouter } from "./router/event-router";
import { userRouter } from "./router/user-router";
import { createTRPCRouter } from "./trpc";

export const appRouter = createTRPCRouter({
  auth: authRouter,
  event: eventRouter,
  user: userRouter,
});

export type AppRouter = typeof appRouter;
