import { JobRepository } from '../repositories/job.repository';

export const JobService = {
  async createJob(userId: string) {
    const CUBE_FACES = ['top', 'bottom', 'front', 'back', 'left', 'right'];
    for (const face of CUBE_FACES) {
      const key = `${userId}/jobs/${face}.jpg`;
    }
    // TODO: call JobRepository.create()
    // TODO: generate 6 presigned S3 URLs (one per cube face) via S3Service
    // TODO: return the job and the presigned URLs to the controller
  },

  async getJob(jobId: string, userId: string) {
    // TODO: call JobRepository.findById()
    // TODO: verify the job belongs to the requesting user, throw 403 if not
    // TODO: return job details
  },

  async getUserJobs(userId: string) {
    // TODO: call JobRepository.findByUserId()
  },

  async getJobStatus(jobId: string, userId: string) {
    // TODO: call JobRepository.findById()
    // TODO: verify ownership
    // TODO: return only the status field
  },

  async getJobResults(jobId: string, userId: string) {
    // TODO: call JobRepository.findById()
    // TODO: verify ownership
    // TODO: verify job is COMPLETED, throw 400 if not
    // TODO: return the result
  },
};
