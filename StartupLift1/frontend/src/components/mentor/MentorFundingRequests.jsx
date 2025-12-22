import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, Building2, ExternalLink, Zap, Video } from 'lucide-react';
import axios from 'axios';
import { toast } from 'react-toastify';

const MentorFundingRequests = () => {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);

    // Confirmation Modal State
    const [confirmModal, setConfirmModal] = useState({
        isOpen: false,
        type: null, // 'accept' | 'reject'
        requestId: null,
        founderName: ''
    });

    useEffect(() => {
        fetchRequests();
    }, []);

    const fetchRequests = async () => {
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { Authorization: `Bearer ${token}` } };
            const response = await axios.get("http://localhost:5000/api/mentors/my-requests", config);

            if (response.data.success) {
                // Filter to show only Funding requests
                const fundingRequests = response.data.data.filter(req => req.requestType === 'Funding');
                setRequests(fundingRequests);
            }
        } catch (error) {
            console.error("Error fetching requests:", error);
            toast.error("Failed to load requests.");
        } finally {
            setLoading(false);
        }
    };

    const openConfirmation = (id, type, founderName) => {
        setConfirmModal({
            isOpen: true,
            type,
            requestId: id,
            founderName
        });
    };

    const closeConfirmation = () => {
        setConfirmModal({ isOpen: false, type: null, requestId: null, founderName: '' });
    };

    const handleAction = async () => {
        const { requestId, type } = confirmModal;
        if (!requestId || !type) return;

        try {
            const token = localStorage.getItem('token');
            const config = { headers: { Authorization: `Bearer ${token}` } };

            const status = type === 'accept' ? 'accepted' : 'rejected';

            const response = await axios.put(`http://localhost:5000/api/mentors/requests/${requestId}`, { status }, config);

            if (response.data.success) {
                toast.success(`Funding request ${status} successfully!`);
                setRequests(prev => prev.filter(req => req._id !== requestId));
                closeConfirmation();
            }
        } catch (error) {
            console.error(`Error ${type}ing request:`, error);
            toast.error(`Failed to ${type} request.`);
            closeConfirmation();
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--color-primary)]"></div>
            </div>
        );
    }

    return (
        <div className="space-y-8 pb-20">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-3xl font-bold text-[var(--text-primary)]">Funding Requests</h2>
                    <p className="text-[var(--text-secondary)] mt-1">Startups seeking funding opportunities.</p>
                </div>
                <div className="text-sm font-bold bg-[var(--color-primary)]/10 text-[var(--color-primary)] px-4 py-2 rounded-xl border border-[var(--color-primary)]/20 shadow-sm">
                    {requests.length} Pending Requests
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <AnimatePresence mode='popLayout'>
                    {requests.length > 0 ? (
                        requests.map((req) => (
                            <motion.div
                                key={req._id}
                                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9, x: -20 }}
                                layout
                                className="bg-[var(--bg-primary)] border border-[var(--text-primary)]/10 rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 relative overflow-hidden group"
                            >
                                {/* Decorative Elements */}
                                <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-primary)]/5 rounded-bl-full z-0 transition-transform group-hover:scale-110"></div>

                                <div className="relative z-10">
                                    <div className="flex justify-between items-start mb-6">
                                        <div className="flex items-center gap-4">
                                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] flex items-center justify-center text-white font-bold text-xl shadow-lg ring-4 ring-[var(--bg-primary)]">
                                                {req.founderId?.avatar ? (
                                                    <img src={req.founderId.avatar} alt={req.founderId.name} className="w-full h-full rounded-2xl object-cover" />
                                                ) : (
                                                    req.founderId?.name?.charAt(0) || "U"
                                                )}
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-[var(--text-primary)] text-lg">{req.founderId?.name || "Unknown Founder"}</h3>
                                                <div className="flex items-center gap-2 text-xs mt-1">
                                                    <span className="px-2.5 py-1 rounded-lg font-medium border bg-green-500/10 text-green-600 border-green-500/20">
                                                        Funding
                                                    </span>
                                                    {req.startupId && (
                                                        <span className="flex items-center gap-1 text-[var(--text-secondary)]">
                                                            <Building2 size={12} /> Startup
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="bg-green-100 p-2 rounded-full text-green-600 shadow-sm animate-pulse">
                                            <Zap size={20} fill="currentColor" />
                                        </div>
                                    </div>

                                    <div className="bg-[var(--bg-secondary)]/50 rounded-2xl p-5 mb-5 border border-[var(--text-primary)]/5">
                                        <div className="flex gap-2 mb-2 text-[var(--text-secondary)] text-xs font-bold uppercase tracking-wider">
                                            <span>Pitch</span>
                                        </div>
                                        <p className="text-sm text-[var(--text-primary)] leading-relaxed italic">"{req.message || "No message provided."}"</p>
                                    </div>

                                    {req.video && (
                                        <a
                                            href={req.video}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            class="block w-full mb-6 group/video overflow-hidden rounded-xl border border-[var(--text-primary)]/10 relative"
                                        >
                                            <div className="bg-[var(--text-primary)]/5 hover:bg-[var(--text-primary)]/10 transition-colors p-4 flex items-center justify-between">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-full bg-red-500 text-white flex items-center justify-center shadow-md group-hover/video:scale-110 transition-transform">
                                                        <Video size={18} fill="currentColor" />
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-sm text-[var(--text-primary)]">Video Pitch</p>
                                                        <p className="text-xs text-[var(--text-secondary)]">Click to watch pitch</p>
                                                    </div>
                                                </div>
                                                <ExternalLink size={16} className="text-[var(--text-secondary)]" />
                                            </div>
                                        </a>
                                    )}

                                    <div className="flex gap-4 pt-2">
                                        <button
                                            onClick={() => openConfirmation(req._id, 'reject', req.founderId?.name)}
                                            className="flex-1 py-3 px-4 rounded-xl border border-red-500/20 text-red-500 font-bold hover:bg-red-500 hover:text-white transition-all duration-300 flex items-center justify-center gap-2"
                                        >
                                            <X size={18} /> Decline
                                        </button>

                                        <button
                                            onClick={() => openConfirmation(req._id, 'accept', req.founderId?.name)}
                                            className="flex-[2] py-3 px-4 rounded-xl bg-[var(--color-primary)] text-white font-bold hover:bg-[var(--color-secondary)] hover:shadow-lg hover:shadow-[var(--color-primary)]/30 transition-all duration-300 flex items-center justify-center gap-2"
                                        >
                                            <Check size={18} /> Accept
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))
                    ) : (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="col-span-1 lg:col-span-2 py-24 text-center"
                        >
                            <div className="w-24 h-24 bg-[var(--text-primary)]/5 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Zap size={40} className="text-[var(--text-secondary)] opacity-50" />
                            </div>
                            <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-2">All Caught Up!</h3>
                            <p className="text-[var(--text-secondary)] text-lg">You have no pending funding requests at the moment.</p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Confirmation Modal */}
            <AnimatePresence>
                {confirmModal.isOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-[var(--bg-primary)] border border-[var(--text-primary)]/10 w-full max-w-sm rounded-3xl p-8 shadow-2xl"
                        >
                            <div className="text-center mb-6">
                                <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${confirmModal.type === 'accept' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'
                                    }`}>
                                    {confirmModal.type === 'accept' ? <Check size={32} /> : <X size={32} />}
                                </div>
                                <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-2">
                                    {confirmModal.type === 'accept' ? 'Accept Funding Request?' : 'Decline Funding Request?'}
                                </h3>
                                <p className="text-[var(--text-secondary)]">
                                    Are you sure you want to {confirmModal.type === 'accept' ? 'accept' : 'decline'} the funding request from <span className="font-bold text-[var(--text-primary)]">{confirmModal.founderName}</span>?
                                </p>
                            </div>

                            <div className="flex gap-3">
                                <button
                                    onClick={closeConfirmation}
                                    className="flex-1 py-3 rounded-xl font-bold border border-[var(--text-primary)]/10 text-[var(--text-secondary)] hover:bg-[var(--text-primary)]/5 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleAction}
                                    className={`flex-1 py-3 rounded-xl font-bold text-white transition-all shadow-lg ${confirmModal.type === 'accept'
                                        ? 'bg-green-500 hover:bg-green-600 shadow-green-500/20'
                                        : 'bg-red-500 hover:bg-red-600 shadow-red-500/20'
                                        }`}
                                >
                                    Confirm
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default MentorFundingRequests;
