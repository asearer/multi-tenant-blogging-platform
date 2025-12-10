export const config = {
  database: {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    name: process.env.DB_NAME || 'multi_tenant_blog',
    user: process.env.DB_USER || 'alonzasearer',
    password: process.env.DB_PASSWORD || '',
  },
  jwt: {
    secret:
      process.env.JWT_SECRET ||
      'your-super-secret-jwt-key-change-in-production',
  },
  server: {
    port: process.env.PORT || 4001,
    env: process.env.NODE_ENV || 'development',
  },
};
