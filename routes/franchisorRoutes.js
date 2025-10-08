import express from 'express';
import FranchisorController from '../controllers/franchisorController';
import upload from '../middlewares/upload';

const router = express.Router();
const franchisorController = new FranchisorController();

router.post('/franchisors', upload.single('logo'), franchisorController.createFranchisor);
router.get('/franchisors', franchisorController.getAllFranchisors);
router.get('/franchisors/:id', franchisorController.getFranchisorById);
router.put('/franchisors/:id', upload.single('logo'), franchisorController.updateFranchisor);
router.delete('/franchisors/:id', franchisorController.deleteFranchisor);

export default router;