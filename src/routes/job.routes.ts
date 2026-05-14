import { Router } from 'express';
import { JobController } from '../controllers/job.controller';
import { requireAuth } from '../middleware/auth.middleware'

const router = Router();

router.post('/', requireAuth, JobController.createJob);
router.get('/', requireAuth, JobController.getJobs);
router.get('/:id', requireAuth, JobController.getJob);
router.get('/:id/status', requireAuth, JobController.getJobStatus);
router.get('/:id/results', requireAuth, JobController.getJobResults);

export default router;
