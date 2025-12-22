import React from 'react';
import { motion } from 'framer-motion';
import { DollarSign, TrendingUp, Calendar, ArrowUpRight } from 'lucide-react';

const MentorFundingHistory = () => {
    // Mock Data - In a real scenario, this would come from props or an API call
    const fundingHistory = [
        { id: 1, startup: "TechNova Inc.", amount: "$50,000", date: "Dec 12, 2024", type: "Seed", status: "Completed" },
        { id: 2, startup: "GreenLeaf", amount: "$25,000", date: "Nov 28, 2024", type: "Grant", status: "Completed" },
        { id: 3, startup: "QuantumAI", amount: "$120,000", date: "Oct 15, 2024", type: "Series A", status: "Pending" },
        { id: 4, startup: "BioLife", amount: "$75,000", date: "Sep 05, 2024", type: "Seed", status: "Completed" },
    ];

    return (
        <div className="cinematic-glass rounded-[2rem] p-8 shadow-2xl border border-white/5 relative overflow-hidden group h-full">
            {/* Decorative Background */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 group-hover:bg-emerald-500/10 transition-all duration-700" />

            <div className="flex items-center justify-between mb-8 relative z-10">
                <h3 className="text-xl font-bold text-white tracking-tight flex items-center gap-3">
                    <div className="p-2 bg-emerald-500/10 rounded-xl text-emerald-400">
                        <DollarSign size={20} />
                    </div>
                    Funding History
                </h3>
                <button className="text-sm font-black uppercase tracking-widest text-emerald-400 hover:text-emerald-300 transition-colors flex items-center gap-2 group/link">
                    View All
                    <ArrowUpRight size={14} className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                </button>
            </div>

            <div className="space-y-4 relative z-10">
                {fundingHistory.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.02] hover:bg-white/[0.05] transition-all border border-white/5 group/item">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 flex items-center justify-center text-white font-bold border border-white/10">
                                {item.startup.charAt(0)}
                            </div>
                            <div>
                                <h4 className="font-bold text-white text-sm group-hover/item:text-emerald-300 transition-colors">{item.startup}</h4>
                                <div className="flex items-center gap-2 text-[10px] text-gray-400 uppercase tracking-wider font-bold mt-0.5">
                                    <span>{item.type}</span>
                                    <span className="w-1 h-1 rounded-full bg-gray-600" />
                                    <span className="flex items-center gap-1">
                                        <Calendar size={10} /> {item.date}
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="font-bold text-white text-base text-glow-emerald">{item.amount}</p>
                            <span className={`text-[10px] font-black uppercase tracking-widest ${item.status === 'Completed' ? 'text-emerald-500' : 'text-amber-500'
                                }`}>
                                {item.status}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Total Invested */}
            <div className="mt-8 pt-6 border-t border-white/5 flex justify-between items-end relative z-10">
                <div>
                    <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.2em] mb-1">Total Invested</p>
                    <p className="text-3xl font-black text-white tracking-tight">$270,000</p>
                </div>
                <div className="p-3 bg-white/5 rounded-xl text-emerald-400 animate-pulse-soft">
                    <TrendingUp size={24} />
                </div>
            </div>
        </div>
    );
};

export default MentorFundingHistory;
