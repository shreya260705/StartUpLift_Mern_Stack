import Message from '../models/Message.js';
import User from '../models/User.js';
import MentorshipRequest from '../models/MentorshipRequest.js';

// Send a message
export const sendMessage = async (req, res) => {
    try {
        const { receiverId, content } = req.body;
        const senderId = req.user.id;

        if (!receiverId || !content) {
            return res.status(400).json({
                success: false,
                message: "Receiver ID and content are required"
            });
        }

        const newMessage = new Message({
            sender: senderId,
            receiver: receiverId,
            content,
            read: false
        });

        await newMessage.save();

        res.status(201).json({
            success: true,
            message: "Message sent successfully",
            data: newMessage
        });
    } catch (error) {
        console.error("Error sending message:", error);
        res.status(500).json({
            success: false,
            message: "Server error sending message",
            error: error.message
        });
    }
};

// Get conversation between two users
export const getConversation = async (req, res) => {
    try {
        const { userId } = req.params; // The other user's ID
        const myId = req.user.id;

        const messages = await Message.find({
            $or: [
                { sender: myId, receiver: userId },
                { sender: userId, receiver: myId }
            ]
        })
            .sort({ createdAt: 1 }) // Oldest first
            .populate('sender', 'name avatar')
            .populate('receiver', 'name avatar');

        // Mark messages as read
        await Message.updateMany(
            { sender: userId, receiver: myId, read: false },
            { read: true }
        );

        res.json({
            success: true,
            count: messages.length,
            data: messages
        });
    } catch (error) {
        console.error("Error fetching conversation:", error);
        res.status(500).json({
            success: false,
            message: "Server error fetching conversation",
            error: error.message
        });
    }
};

// Get contacts for chat (mentors for users, mentees for mentors)
export const getContacts = async (req, res) => {
    try {
        const userId = req.user.id;
        const userRole = req.user.role;
        const searchQuery = req.query.search || '';

        console.log(`Getting contacts for user ${userId} (${userRole}), search: "${searchQuery}"`);

        let contacts = [];

        if (userRole === 'Mentor') {
            // For mentors: Show mentees (users they've accepted mentorship requests from)
            const acceptedRequests = await MentorshipRequest.find({
                mentorId: userId,
                status: 'accepted'
            }).populate({
                path: 'founderId',
                select: 'name email avatar role',
                match: searchQuery ? {
                    $or: [
                        { name: { $regex: searchQuery, $options: 'i' } },
                        { email: { $regex: searchQuery, $options: 'i' } }
                    ]
                } : {}
            });

            // Filter out null founders (those that didn't match search)
            contacts = acceptedRequests
                .filter(req => req.founderId !== null)
                .map(req => ({
                    _id: req.founderId._id,
                    name: req.founderId.name,
                    email: req.founderId.email,
                    avatar: req.founderId.avatar,
                    role: req.founderId.role || 'User',
                    relationshipType: 'mentee'
                }));

            console.log(`Found ${contacts.length} mentees for mentor`);

        } else {
            // For users: Show mentors (mentors who accepted their requests)
            const acceptedRequests = await MentorshipRequest.find({
                founderId: userId,
                status: 'accepted'
            }).populate({
                path: 'mentorId',
                select: 'name email avatar role jobTitle company',
                match: searchQuery ? {
                    $or: [
                        { name: { $regex: searchQuery, $options: 'i' } },
                        { email: { $regex: searchQuery, $options: 'i' } },
                        { company: { $regex: searchQuery, $options: 'i' } }
                    ]
                } : {}
            });

            // Filter out null mentors (those that didn't match search)
            contacts = acceptedRequests
                .filter(req => req.mentorId !== null)
                .map(req => ({
                    _id: req.mentorId._id,
                    name: req.mentorId.name,
                    email: req.mentorId.email,
                    avatar: req.mentorId.avatar,
                    role: req.mentorId.role || 'Mentor',
                    jobTitle: req.mentorId.jobTitle,
                    company: req.mentorId.company,
                    relationshipType: 'mentor'
                }));

            console.log(`Found ${contacts.length} mentors for user`);
        }

        // Get last message for each contact
        const contactsWithMessages = await Promise.all(
            contacts.map(async (contact) => {
                const lastMessage = await Message.findOne({
                    $or: [
                        { sender: userId, receiver: contact._id },
                        { sender: contact._id, receiver: userId }
                    ]
                })
                    .sort({ createdAt: -1 })
                    .select('content createdAt sender');

                // Get unread count
                const unreadCount = await Message.countDocuments({
                    sender: contact._id,
                    receiver: userId,
                    read: false
                });

                return {
                    ...contact,
                    lastMessage: lastMessage ? {
                        content: lastMessage.content,
                        timestamp: lastMessage.createdAt,
                        fromMe: lastMessage.sender.toString() === userId
                    } : null,
                    unreadCount
                };
            })
        );

        // Sort by last message time (most recent first)
        contactsWithMessages.sort((a, b) => {
            const aTime = a.lastMessage?.timestamp || new Date(0);
            const bTime = b.lastMessage?.timestamp || new Date(0);
            return bTime - aTime;
        });

        res.json({
            success: true,
            contacts: contactsWithMessages,
            totalCount: contactsWithMessages.length
        });

    } catch (error) {
        console.error('Error getting contacts:', error);
        res.status(500).json({
            success: false,
            message: 'Server error getting contacts',
            error: error.message
        });
    }
};
