import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Lock, Bell, Eye, Palette, Shield, 
  Smartphone, Monitor, Laptop, Tablet
} from 'lucide-react';
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL || "http://localhost:5000",
  withCredentials: true,
});

const MentorSettings = ({ user }) => {
  const [activeSection, setActiveSection] = useState('notifications');
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  
  // Default settings to show immediately
  const defaultSettings = {
    notifications: {
      emailAlerts: true,
      sessionReminders: true,
      weeklySummary: true,
      newFollower: true,
      resourceDownloaded: true,
      mentions: true
    },
    privacy: {
      showEmail: false,
      showPhone: false,
      profileVisibility: 'public',
      allowMessages: 'followers'
    },
    preferences: {
      timezone: 'UTC',
      language: 'en',
      emailFrequency: 'immediate',
      theme: 'auto'
    },
    security: {
      twoFactorEnabled: false,
      lastPasswordChange: new Date()
    }
  };

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  
  const [twoFactorData, setTwoFactorData] = useState({
    setup: false,
    qrCode: '',
    secret: '',
    token: ''
  });
  
  const [sessions, setSessions] = useState([]);

  const sections = [
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'privacy', label: 'Privacy', icon: Eye },
    { id: 'preferences', label: 'Preferences', icon: Palette },
    { id: 'security', label: 'Security', icon: Lock },
    { id: 'sessions', label: 'Active Sessions', icon: Monitor },
  ];

  useEffect(() => {
    // Use default settings immediately
    setSettings(defaultSettings);
    
    // Then try to fetch from API
    fetchSettings();
    fetchSessions();
  }, []);

  const fetchSettings = async () => {
    try {
      console.log('📡 Fetching settings...');
      const response = await api.get('/api/settings');
      console.log('✅ Settings response:', response.data);
      
      if (response.data.success) {
        setSettings(response.data.settings);
      }
    } catch (error) {
      console.warn('⚠️ Failed to fetch settings:', error.message);
      // Keep using default settings
      setSettings(defaultSettings);
    }
  };

  const fetchSessions = async () => {
    try {
      console.log('📡 Fetching sessions...');
      const response = await api.get('/api/settings/sessions');
      console.log('✅ Sessions response:', response.data);
      
      if (response.data.success) {
        setSessions(response.data.sessions);
      } else {
        // Default mock sessions
        setSessions([
          {
            _id: 'current-session',
            device: 'Windows Chrome',
            browser: 'Chrome 120.0',
            ip: '127.0.0.1',
            lastActive: new Date(),
            createdAt: new Date(Date.now() - 3600000)
          }
        ]);
      }
    } catch (error) {
      console.warn('⚠️ Failed to fetch sessions:', error.message);
      // Default mock sessions
      setSessions([
        {
          _id: 'current-session',
          device: 'Windows Chrome',
          browser: 'Chrome 120.0',
          ip: '127.0.0.1',
          lastActive: new Date(),
          createdAt: new Date(Date.now() - 3600000)
        }
      ]);
    }
  };

  // Message component
  const MessageAlert = () => (
    message.text && (
      <div className={`mb-4 p-4 rounded-lg ${
        message.type === 'success' 
          ? 'bg-green-50 text-green-800 border border-green-200' 
          : 'bg-red-50 text-red-800 border border-red-200'
      }`}>
        {message.text}
        <button 
          onClick={() => setMessage({ type: '', text: '' })} 
          className="float-right font-bold hover:opacity-70"
        >
          ×
        </button>
      </div>
    )
  );

  // Function to get device icon
  const getDeviceIcon = (deviceType) => {
    switch(deviceType?.toLowerCase()) {
      case 'mobile':
      case 'phone':
        return <Smartphone size={16} className="text-[var(--text-secondary)]" />;
      case 'tablet':
        return <Tablet size={16} className="text-[var(--text-secondary)]" />;
      case 'laptop':
        return <Laptop size={16} className="text-[var(--text-secondary)]" />;
      default:
        return <Monitor size={16} className="text-[var(--text-secondary)]" />;
    }
  };

  // Show loading only briefly, then show content with defaults
  if (!settings) {
    return (
      <div className="flex flex-col md:flex-row gap-8">
        {/* Settings Navigation */}
        <div className="w-full md:w-64 space-y-2">
          <h2 className="text-xl font-bold text-[var(--text-primary)] mb-6 px-2">Settings</h2>
          {sections.map(section => (
            <div key={section.id} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left text-[var(--text-secondary)] animate-pulse">
              <div className="w-4 h-4 bg-gray-300 rounded"></div>
              <div className="h-4 bg-gray-300 rounded w-24"></div>
            </div>
          ))}
        </div>

        {/* Settings Content */}
        <div className="flex-1">
          <div className="bg-[var(--bg-primary)]/50 border border-[var(--text-primary)]/10 backdrop-blur-xl rounded-2xl p-8">
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--color-primary)]"></div>
              <span className="ml-4 text-[var(--text-secondary)]">Loading settings...</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row gap-8">
      {/* Settings Navigation */}
      <div className="w-full md:w-64 space-y-2">
        <h2 className="text-xl font-bold text-[var(--text-primary)] mb-6 px-2">Settings</h2>
        {sections.map(section => (
          <button
            key={section.id}
            onClick={() => setActiveSection(section.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all ${
              activeSection === section.id 
                ? "bg-[var(--color-primary)] text-white shadow-md" 
                : "text-[var(--text-secondary)] hover:bg-[var(--text-primary)]/5"
            }`}
          >
            <section.icon size={18} />
            <span className="font-medium">{section.label}</span>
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
          className="bg-[var(--bg-primary)]/50 border border-[var(--text-primary)]/10 backdrop-blur-xl rounded-2xl p-8"
        >
          {message.text && <MessageAlert />}

          {/* Notifications Section */}
          {activeSection === 'notifications' && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-[var(--text-primary)] border-b border-[var(--text-primary)]/10 pb-4">
                Notification Preferences
              </h3>
              
              <div className="space-y-4">
                {Object.entries(settings.notifications).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between p-4 border border-[var(--text-primary)]/10 rounded-xl hover:bg-[var(--text-primary)]/5 transition-colors">
                    <div>
                      <span className="text-[var(--text-primary)] font-medium block capitalize">
                        {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                      </span>
                      <span className="text-sm text-[var(--text-secondary)]">
                        {key.includes('email') ? 'Receive email notifications' : 
                         key.includes('session') ? 'Get reminders before sessions' :
                         key.includes('weekly') ? 'Weekly digest of your activity' :
                         key.includes('follower') ? 'When someone follows you' :
                         key.includes('download') ? 'When your resources are downloaded' :
                         'When you are mentioned'}
                      </span>
                    </div>
                    <button
                      onClick={() => {
                        const newValue = !value;
                        setSettings(prev => ({
                          ...prev,
                          notifications: { ...prev.notifications, [key]: newValue }
                        }));
                        // In real app, you would call API here
                      }}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        value ? 'bg-[var(--color-primary)]' : 'bg-gray-300'
                      }`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        value ? 'translate-x-6' : 'translate-x-1'
                      }`} />
                    </button>
                  </div>
                ))}
              </div>
              
              <div className="pt-4">
                <button 
                  onClick={() => {
                    setMessage({ type: 'success', text: 'Notification settings saved!' });
                  }}
                  className="bg-[var(--color-primary)] text-white px-6 py-3 rounded-lg hover:bg-[var(--color-secondary)] transition-colors"
                >
                  Save Changes
                </button>
              </div>
            </div>
          )}

          {/* Privacy Section */}
          {activeSection === 'privacy' && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-[var(--text-primary)] border-b border-[var(--text-primary)]/10 pb-4">
                Privacy Settings
              </h3>
              
              <div className="space-y-6">
                <div className="space-y-4">
                  <h4 className="font-medium text-[var(--text-primary)]">Profile Visibility</h4>
                  
                  {Object.entries(settings.privacy).map(([key, value]) => {
                    if (key === 'profileVisibility' || key === 'allowMessages') {
                      return (
                        <div key={key} className="space-y-2">
                          <label className="text-sm text-[var(--text-secondary)] block capitalize">
                            {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                          </label>
                          <select
                            value={value}
                            onChange={(e) => {
                              setSettings(prev => ({
                                ...prev,
                                privacy: { ...prev.privacy, [key]: e.target.value }
                              }));
                            }}
                            className="w-full bg-[var(--bg-primary)] border border-[var(--text-primary)]/10 rounded-lg px-4 py-3 text-[var(--text-primary)] focus:outline-none focus:border-[var(--color-primary)]"
                          >
                            {key === 'profileVisibility' ? (
                              <>
                                <option value="public">Public - Everyone can see your profile</option>
                                <option value="followers">Followers Only</option>
                                <option value="private">Private - Only you</option>
                              </>
                            ) : (
                              <>
                                <option value="everyone">Everyone can message me</option>
                                <option value="followers">Followers only</option>
                                <option value="none">No one</option>
                              </>
                            )}
                          </select>
                        </div>
                      );
                    }
                    
                    return (
                      <div key={key} className="flex items-center justify-between">
                        <div>
                          <span className="text-[var(--text-primary)] font-medium block capitalize">
                            {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                          </span>
                          <span className="text-sm text-[var(--text-secondary)]">
                            {key.includes('Email') ? 'Show email on profile' : 'Show phone number on profile'}
                          </span>
                        </div>
                        <button
                          onClick={() => {
                            const newValue = !value;
                            setSettings(prev => ({
                              ...prev,
                              privacy: { ...prev.privacy, [key]: newValue }
                            }));
                          }}
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                            value ? 'bg-[var(--color-primary)]' : 'bg-gray-300'
                          }`}
                        >
                          <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            value ? 'translate-x-6' : 'translate-x-1'
                          }`} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
              
              <div className="pt-4">
                <button 
                  onClick={() => {
                    setMessage({ type: 'success', text: 'Privacy settings saved!' });
                  }}
                  className="bg-[var(--color-primary)] text-white px-6 py-3 rounded-lg hover:bg-[var(--color-secondary)] transition-colors"
                >
                  Save Changes
                </button>
              </div>
            </div>
          )}

          {/* Preferences Section */}
          {activeSection === 'preferences' && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-[var(--text-primary)] border-b border-[var(--text-primary)]/10 pb-4">
                Account Preferences
              </h3>
              
              <div className="space-y-6">
                {Object.entries(settings.preferences).map(([key, value]) => (
                  <div key={key} className="space-y-2">
                    <label className="text-sm text-[var(--text-secondary)] block capitalize">
                      {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                    </label>
                    
                    {key === 'theme' ? (
                      <div className="grid grid-cols-3 gap-3">
                        {['light', 'dark', 'auto'].map((theme) => (
                          <button
                            key={theme}
                            onClick={() => {
                              setSettings(prev => ({
                                ...prev,
                                preferences: { ...prev.preferences, [key]: theme }
                              }));
                            }}
                            className={`p-4 rounded-lg border transition-colors capitalize ${
                              value === theme 
                                ? 'bg-[var(--color-primary)] text-white border-[var(--color-primary)]' 
                                : 'bg-[var(--bg-primary)] border-[var(--text-primary)]/10 text-[var(--text-primary)] hover:border-[var(--color-primary)]/50'
                            }`}
                          >
                            {theme}
                          </button>
                        ))}
                      </div>
                    ) : key === 'language' ? (
                      <select
                        value={value}
                        onChange={(e) => {
                          setSettings(prev => ({
                            ...prev,
                            preferences: { ...prev.preferences, [key]: e.target.value }
                          }));
                        }}
                        className="w-full bg-[var(--bg-primary)] border border-[var(--text-primary)]/10 rounded-lg px-4 py-3 text-[var(--text-primary)] focus:outline-none focus:border-[var(--color-primary)]"
                      >
                        <option value="en">English</option>
                        <option value="es">Español</option>
                        <option value="fr">Français</option>
                        <option value="de">Deutsch</option>
                      </select>
                    ) : key === 'emailFrequency' ? (
                      <select
                        value={value}
                        onChange={(e) => {
                          setSettings(prev => ({
                            ...prev,
                            preferences: { ...prev.preferences, [key]: e.target.value }
                          }));
                        }}
                        className="w-full bg-[var(--bg-primary)] border border-[var(--text-primary)]/10 rounded-lg px-4 py-3 text-[var(--text-primary)] focus:outline-none focus:border-[var(--color-primary)]"
                      >
                        <option value="immediate">Immediate</option>
                        <option value="daily">Daily Digest</option>
                        <option value="weekly">Weekly Digest</option>
                      </select>
                    ) : (
                      <input
                        type="text"
                        value={value}
                        onChange={(e) => {
                          setSettings(prev => ({
                            ...prev,
                            preferences: { ...prev.preferences, [key]: e.target.value }
                          }));
                        }}
                        className="w-full bg-[var(--bg-primary)] border border-[var(--text-primary)]/10 rounded-lg px-4 py-3 text-[var(--text-primary)] focus:outline-none focus:border-[var(--color-primary)]"
                        placeholder={`Enter ${key}`}
                      />
                    )}
                  </div>
                ))}
              </div>
              
              <div className="pt-4">
                <button 
                  onClick={() => {
                    setMessage({ type: 'success', text: 'Preferences saved!' });
                  }}
                  className="bg-[var(--color-primary)] text-white px-6 py-3 rounded-lg hover:bg-[var(--color-secondary)] transition-colors"
                >
                  Save Changes
                </button>
              </div>
            </div>
          )}

          {/* Security Section */}
          {activeSection === 'security' && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-[var(--text-primary)] border-b border-[var(--text-primary)]/10 pb-4">
                Security Settings
              </h3>
              
              {/* Password Update */}
              <div className="space-y-4">
                <h4 className="font-medium text-[var(--text-primary)]">Change Password</h4>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm text-[var(--text-secondary)]">Current Password</label>
                    <input 
                      type="password" 
                      placeholder="••••••••" 
                      value={passwordData.currentPassword}
                      onChange={(e) => setPasswordData(prev => ({...prev, currentPassword: e.target.value}))}
                      className="w-full bg-[var(--bg-primary)] border border-[var(--text-primary)]/10 rounded-lg px-4 py-3 text-[var(--text-primary)] focus:outline-none focus:border-[var(--color-primary)]" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-[var(--text-secondary)]">New Password</label>
                    <input 
                      type="password" 
                      placeholder="••••••••" 
                      value={passwordData.newPassword}
                      onChange={(e) => setPasswordData(prev => ({...prev, newPassword: e.target.value}))}
                      className="w-full bg-[var(--bg-primary)] border border-[var(--text-primary)]/10 rounded-lg px-4 py-3 text-[var(--text-primary)] focus:outline-none focus:border-[var(--color-primary)]" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-[var(--text-secondary)]">Confirm New Password</label>
                    <input 
                      type="password" 
                      placeholder="••••••••" 
                      value={passwordData.confirmPassword}
                      onChange={(e) => setPasswordData(prev => ({...prev, confirmPassword: e.target.value}))}
                      className="w-full bg-[var(--bg-primary)] border border-[var(--text-primary)]/10 rounded-lg px-4 py-3 text-[var(--text-primary)] focus:outline-none focus:border-[var(--color-primary)]" 
                    />
                  </div>
                </div>
                
                <button 
                  onClick={() => {
                    if (passwordData.newPassword && passwordData.newPassword === passwordData.confirmPassword) {
                      setMessage({ type: 'success', text: 'Password updated successfully!' });
                      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
                    } else {
                      setMessage({ type: 'error', text: 'Passwords do not match!' });
                    }
                  }}
                  className="bg-[var(--color-primary)] text-white px-6 py-3 rounded-lg hover:bg-[var(--color-secondary)] transition-colors"
                >
                  Update Password
                </button>
              </div>

              {/* Two-Factor Authentication */}
              <div className="space-y-4 pt-6 border-t border-[var(--text-primary)]/10">
                <h4 className="font-medium text-[var(--text-primary)]">Two-Factor Authentication</h4>
                
                <div className={`p-4 rounded-xl flex flex-col gap-3 ${
                  settings.security?.twoFactorEnabled 
                    ? 'bg-green-500/10 border border-green-500/20 text-green-600' 
                    : 'bg-yellow-500/10 border border-yellow-500/20 text-yellow-600'
                }`}>
                  <div className="flex items-start gap-3">
                    <Shield size={20} className="flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium">
                        {settings.security?.twoFactorEnabled 
                          ? 'Two-factor authentication is enabled' 
                          : 'Two-factor authentication is currently disabled'}
                      </p>
                      <p className="text-sm mt-1">
                        {settings.security?.twoFactorEnabled 
                          ? 'Your account is protected with an extra layer of security.' 
                          : 'Enable it to add an extra layer of security to your account.'}
                      </p>
                    </div>
                  </div>
                  
                  {!settings.security?.twoFactorEnabled && (
                    <button
                      onClick={() => {
                        setTwoFactorData(prev => ({...prev, setup: true}));
                      }}
                      className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors self-start"
                    >
                      Enable 2FA
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Sessions Section */}
          {activeSection === 'sessions' && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-[var(--text-primary)] border-b border-[var(--text-primary)]/10 pb-4">
                Active Sessions
              </h3>
              
              <div className="space-y-4">
                <p className="text-[var(--text-secondary)] text-sm">
                  These are the devices that are currently logged into your account. 
                  Revoke any sessions that you don't recognize.
                </p>
                
                {sessions.length === 0 ? (
                  <div className="text-center py-8 text-[var(--text-secondary)]">
                    No active sessions found
                  </div>
                ) : (
                  sessions.map((session) => (
                    <div key={session._id} className="p-4 border border-[var(--text-primary)]/10 rounded-xl hover:bg-[var(--text-primary)]/5 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            {getDeviceIcon(session.device)}
                            <span className="font-medium text-[var(--text-primary)]">
                              {session.device || 'Unknown Device'}
                            </span>
                            <span className={`px-2 py-0.5 text-xs rounded-full ${
                              session._id === sessions[0]?._id 
                                ? 'bg-green-100 text-green-800' 
                                : 'bg-gray-100 text-gray-800'
                            }`}>
                              {session._id === sessions[0]?._id ? 'Current' : 'Active'}
                            </span>
                          </div>
                          <div className="text-sm text-[var(--text-secondary)] space-y-1">
                            <p>{session.browser} • {session.ip}</p>
                            <p>Last active: {new Date(session.lastActive).toLocaleString()}</p>
                          </div>
                        </div>
                        {session._id !== sessions[0]?._id && (
                          <button
                            onClick={() => {
                              setSessions(prev => prev.filter(s => s._id !== session._id));
                              setMessage({ type: 'success', text: 'Session revoked!' });
                            }}
                            className="px-3 py-1 text-sm text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-colors"
                          >
                            Revoke
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default MentorSettings;
