import { Router } from 'express';
import { getLeads, getLeadById, getAnalytics } from '../controllers/lead.controller';

const router = Router();

router.get('/analytics', getAnalytics); // Specific route first
router.get('/', getLeads);
router.get('/:id', getLeadById);

export default router;
