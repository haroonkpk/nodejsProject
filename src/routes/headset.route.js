import express from 'express';
import * as headsetController from '../controllers/headset.controller.js';

const router = express.Router();

router.get('/headsets', headsetController.getHeadsets);
router.post('/headsets', headsetController.createHeadset);

export default router;