import { Request, Response, NextFunction } from 'express';
import { JobService } from '../services/job.service';
import { sendSuccess } from '../utils/response';
import { S3Service } from '../services/s3.service';

export const JobController = {
  async createJob(req: Request, res: Response, next: NextFunction) {
    console.log(`CreateJob request - ${req.requestId}`);
    const { userId } = req.user;
    try {
      await JobService.createJob(userId);
    }
    catch(err) {
      next(err);
    }
    // TODO: call JobService.createJob(userId)
    // TODO: return 201 with job and presigned URLs
    console.log(`CreateJob success - ${req.requestId}`);
  },

  async getJobs(req: Request, res: Response, next: NextFunction) {
    console.log(`GetJobs request - ${req.requestId}`);
    // TODO: get userId from req.user
    // TODO: call JobService.getUserJobs(userId)
    // TODO: return 200 with jobs array
    console.log(`GetJobs success - ${req.requestId}`);
  },

  async getJob(req: Request, res: Response, next: NextFunction) {
    console.log(`GetJob request - ${req.requestId}`);
    // TODO: get jobId from req.params.id and userId from req.user
    // TODO: call JobService.getJob(jobId, userId)
    // TODO: return 200 with job details
    console.log(`GetJob success - ${req.requestId}`);
  },

  async getJobStatus(req: Request, res: Response, next: NextFunction) {
    console.log(`GetJobStatus request - ${req.requestId}`);
    // TODO: get jobId from req.params.id and userId from req.user
    // TODO: call JobService.getJobStatus(jobId, userId)
    // TODO: return 200 with status only
    console.log(`GetJobStatus success - ${req.requestId}`);
  },

  async getJobResults(req: Request, res: Response, next: NextFunction) {
    console.log(`GetJobResults request - ${req.requestId}`);
    // TODO: get jobId from req.params.id and userId from req.user
    // TODO: call JobService.getJobResults(jobId, userId)
    // TODO: return 200 with full results
    console.log(`GetJobResults success - ${req.requestId}`);
  },
};
