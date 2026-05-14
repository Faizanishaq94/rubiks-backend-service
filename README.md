# rubiks-backend-service

Core backend service for the Rubik's Cube Solver app. Handles job creation, image processing via AI, cube solving, and job result storage.

## Tech Stack

- **Runtime:** Node.js + TypeScript
- **Framework:** Express
- **Database:** PostgreSQL via Prisma (owns all migrations)
- **Queue:** AWS SQS (receives S3 upload notifications)
- **Storage:** AWS S3 (cube face images)
- **AI:** Anthropic Claude (tile colour detection)
- **Auth:** AWS Cognito JWT verification via `aws-jwt-verify`

## Project Structure

```
src/
├── index.ts                  # Entry point — starts server and SQS worker
├── app.ts                    # Express app setup, middleware, and routes
├── config/
│   └── env.ts                # Environment variable loading and validation
├── controllers/
│   └── job.controller.ts     # Request/response handling for job routes
├── db/
│   └── prisma.ts             # Shared Prisma client instance
├── middleware/
│   ├── auth.middleware.ts    # JWT verification and userId resolution for protected routes
│   ├── error.middleware.ts   # Global error handler
│   ├── requestId.middleware.ts # Attaches a UUID to every request for tracing
│   └── validate.middleware.ts  # Zod request body validation
├── repositories/
│   ├── job.repository.ts     # Database operations for jobs
│   └── user.repository.ts    # Database operations for users
├── routes/
│   └── job.routes.ts         # Route definitions
├── services/
│   ├── job.service.ts        # Job business logic
│   ├── s3.service.ts         # Presigned URL generation
│   └── solver.service.ts     # AI tile detection and cube solving
├── types/
│   └── express.d.ts          # Express Request type extensions (requestId, user)
├── utils/
│   ├── AppError.ts           # Typed error class
│   └── response.ts           # Consistent API response helpers
├── validators/
│   └── job.validators.ts     # Zod schemas for job routes
└── workers/
    └── sqs.worker.ts         # SQS polling worker (image processing pipeline)
```

## API Endpoints

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | /jobs | Yes | Create a job — request body includes content type per face, returns jobId and 6 presigned S3 upload URLs |
| GET | /jobs | Yes | Get all jobs for the authenticated user |
| GET | /jobs/:id | Yes | Get details for a specific job including presigned image URLs |
| GET | /jobs/:id/status | Yes | Get job status only (used for polling) |
| GET | /jobs/:id/results | Yes | Get full solving instructions for a completed job |
| GET | /health | No | Health check |

## Image Processing Flow

1. Client calls `POST /jobs` with the content type for each of the 6 cube faces
2. Backend creates a job record and returns 6 presigned S3 PUT URLs (5 minute expiry, one per face)
3. Client uploads images directly to S3 using the presigned URLs — bypasses the backend entirely
4. S3 fires a notification to SQS on each successful upload
5. SQS worker long-polls the queue (20 second wait time) and picks up messages
6. Worker parses the S3 key (`{userId}/jobs/{jobId}/{face}`) to identify the job and face
7. Once all 6 images are uploaded, Anthropic Claude detects tile colours from each image
8. Kociemba's algorithm computes the optimal solution from the detected cube state
9. Job status is updated to `COMPLETED` and the move sequence is stored
10. Client polls `GET /jobs/:id/status` until status is terminal (`COMPLETED` or `FAILED`)
11. On completion, client calls `GET /jobs/:id/results` — response includes presigned S3 GET URLs so the browser fetches images directly from S3

## S3 Key Structure

```
{userId}/jobs/{jobId}/{face}

e.g.
abc-user-id/jobs/xyz-job-id/top
abc-user-id/jobs/xyz-job-id/bottom
abc-user-id/jobs/xyz-job-id/front
abc-user-id/jobs/xyz-job-id/back
abc-user-id/jobs/xyz-job-id/left
abc-user-id/jobs/xyz-job-id/right
```

Grouping by `userId` at the top level allows IAM and bucket policies to be scoped per user. No file extension is stored — content type is set on the object at upload time via the presigned URL.

## Authentication

All job routes require a Bearer token in the `Authorization` header. The `requireAuth` middleware:

1. Verifies the JWT signature against Cognito's public JWKS keys
2. Resolves the internal `userId` from the token's `sub` (cognitoId) via a database lookup
3. Attaches `userId` to `req.user` for use by downstream controllers and services

## Environment Variables

| Variable | Description |
|----------|-------------|
| `PORT` | Port the service listens on |
| `DATABASE_URL` | PostgreSQL connection string |
| `CORS_ORIGINS` | Allowed frontend origins |
| `AWS_REGION` | AWS region |
| `AWS_ACCESS_KEY_ID` | AWS credentials |
| `AWS_SECRET_ACCESS_KEY` | AWS credentials |
| `SQS_QUEUE_URL` | SQS queue URL for S3 upload notifications |
| `S3_BUCKET_NAME` | S3 bucket name for cube face images |
| `ANTHROPIC_API_KEY` | Anthropic API key for tile colour detection |
| `COGNITO_USER_POOL_ID` | Cognito user pool ID for JWT verification |
| `COGNITO_CLIENT_ID` | Cognito app client ID for JWT verification |

## Getting Started

```bash
npm install
npm run dev       # development with hot reload
npm run build     # compile TypeScript to dist/
npm start         # run migrations then start compiled output

# Database
npx prisma migrate dev --name init   # run migrations
npx prisma generate                  # regenerate Prisma client
```
