import * as Joi from 'joi';

export const validationSchema = Joi.object({
  APP_NAME: Joi.string().default('connect-food-api'),
  PORT: Joi.number().default(3000),
  GLOBAL_PREFIX: Joi.string().default('api'),
  DATABASE_URL: Joi.string().uri().optional(),
  DB_HOST: Joi.string().default('localhost'),
  DB_PORT: Joi.number().default(5432),
  DB_USERNAME: Joi.string().default('postgres'),
  DB_PASSWORD: Joi.string().default('postgres'),
  DB_NAME: Joi.string().default('connect_food'),
  DB_SYNCHRONIZE: Joi.boolean().default(false),
  JWT_SECRET: Joi.string().min(16).required(),
  AUTH_TOKEN_EXPIRES_IN: Joi.number().default(3600),
  AUTH_SALT_ROUNDS: Joi.number().min(4).max(15).default(10),
  PAYMENT_PROVIDER: Joi.string().default('mock'),
  NOTIFICATION_PROVIDER: Joi.string().default('mock'),
});
