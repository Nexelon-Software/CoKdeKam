import { auth } from "~/auth/server";

export async function seedUser() {
  try {
    const { user } = await auth.api.signUpEmail({
      body: {
        email: "admin@cokdekam.com",
        password: "12345678",
        name: "Admin",
      },
    });

    console.log("Seeded admin user:", user);
  } catch (error) {
    console.error("Failed to seed admin:", error);
  }
}
