export default () => ({
  app: {
    name: process.env.APP_NAME ?? 'connect-food-api',
    port: parseInt(process.env.PORT ?? '3000', 10),
    globalPrefix: process.env.GLOBAL_PREFIX ?? 'api',
    frontendUrl: process.env.FRONTEND_URL ?? 'http://localhost:3001',
  },
  database: {
    url: process.env.DATABASE_URL,
    host: process.env.DB_HOST ?? 'localhost',
    port: parseInt(process.env.DB_PORT ?? '5432', 10),
    username: process.env.DB_USERNAME ?? 'postgres',
    password: process.env.DB_PASSWORD ?? 'postgres',
    name: process.env.DB_NAME ?? 'connect_food',
    synchronize: process.env.DB_SYNCHRONIZE === 'true',
  },
  auth: {
    jwtSecret: process.env.JWT_SECRET ?? 'change-me',
    expiresIn: parseInt(process.env.AUTH_TOKEN_EXPIRES_IN ?? '3600', 10),
    saltRounds: parseInt(process.env.AUTH_SALT_ROUNDS ?? '10', 10),
  },
  payment: {
    provider: process.env.PAYMENT_PROVIDER ?? 'mock',
  },
  notifications: {
    provider: process.env.NOTIFICATION_PROVIDER ?? 'mock',
  },
});
