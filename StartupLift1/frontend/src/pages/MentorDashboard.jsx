import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

// Components
import MentorSidebar from '../components/mentor/MentorSidebar';
import MentorNavbar from '../components/mentor/MentorNavbar';
import MentorOverview from '../components/mentor/MentorOverview';
import MentorFundingRequests from '../components/mentor/MentorFundingRequests';
import MentorStartups from '../components/mentor/MentorStartups';
import MentorMentees from '../components/mentor/MentorMentees';
import MentorSessions from '../components/mentor/MentorSessions';
import MentorTasks from '../components/mentor/MentorTasks';
import MentorChat from '../components/mentor/MentorChat';
import MentorResources from '../components/mentor/MentorResources';
import MentorProfile from '../components/mentor/MentorProfile';
import MentorSettings from '../components/mentor/MentorSettings';
import MentorFooter from '../components/mentor/MentorFooter';
import Particles from '../components/Particles';

const MentorDashboard = () => {
  const { user, logout, loading, checkAuthStatus } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [requestStats, setRequestStats] = useState({ mentorship: 0, funding: 0 });
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  useEffect(() => {
    // Fetch notifications (Pending Requests)
    // Fetch notifications (Pending Requests + Unread Messages)
    const fetchNotifications = async () => {
      try {
        const token = localStorage.getItem('token');
        const config = { headers: { Authorization: `Bearer ${token}` } };

        const [reqRes, chatRes] = await Promise.all([
          axios.get('http://localhost:5000/api/mentors/my-requests?status=pending', config),
          axios.get('http://localhost:5000/api/chat/contacts', config)
        ]);

        let combinedNotifications = [];

        // 1. Process Mentorship/Funding Requests
        if (reqRes.data.success) {
          const reqs = reqRes.data.data;
          const mentorshipCount = reqs.filter(r => r.requestType === 'Mentorship').length;
          const fundingCount = reqs.filter(r => r.requestType === 'Funding').length;

          setRequestStats({ mentorship: mentorshipCount, funding: fundingCount });

          const reqNotifs = reqs.map(req => ({
            type: req.requestType === 'Funding' ? 'funding' : 'request',
            message: `New ${req.requestType} request from ${req.founderId?.name || 'a founder'}`,
            time: new Date(req.createdAt).toLocaleDateString(),
            id: req._id
          }));
          combinedNotifications = [...combinedNotifications, ...reqNotifs];
        }

        // 2. Process Chat Notifications (Unread Messages)
        if (chatRes.data.success && chatRes.data.contacts) {
          const unreadChats = chatRes.data.contacts.filter(c => c.unreadCount > 0);
          const chatNotifs = unreadChats.map(c => ({
            id: `msg-${c._id}`,
            // type 'message' isn't standard in MentorNavbar yet, but we'll add it or it will fallback to Bell
            // Actually getNotificationIcon in AdminDashboard supports it? No, checking MentorNavbar.
            type: 'message',
            message: `New message from ${c.name}`,
            time: c.lastMessage?.timestamp ? new Date(c.lastMessage.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Recently',
            unread: true
          }));
          combinedNotifications = [...combinedNotifications, ...chatNotifs];
        }

        setNotifications(combinedNotifications);
      } catch (error) {
        console.error("Error fetching notifications:", error);
      }
    };

    if (user && user.role === 'Mentor') {
      fetchNotifications();
    }
  }, [user]);

  useEffect(() => {
    if (!loading && !user) navigate('/login');
    if (user && user.role !== "Mentor") navigate('/dashboard');
    checkAuthStatus();
  }, [user, loading, navigate, checkAuthStatus]);

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#121212]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--color-primary)]"></div>
      </div>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'overview': return <MentorOverview user={user} setActiveTab={setActiveTab} />;
      case 'requests': return <MentorMentees viewMode="pending" />;
      case 'fundingRequests': return <MentorFundingRequests />;
      case 'startups': return <MentorStartups />;
      case 'mentees': return <MentorMentees viewMode="accepted" setActiveTab={setActiveTab} />;
      case 'sessions': return <MentorSessions />;
      case 'tasks': return <MentorTasks />;
      case 'messages': return <MentorChat />;
      case 'resources': return <MentorResources />;
      case 'profile': return <MentorProfile user={user} />;
      case 'settings': return <MentorSettings user={user} />;
      default: return <MentorOverview user={user} setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="relative min-h-screen bg-[#0a0a0b] text-[var(--text-primary)] font-inter flex flex-col transition-colors duration-300 overflow-hidden">

      {/* 1. Cinematic Night Forest Background Layers */}
      <div className="fixed inset-0 z-0 overflow-hidden">
        {/* Deep Midnight Base */}
        <div className="absolute inset-0 bg-[#020617]" />

        {/* Night Forest Gradient Depth */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#020617] via-[#050b1e] to-[#0a1835]" />

        {/* Floating Particles (Blue & Amber) */}
        <Particles />

        {/* Cinematic Light Rays */}
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-cyan-600/5 blur-[120px] rounded-full -translate-x-1/2 -translate-y-1/2 animate-pulse-soft" />
        <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-blue-600/5 blur-[150px] rounded-full translate-x-1/3 -translate-y-1/3 animate-pulse-soft" />
        <div className="absolute bottom-0 left-1/2 w-[600px] h-[600px] bg-amber-600/5 blur-[130px] rounded-full -translate-x-1/2 translate-y-1/2" />

        {/* Blurred Forest Silhouette Mock-up */}
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-black to-transparent opacity-40 blur-3xl pointer-events-none" />

        {/* Subtle Texture */}
        <div className="absolute inset-0 opacity-[0.02] mix-blend-overlay bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:60px_60px]" />
      </div>

      <MentorNavbar
        user={user}
        logout={logout}
        toggleDrawer={() => setIsSidebarOpen(!isSidebarOpen)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        notifications={notifications}
        requestStats={requestStats}
        isNotificationsOpen={isNotificationsOpen}
        setIsNotificationsOpen={setIsNotificationsOpen}
      />

      <MentorSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
        logout={logout}
        user={user}
      />

      <div className="flex-grow flex flex-col min-h-screen relative z-10">
        <main className="flex-grow pt-28 md:pt-36">
          <div className="max-w-7xl mx-auto px-4 md:px-8 pb-20">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {renderContent()}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>

        {activeTab !== 'messages' && <MentorFooter setActiveTab={setActiveTab} />}
      </div>
    </div>
  );
};

export default MentorDashboard;