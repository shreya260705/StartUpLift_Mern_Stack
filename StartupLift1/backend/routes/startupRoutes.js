import express from 'express';
import mongoose from 'mongoose';
import Startup from '../models/Startup.js';
import User from '../models/User.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

const publicStartupFields = [
    'name',
    'desc',
    'website',
    'image',
    'category',
    'problem',
    'solution',
    'marketSize',
    'targetAudience',
    'teamMembers',
    'milestones',
    'views',
    'readinessScore',
    'date',
    'author',
    'createdAt',
    'updatedAt'
].join(' ');

const stringFields = [
    'name',
    'desc',
    'website',
    'image',
    'category',
    'problem',
    'solution',
    'marketSize',
    'targetAudience',
    'pitchDeck',
    'videoPitch',
    'detailedDescription',
    'linkedin',
    'portfolio'
];

const writableFields = new Set([
    'userId',
    ...stringFields,
    'bankDetails',
    'teamMembers',
    'milestones',
    'tasks',
    'author'
]);

const isObject = (value) =>
    value !== null && typeof value === 'object' && !Array.isArray(value);

const validateStartupBody = (body) => {
    if (!isObject(body)) return 'Request body must be an object';

    for (const field of ['name', 'desc', 'image', 'category']) {
        if (typeof body[field] !== 'string' || !body[field].trim()) {
            return `${field} is required`;
        }
    }

    const unexpectedField = Object.keys(body).find((key) => !writableFields.has(key));
    if (unexpectedField) return `Unsupported field: ${unexpectedField}`;

    if (body.userId !== undefined &&
        (typeof body.userId !== 'string' || !mongoose.isValidObjectId(body.userId))) {
        return 'Invalid userId';
    }

    for (const field of stringFields) {
        if (body[field] !== undefined && typeof body[field] !== 'string') {
            return `${field} must be a string`;
        }
    }

    for (const field of ['teamMembers', 'milestones', 'tasks']) {
        if (body[field] !== undefined && !Array.isArray(body[field])) {
            return `${field} must be an array`;
        }
    }

    if (!isObject(body.author) || typeof body.author.name !== 'string' || !body.author.name.trim()) {
        return 'author.name is required';
    }

    if (body.bankDetails !== undefined && !isObject(body.bankDetails)) {
        return 'bankDetails must be an object';
    }

    if (body.bankDetails) {
        const bankFields = ['accountName', 'accountNumber', 'ifsc', 'bankName'];
        const unexpectedBankField = Object.keys(body.bankDetails)
            .find((key) => !bankFields.includes(key));
        if (unexpectedBankField) return `Unsupported bankDetails field: ${unexpectedBankField}`;

        if (Object.values(body.bankDetails).some((value) => typeof value !== 'string')) {
            return 'bankDetails values must be strings';
        }
    }

    return null;
};

const validateObjectId = (id, res) => {
    if (!mongoose.isValidObjectId(id)) {
        res.status(400).json({ success: false, message: 'Invalid ID' });
        return false;
    }
    return true;
};

const sameObjectId = (left, right) =>
    new mongoose.Types.ObjectId(left).equals(right);

// Public listing contains only fields intended for startup discovery.
router.get('/', async (req, res) => {
    try {
        const startups = await Startup.find()
            .select(publicStartupFields)
            .sort({ createdAt: -1 });
        res.json(startups);
    } catch (err) {
        console.error('Failed to list startups:', err);
        res.status(500).json({ success: false, message: 'Unable to load startups' });
    }
});

// A founder may only read their own private startup profile.
router.get('/user/:userId', protect, async (req, res) => {
    if (!validateObjectId(req.params.userId, res)) return;
    if (!sameObjectId(req.params.userId, req.user._id)) {
        return res.status(403).json({ success: false, message: 'Access denied' });
    }

    try {
        const startup = await Startup.findOne({ userId: req.user.id });
        if (!startup) {
            return res.status(404).json({ success: false, message: 'Startup not found' });
        }
        res.json(startup);
    } catch (err) {
        console.error('Failed to load startup profile:', err);
        res.status(500).json({ success: false, message: 'Unable to load startup profile' });
    }
});

// Public startup details also use the same safe field allowlist as the listing.
router.get('/:id', async (req, res) => {
    if (!validateObjectId(req.params.id, res)) return;

    try {
        const startup = await Startup.findById(req.params.id).select(publicStartupFields);
        if (!startup) {
            return res.status(404).json({ success: false, message: 'Startup not found' });
        }
        res.json(startup);
    } catch (err) {
        console.error('Failed to load startup:', err);
        res.status(500).json({ success: false, message: 'Unable to load startup' });
    }
});

// Create or update the authenticated user's startup.
router.post('/', protect, async (req, res) => {
    const validationError = validateStartupBody(req.body);
    if (validationError) {
        return res.status(400).json({ success: false, message: validationError });
    }

    if (req.body.userId && !sameObjectId(req.body.userId, req.user._id)) {
        return res.status(403).json({ success: false, message: "Cannot modify another user's startup" });
    }

    try {
        const startupData = { ...req.body };
        delete startupData.userId;

        const stageScores = { Idea: 25, MVP: 50, Growth: 75, Scale: 95 };
        startupData.readinessScore = stageScores[startupData.category] || 10;

        const startup = await Startup.findOneAndUpdate(
            { userId: req.user.id },
            { $set: { ...startupData, userId: req.user.id } },
            { new: true, upsert: true, setDefaultsOnInsert: true, runValidators: true }
        );

        const userUpdates = {};
        if (req.body.linkedin !== undefined) userUpdates.linkedin = req.body.linkedin;
        if (req.body.portfolio !== undefined) userUpdates.portfolio = req.body.portfolio;
        if (Object.keys(userUpdates).length) {
            try {
                await User.findByIdAndUpdate(req.user.id, { $set: userUpdates }, { runValidators: true });
            } catch (syncError) {
                console.error('Failed to sync startup links to user profile:', syncError);
            }
        }

        res.status(200).json(startup);
    } catch (err) {
        if (err.name === 'ValidationError' || err.name === 'CastError') {
            return res.status(400).json({ success: false, message: 'Invalid startup data' });
        }
        if (err.code === 11000) {
            return res.status(409).json({ success: false, message: 'Startup profile already exists' });
        }
        console.error('Failed to save startup:', err);
        res.status(500).json({ success: false, message: 'Unable to save startup' });
    }
});

export default router;
