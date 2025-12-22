import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { sendMessage, getConversation, getContacts } from '../controllers/chatController.js';

const router = express.Router();

router.use(protect);

router.post('/', sendMessage);
router.get('/contacts', getContacts);
router.get('/:userId', getConversation);

export default router;
