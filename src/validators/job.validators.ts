import { z } from 'zod';

export const CreateJobSchema = z.object({
  // TODO: define what the frontend sends when creating a job
  // e.g. number of images, any metadata
});

export type CreateJobBody = z.infer<typeof CreateJobSchema>;
