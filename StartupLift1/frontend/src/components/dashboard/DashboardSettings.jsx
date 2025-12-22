import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Save, Lock, Bell, User, Shield } from 'lucide-react';

const DashboardSettings = ({ user }) => {
  const [activeSection, setActiveSection] = useState('profile');

  const sections = [
    { id: 'profile', label: 'Profile Details', icon: User },
    { id: 'security', label: 'Security', icon: Lock },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ];

  return (
    <div className="flex flex-col md:flex-row gap-8">
      {/* Settings Navigation */}
      <div className="w-full md:w-64 flex md:flex-col gap-2 overflow-x-auto md:overflow-visible no-scrollbar pb-2 md:pb-0">
        <h2 className="hidden md:block text-xl font-bold text-[var(--text-primary)] mb-6 px-2">Settings</h2>
        {sections.map(section => (
          <button
            key={section.id}
            onClick={() => setActiveSection(section.id)}
            className={`flex-shrink-0 md:flex-shrink flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all ${activeSection === section.id
                ? "bg-[var(--color-primary)] text-white shadow-md"
                : "text-[var(--text-secondary)] hover:bg-[var(--text-primary)]/5"
              }`}
          >
            <section.icon size={18} />
            <span className="font-medium whitespace-nowrap">{section.label}</span>
          </button>
        ))}
      </div>

      {/* Settings Content */}
      <div className="flex-1">
        <motion.div
          key={activeSection}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-[var(--bg-primary)]/50 border border-[var(--text-primary)]/10 backdrop-blur-xl rounded-2xl p-5 sm:p-8"
        >
          {activeSection === 'profile' && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-[var(--text-primary)] border-b border-[var(--text-primary)]/10 pb-4">Profile Details</h3>

              <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 text-center sm:text-left">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[var(--text-primary)]/10 flex items-center justify-center text-2xl sm:text-3xl font-bold text-[var(--text-secondary)]">
                  {user?.name?.charAt(0) || "U"}
                </div>
                <button className="w-full sm:w-auto px-4 py-2 border border-[var(--text-primary)]/20 rounded-lg text-sm hover:bg-[var(--text-primary)]/5 transition-colors text-[var(--text-primary)]">
                  Change Avatar
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm text-[var(--text-secondary)]">Full Name</label>
                  <input type="text" defaultValue={user?.name} className="w-full bg-[var(--bg-primary)] border border-[var(--text-primary)]/10 rounded-lg px-4 py-3 text-[var(--text-primary)] focus:outline-none focus:border-[var(--color-primary)]" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-[var(--text-secondary)]">Email Address</label>
                  <input type="email" defaultValue={user?.email} disabled className="w-full bg-[var(--bg-primary)]/50 border border-[var(--text-primary)]/10 rounded-lg px-4 py-3 text-[var(--text-primary)] opacity-70 cursor-not-allowed" />
                </div>
              </div>

              <div className="pt-4">
                <button className="w-full sm:w-auto bg-[var(--color-primary)] text-white px-6 py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-[var(--color-secondary)] transition-colors text-sm font-bold">
                  <Save size={18} /> Save Changes
                </button>
              </div>
            </div>
          )}

          {activeSection === 'security' && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-[var(--text-primary)] border-b border-[var(--text-primary)]/10 pb-4">Security Settings</h3>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm text-[var(--text-secondary)]">Current Password</label>
                  <input type="password" placeholder="••••••••" className="w-full bg-[var(--bg-primary)] border border-[var(--text-primary)]/10 rounded-lg px-4 py-3 text-[var(--text-primary)] focus:outline-none focus:border-[var(--color-primary)]" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-[var(--text-secondary)]">New Password</label>
                  <input type="password" placeholder="••••••••" className="w-full bg-[var(--bg-primary)] border border-[var(--text-primary)]/10 rounded-lg px-4 py-3 text-[var(--text-primary)] focus:outline-none focus:border-[var(--color-primary)]" />
                </div>
              </div>

              <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-4 flex gap-3 text-yellow-600 dark:text-yellow-400 text-sm">
                <Shield size={20} className="flex-shrink-0" />
                <p>Two-factor authentication is currently disabled. Enable it to add an extra layer of security to your account.</p>
              </div>

              <div className="pt-4">
                <button className="w-full sm:w-auto bg-[var(--color-primary)] text-white px-6 py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-[var(--color-secondary)] transition-colors text-sm font-bold">
                  Update Password
                </button>
              </div>
            </div>
          )}

          {activeSection === 'notifications' && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-[var(--text-primary)] border-b border-[var(--text-primary)]/10 pb-4">Notification Preferences</h3>

              <div className="space-y-4">
                {['Email alerts for new mentor requests', 'Weekly progress summary', 'Investory updates and news', 'Community announcements'].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-4 border border-[var(--text-primary)]/10 rounded-xl hover:bg-[var(--text-primary)]/5 transition-colors">
                    <span className="text-[var(--text-primary)] font-medium">{item}</span>
                    <div className="relative inline-block w-12 h-6 transition duration-200 ease-in-out rounded-full cursor-pointer bg-[var(--color-primary)]">
                      <span className="absolute left-6 inline-block w-6 h-6 bg-white border border-gray-300 rounded-full shadow transform transition-transform translate-x--full"></span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default DashboardSettings;
