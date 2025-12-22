import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Rocket,
  Calendar,
  FileText,
  Bell,
  User,
  Settings,
  LogOut,
  MessageSquare,
  CheckCircle,
  X
} from "lucide-react";
import Logo from "../../assets/Logo.svg";

const MentorSidebar = ({ activeTab, setActiveTab, isOpen, setIsOpen, logout, user }) => {
  const menuItems = [
    { id: "overview", label: "Dashboard", icon: LayoutDashboard },
    { id: "startups", label: "My Startups", icon: Rocket },
    { id: "mentees", label: "My Mentees", icon: Users },
    { id: "sessions", label: "Sessions & Calendar", icon: Calendar },
    { id: "tasks", label: "Tasks & Feedback", icon: CheckCircle },
    { id: "messages", label: "Messages", icon: MessageSquare },
    { id: "resources", label: "Resources", icon: FileText },
  ];

  const handleNavClick = (id) => {
    setActiveTab(id);
    if (window.innerWidth < 1024) setIsOpen(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[90]"
          />

          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed left-0 top-0 h-screen w-72 bg-[#020617]/80 backdrop-blur-2xl border-r border-white/5 z-[110] shadow-[20px_0_60px_rgba(0,0,0,0.8)] flex flex-col cinematic-glass"
          >
            <div className="h-24 px-8 border-b border-white/5 flex items-center gap-4">
              <div className="w-10 h-10 flex items-center justify-center p-2 bg-white/5 rounded-2xl border border-white/10 shadow-[0_0_15px_rgba(255,255,255,0.05)]">
                <img src={Logo} alt="Logo" className="w-full h-full object-contain" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                Startup<span className="text-cyan-500 text-glow-cyan">Lift</span>
              </span>
              <button
                onClick={() => setIsOpen(false)}
                className="ml-auto lg:hidden p-2 text-gray-400 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-300 group ${activeTab === item.id
                    ? "bg-cyan-500/10 text-white border border-cyan-500/20 shadow-[0_0_20px_rgba(6,182,212,0.15)]"
                    : "text-gray-400 hover:text-cyan-400 hover:bg-white/5 border border-transparent"
                    }`}
                >
                  <item.icon
                    size={20}
                    className={activeTab === item.id ? "text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]" : "text-gray-500 group-hover:text-cyan-400 transition-colors"}
                  />
                  <span className={`font-bold text-sm tracking-wide ${activeTab === item.id ? "text-glow-cyan" : ""}`}>{item.label}</span>
                </button>
              ))}

              {/* Public Links (Mobile Only) */}
              <div className="lg:hidden pt-4 mt-4 border-t border-white/5 space-y-1">
                <Link
                  to="/"
                  className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-all"
                >
                  <span className="font-medium">Home</span>
                </Link>
                <Link
                  to="/about"
                  className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-all"
                >
                  <span className="font-medium">About Us</span>
                </Link>
                <Link
                  to="/contact"
                  className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-all"
                >
                  <span className="font-medium">Contact Us</span>
                </Link>
              </div>
            </nav>

            <div className="p-4 border-t border-white/5 space-y-2">
              <button
                onClick={() => handleNavClick('profile')}
                className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-300 ${activeTab === 'profile' ? "bg-cyan-500/10 text-white border border-cyan-500/20" : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`}
              >
                <User size={20} className={activeTab === 'profile' ? "text-cyan-400" : "text-gray-500"} />
                <span className={`font-bold text-sm ${activeTab === 'profile' ? "text-glow-cyan" : ""}`}>My Profile</span>
              </button>
              <button
                onClick={() => handleNavClick('settings')}
                className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-300 ${activeTab === 'settings' ? "bg-cyan-500/10 text-white border border-cyan-500/20" : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`}
              >
                <Settings size={20} className={activeTab === 'settings' ? "text-cyan-400" : "text-gray-500"} />
                <span className={`font-bold text-sm ${activeTab === 'settings' ? "text-glow-cyan" : ""}`}>Settings</span>
              </button>
              <button
                onClick={logout}
                className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-red-500 hover:bg-red-500/10 transition-all font-medium"
              >
                <LogOut size={20} />
                <span>Logout</span>
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default MentorSidebar;
