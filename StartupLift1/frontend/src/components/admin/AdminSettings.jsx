// src/components/admin/AdminSettings.jsx
import React, { useState, useEffect } from 'react';
import { Save, AlertTriangle, ShieldCheck, Settings } from 'lucide-react';

const AdminSettings = () => {
    const [settings, setSettings] = useState({
        siteName: '',
        supportEmail: '',
        allowRegistration: true,
        maintenanceMode: false
    });
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState(null);

    useEffect(() => {
        fetchSettings();
    }, []);

    const fetchSettings = async () => {
        try {
            const res = await fetch('http://localhost:5000/api/admin/settings');
            const data = await res.json();
            setSettings(data);
            setLoading(false);
        } catch (err) {
            console.error('Error fetching settings:', err);
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setSettings({
            ...settings,
            [name]: type === 'checkbox' ? checked : value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage(null);
        try {
            const res = await fetch('http://localhost:5000/api/admin/settings', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(settings)
            });
            if (res.ok) {
                setMessage({ type: 'success', text: 'Settings updated successfully' });
            } else {
                setMessage({ type: 'error', text: 'Failed to update settings' });
            }
        } catch (err) {
            setMessage({ type: 'error', text: 'An error occurred' });
        }
    };

    if (loading) return <div className="p-8 text-gray-500 text-center">Loading settings...</div>;

    return (
        <div className="space-y-10 animate-in fade-in duration-700">
            <div className="px-2 sm:px-0">
                <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-2 ">Core <span className="text-cyan-500/80">Protocols</span></h1>
                <p className="text-sm sm:text-base text-gray-500 font-medium">Fine-tune platform parameters and system-level configurations.</p>
            </div>

            {message && (
                <div className={`p-4 rounded-[1.25rem] border backdrop-blur-3xl animate-in slide-in-from-top-4 duration-500 ${message.type === 'success'
                    ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.1)]'
                    : 'bg-rose-500/10 border-rose-500/20 text-rose-400 shadow-[0_0_20px_rgba(244,63,94,0.1)]'
                    }`}>
                    <div className="flex items-center gap-3 font-black text-[10px] uppercase tracking-widest">
                        {message.type === 'success' ? <ShieldCheck size={16} /> : <AlertTriangle size={16} />}
                        {message.text}
                    </div>
                </div>
            )}

            <div className="cinematic-glass p-8 sm:p-12 rounded-[2.5rem] border border-white/5 shadow-[0_25px_60px_rgba(0,0,0,0.4)] max-w-3xl relative overflow-hidden group transition-all duration-700">
                {/* Decorative Internal Glow */}
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-cyan-500/10 blur-[80px] rounded-full group-hover:bg-cyan-500/20 transition-all duration-700" />

                <form onSubmit={handleSubmit} className="space-y-10 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-2">
                            <label className="block text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] ml-1">Platform Identity</label>
                            <input
                                type="text"
                                name="siteName"
                                placeholder="E.g. StartupLift Pro"
                                className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-white font-medium focus:ring-2 focus:ring-cyan-500/30 outline-none transition-all placeholder:text-gray-700 hover:bg-white/10"
                                value={settings.siteName}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="block text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] ml-1">Communication Hub</label>
                            <input
                                type="email"
                                name="supportEmail"
                                placeholder="support@domain.com"
                                className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-white font-medium focus:ring-2 focus:ring-cyan-500/30 outline-none transition-all placeholder:text-gray-700 hover:bg-white/10"
                                value={settings.supportEmail}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div className="pt-10 border-t border-white/5 space-y-8">
                        <div className="flex items-center gap-3 mb-2">
                            <ShieldCheck size={18} className="text-cyan-500" />
                            <h3 className="text-sm font-black text-white uppercase tracking-widest">Access Controls</h3>
                        </div>

                        <div className="space-y-6">
                            <div className="flex items-center justify-between p-6 bg-white/[0.02] border border-white/5 rounded-[2rem] hover:bg-white/[0.04] transition-all group/toggle">
                                <div className="max-w-[70%]">
                                    <label className="text-white font-black text-xs uppercase tracking-widest block mb-1">Onboarding Gate</label>
                                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-tight">Enable or restrict high-level asset registration.</p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => handleChange({ target: { name: 'allowRegistration', type: 'checkbox', checked: !settings.allowRegistration } })}
                                    className={`relative w-14 h-8 rounded-xl p-1 transition-all duration-500 ${settings.allowRegistration ? 'bg-cyan-500/20 shadow-[0_0_15px_rgba(6,182,212,0.3)]' : 'bg-white/5'}`}
                                >
                                    <div className={`w-6 h-6 rounded-[10px] shadow-lg transition-all duration-500 flex items-center justify-center ${settings.allowRegistration ? 'translate-x-6 bg-cyan-500' : 'translate-x-0 bg-gray-600'}`}>
                                        <div className="w-1.5 h-1.5 rounded-full bg-white/40" />
                                    </div>
                                </button>
                            </div>

                            <div className="flex items-center justify-between p-6 bg-white/[0.02] border border-white/5 rounded-[2rem] hover:bg-white/[0.04] transition-all group/toggle">
                                <div className="max-w-[70%]">
                                    <label className="text-white font-black text-xs uppercase tracking-widest flex items-center gap-2 mb-1">
                                        Isolation Mode
                                        {settings.maintenanceMode && <AlertTriangle size={14} className="text-rose-500 animate-pulse" />}
                                    </label>
                                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-tight">Deploy global state lock for system integrity checks.</p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => handleChange({ target: { name: 'maintenanceMode', type: 'checkbox', checked: !settings.maintenanceMode } })}
                                    className={`relative w-14 h-8 rounded-xl p-1 transition-all duration-500 ${settings.maintenanceMode ? 'bg-rose-500/20 shadow-[0_0_15px_rgba(244,63,94,0.3)]' : 'bg-white/5'}`}
                                >
                                    <div className={`w-6 h-6 rounded-[10px] shadow-lg transition-all duration-500 flex items-center justify-center ${settings.maintenanceMode ? 'translate-x-6 bg-rose-500' : 'translate-x-0 bg-gray-600'}`}>
                                        <div className="w-1.5 h-1.5 rounded-full bg-white/40" />
                                    </div>
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="pt-6">
                        <button
                            type="submit"
                            className="w-full bg-gradient-to-r from-cyan-600 to-blue-700 hover:from-cyan-500 hover:to-blue-600 text-white p-5 rounded-2xl font-black text-[11px] uppercase tracking-[0.25em] flex items-center justify-center transition-all shadow-[0_10px_30px_rgba(0,0,0,0.3)] hover:shadow-cyan-500/20 active:scale-[0.98] group/btn"
                        >
                            <Save size={18} className="mr-3 group-hover/btn:scale-110 transition-transform" />
                            Commit Protocol Changes
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AdminSettings;
