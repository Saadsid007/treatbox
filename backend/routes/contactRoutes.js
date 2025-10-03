import express from 'express';
import { sendContactForm, getContactInfo } from '../controllers/contactController.js';

const router = express.Router();

// @route   POST /api/contact
// @desc    Send contact form email
router.post('/', sendContactForm);

// @route   GET /api/contact/info
// @desc    Get contact information
router.get('/info', getContactInfo);

export default router;