import mongoose from 'mongoose';

const mentorshipRequestSchema = new mongoose.Schema({
    mentorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    founderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    startupId: { type: mongoose.Schema.Types.ObjectId, ref: 'Startup' }, // Optional link to specific startup

    status: {
        type: String,
        enum: ['pending', 'accepted', 'rejected', 'completed', 'under_review'],
        default: 'pending'
    },
    message: { type: String }, // Initial message from founder
    video: { type: String },   // Video link/url
    goals: { type: String },   // What they want help with
    requestType: {
        type: String,
        enum: ['Mentorship', 'Funding'],
        default: 'Mentorship'
    },

    date: { type: Date, default: Date.now },
    updates: [{
        text: { type: String },
        date: { type: Date, default: Date.now }
    }]
}, { timestamps: true });

export default mongoose.model('MentorshipRequest', mentorshipRequestSchema);
