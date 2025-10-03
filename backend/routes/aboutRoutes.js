import express from 'express';
import { getTeamMembers } from '../controllers/aboutController.js';

const router = express.Router();

// @route   GET /api/about/team
// @desc    Get all team members
router.get('/team', getTeamMembers);

export default router;
