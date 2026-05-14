import dotenv from 'dotenv';
dotenv.config();

const required = [
  'DATABASE_URL',
  'CORS_ORIGINS',
  'AWS_REGION',
  'SQS_QUEUE_URL',
  'S3_BUCKET_NAME',
  'ANTHROPIC_API_KEY',
  'AWS_ACCESS_KEY_ID',
  'AWS_SECRET_ACCESS_KEY',
  'COGNITO_USER_POOL_ID',
  'COGNITO_CLIENT_ID'
] as const;

for (const key of required) {
  if (!process.env[key]) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
}

export const env = {
  PORT: process.env.PORT || 3002,
  DATABASE_URL: process.env.DATABASE_URL!,
  CORS_ORIGINS: process.env.CORS_ORIGINS!,
  AWS_REGION: process.env.AWS_REGION!,
  SQS_QUEUE_URL: process.env.SQS_QUEUE_URL!,
  S3_BUCKET_NAME: process.env.S3_BUCKET_NAME!,
  ANTHROPIC_API_KEY: process.env.ANTHROPIC_API_KEY!,
  AWS_ACCESS_KEY_ID: process.env.AWS_ACCESS_KEY_ID!,
  AWS_SECRET_ACCESS_KEY: process.env.AWS_SECRET_ACCESS_KEY!,
  COGNITO_USER_POOL_ID: process.env.COGNITO_USER_POOL_ID!,
  COGNITO_CLIENT_ID: process.env.COGNITO_CLIENT_ID!,
};
