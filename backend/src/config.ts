import dotenv from "dotenv";

dotenv.config();

export const config = {
  appPort: Number(process.env.APP_PORT ?? 4000),
  appUrl: process.env.APP_URL ?? "http://localhost:4000",
  jwtSecret: process.env.JWT_SECRET ?? "replace_me",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? "1d",
  databaseUrl: process.env.DATABASE_URL,
};
