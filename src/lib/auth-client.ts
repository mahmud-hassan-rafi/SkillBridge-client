import { createAuthClient } from "better-auth/react";
import { inferAdditionalFields } from "better-auth/client/plugins";

console.log(import.meta.env.VITE_BETTER_AUTH_BASE_SERVER_URL);

export const authClient = createAuthClient({
  baseURL: import.meta.env.VITE_BETTER_AUTH_BASE_SERVER_URL,
  fetchOptions: {
    credentials: "include",
  },
  sessionOptions: {
    refetchOnWindowFocus: false,
  },
  plugins: [
    inferAdditionalFields({
      user: {
        role: {
          type: "string",
          required: true,
          defaultValue: "student",
        },
        firstname: {
          type: "string",
          required: true,
        },
        lastname: {
          type: "string",
          required: true,
        },
        gender: {
          type: "string",
          defaultValue: "male",
        },
      },
    }),
  ],
});
