import { betterAuth } from "better-auth";
import { bearer } from "better-auth/plugins";
import { Pool } from "pg";
import 'dotenv/config'

export const auth = betterAuth({
  database: new Pool({
    connectionString: process.env.BETTER_AUTH_DB,
  }),
  emailAndPassword: {
    enabled: true
  },
  plugins: [
    bearer()
  ]
});