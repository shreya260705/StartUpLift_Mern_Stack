import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

// Components
import Sidebar from '../components/dashboard/Sidebar';
import DashboardOverview from '../components/dashboard/DashboardOverview';
import DashboardProfile from '../components/dashboard/DashboardProfile';
import DashboardPrograms from '../components/dashboard/DashboardPrograms';
import DashboardMentors from '../components/dashboard/DashboardMentors';
import DashboardResources from '../components/dashboard/DashboardResources';
import DashboardTracker from '../components/dashboard/DashboardTracker';
import DashboardNetwork from '../components/dashboard/DashboardNetwork';
import DashboardChat from '../components/dashboard/DashboardChat';

// Global Components (Shared with Mentor)
import MentorNavbar from '../components/mentor/MentorNavbar';
import MentorFooter from '../components/mentor/MentorFooter';
import Particles from '../components/Particles';

const Dashboard = () => {
  const { user, logout, loading, checkAuthStatus } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Navbar States (Consistent with MentorDashboard)
  const [notifications, setNotifications] = useState([]);
  const [requestStats, setRequestStats] = useState({ mentorship: 0, funding: 0 });
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login');
    }

    if (user) {
      if (user.role === "Admin") {
        navigate('/admin-dashboard');
      } else if (user.role === "Mentor") {
        navigate('/mentor-dashboard');
      }
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) return;

        const config = { headers: { Authorization: `Bearer ${token}` } };

        // Parallel Fetch: Dashboard Overview + Chat Contacts (for unread messages)
        const [overviewRes, chatRes] = await Promise.all([
          axios.get('http://localhost:5000/api/dashboard/overview', config),
          axios.get('http://localhost:5000/api/chat/contacts', config)
        ]);

        let combinedNotifications = [];

        // 1. Process Overview Notifications (Sessions, Tasks)
        if (overviewRes.data.success && overviewRes.data.data.notifications) {
          combinedNotifications = [...overviewRes.data.data.notifications];
        }

        // 2. Process Chat Notifications (Unread Messages)
        if (chatRes.data.success && chatRes.data.contacts) {
          const unreadChats = chatRes.data.contacts.filter(c => c.unreadCount > 0);
          const chatNotifs = unreadChats.map(c => ({
            id: `msg-${c._id}`,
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

    if (user && !loading) {
      fetchNotifications();
    }
  }, [user, loading]);

  useEffect(() => {
    checkAuthStatus();
  }, [checkAuthStatus]);

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--bg-primary)]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--color-primary)]"></div>
      </div>
    );
  }

  // Redirect if not a regular user
  if (user.role === "Admin" || user.role === "Mentor") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--bg-primary)]">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--color-primary)]"></div>
          <p className="text-[var(--text-secondary)]">Redirecting to your dashboard...</p>
        </div>
      </div>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'overview': return <DashboardOverview user={user} setActiveTab={setActiveTab} />;
      case 'profile': return <DashboardProfile onSave={() => setActiveTab('overview')} />;
      case 'programs': return <DashboardPrograms />;
      case 'mentors': return <DashboardMentors />;
      case 'resources': return <DashboardResources />;
      case 'tracker': return <DashboardTracker />;
      case 'network': return <DashboardNetwork />;
      case 'messages': return <DashboardChat />;
      default: return <DashboardOverview user={user} />;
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

      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
        logout={logout}
        user={user}
      />

      <div className="flex-grow flex flex-col min-h-screen relative z-10">
        <main className="flex-grow pt-24 md:pt-32 lg:pt-36 px-4 sm:px-6 md:px-10 max-w-[1600px] mx-auto w-full pb-20">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="relative z-10"
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </main>

        {activeTab !== 'messages' && <MentorFooter setActiveTab={setActiveTab} userRole={user.role} />}
      </div>
    </div>
  );
};

export default Dashboard;