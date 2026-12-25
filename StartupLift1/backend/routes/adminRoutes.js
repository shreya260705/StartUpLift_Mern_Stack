import express from 'express';
import mongoose from 'mongoose';
import { protect, authorizeRoles } from '../middleware/authMiddleware.js';
import {
    getAdminStats,
    getAllUsers,
    createUser,
    getUserById,
    deleteUser,
    getAllMentors,
    getAllStartups,
    deleteStartup,
    getAllPrograms,
    createProgram,
    deleteProgram,
    getAllSessions,
    getAllResources,
    createResource,
    deleteResource,
    getAnalytics,
    getSettings,
    updateSettings,
    getSecurityLogs
} from '../controllers/adminController.js';

const router = express.Router();

router.use(protect, authorizeRoles('Admin'));

const validateIdParam = (req, res, next) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({ success: false, message: 'Invalid ID' });
    }
    next();
};

// Stats
router.get('/stats', getAdminStats);

// Mentor Management
router.get('/all-mentors', getAllMentors);

// Startup Management
router.get('/all-startups', getAllStartups);
router.delete('/startups/:id', validateIdParam, deleteStartup);

// Program Management
router.get('/programs', getAllPrograms);
router.post('/programs', createProgram);
router.delete('/programs/:id', validateIdParam, deleteProgram);

// Session Management
router.get('/all-sessions', getAllSessions);

// Resource Management
router.get('/all-resources', getAllResources);
router.post('/all-resources', createResource);
router.delete('/all-resources/:id', validateIdParam, deleteResource);

// Reports & Analytics
router.get('/analytics', getAnalytics);

// System Settings
router.get('/settings', getSettings);
router.put('/settings', updateSettings);

// Security
router.get('/security/logs', getSecurityLogs);

// User Management
router.get('/users', getAllUsers);
router.post('/users', createUser);
router.get('/users/:id', validateIdParam, getUserById);
router.delete('/users/:id', validateIdParam, deleteUser);

export default router;
