import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Eye, ArrowRight } from "lucide-react";
import axios from 'axios';

export default function StartupsSection() {
  const [startups, setStartups] = useState([]);

  useEffect(() => {
    const fetchStartups = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/startups");
        setStartups(res.data);
      } catch (err) {
        console.error("Failed to fetch startups", err);
      }
    };
    fetchStartups();
  }, []);

  if (startups.length === 0) {
    return (
      <section className="py-24 bg-[var(--bg-primary)] flex flex-col items-center justify-center">
        <div className="w-12 h-12 border-4 border-cyan-500/20 border-t-cyan-500 rounded-full animate-spin mb-4"></div>
        <p className="text-gray-500 font-bold text-xs uppercase tracking-[0.2em]">Synchronizing Startup Ecosystem...</p>
      </section>
    );
  }

  return (
    <section id="startups" className="py-12 sm:py-16 md:py-24 bg-[var(--bg-primary)] overflow-hidden relative">

      {/* Texture Background */}
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#888_1px,transparent_1px)] [background-size:20px_20px]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-8 md:mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-4 md:gap-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight mb-3 md:mb-4">
            Fresh Ideas on the <span className="text-cyan-500/80">Horizon</span>
          </h2>
          <p className="text-[var(--text-secondary)] text-base sm:text-lg max-w-2xl font-medium">
            Discover the latest high-growth ventures and disruptive technologies joining our ecosystem.
          </p>
        </motion.div>

        <motion.button
          className="flex items-center gap-2 text-cyan-400 font-black uppercase tracking-widest text-[10px] hover:text-white transition-all group"
          whileHover={{ x: 5 }}
        >
          View all startups <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
        </motion.button>
      </div>

      {/* Infinite Horizontal Scrolling Marquee */}
      <div className="relative w-full overflow-hidden py-10">
        {/* Gradient Masks */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-48 bg-gradient-to-r from-[var(--bg-primary)] to-transparent z-20 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-48 bg-gradient-to-l from-[var(--bg-primary)] to-transparent z-20 pointer-events-none"></div>

        <motion.div
          className="flex gap-4 sm:gap-8 w-max px-4"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 50,
            repeat: Infinity,
            ease: "linear"
          }}
          whileHover={{ animationPlayState: 'paused' }}
        >
          {/* Duplicate list for seamless loop - ensuring at least 8 items for smooth marquee */}
          {[...startups, ...startups, ...startups].map((startup, index) => (
            <div
              key={`${startup._id}-${index}`}
              className="w-[300px] sm:w-[380px] md:w-[420px] flex-shrink-0 group relative cinematic-glass border border-white/5 rounded-[2rem] p-6 sm:p-7 flex flex-col hover:border-cyan-500/30 transition-all duration-500 shadow-[0_20px_50px_rgba(0,0,0,0.3)] hover:-translate-y-2"
            >
              {/* Internal Glow */}
              <div className="absolute top-0 right-0 -mr-4 -mt-4 w-24 h-24 bg-cyan-500/5 rounded-full blur-2xl group-hover:bg-cyan-500/10 transition-all duration-700" />

              {/* 1. Header: Date & Views */}
              <div className="flex justify-between items-center text-[10px] text-gray-500 font-black uppercase tracking-[0.2em] mb-6">
                <span>{startup.date}</span>
                <div className="flex items-center gap-2 px-2 py-0.5 rounded-full bg-white/5 border border-white/5">
                  <Eye size={12} className="text-cyan-500/50" />
                  <span className="text-gray-400">{startup.views}</span>
                </div>
              </div>

              {/* 2. Author Profile */}
              <div className="flex justify-between items-center mb-6">
                <div className="flex-1 pr-2">
                  <p className="text-[11px] font-black text-white uppercase tracking-tight">
                    {startup.author?.name} <span className="text-gray-500 block text-[9px] font-bold mt-0.5 tracking-widest">{startup.author?.role}</span>
                  </p>
                </div>
                {startup.author?.avatar && (
                  <img
                    src={startup.author.avatar}
                    alt={startup.author.name}
                    className="w-10 h-10 rounded-xl border border-white/10 shadow-lg"
                  />
                )}
              </div>

              {/* 3. Startup Title */}
              <h3 className="text-xl font-black text-white leading-tight mb-3 group-hover:text-cyan-400 transition-colors tracking-tight line-clamp-2">
                {startup.name}
              </h3>

              {/* 4. Description */}
              <p className="text-[13px] text-gray-400 leading-relaxed mb-6 line-clamp-3 font-medium flex-grow">
                {startup.desc}
              </p>

              {/* 5. Image */}
              <div className="w-full h-40 sm:h-48 rounded-2xl overflow-hidden mb-8 relative border border-white/5">
                <img
                  src={startup.image}
                  alt={startup.name}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 grayscale-[0.2] group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              </div>

              {/* 6. Footer: Category & Details Button */}
              <div className="flex items-center justify-between mt-auto">
                <span className="px-3 py-1.5 rounded-xl bg-cyan-500/5 border border-cyan-500/10 text-[9px] font-black text-cyan-400 tracking-wider uppercase">
                  {startup.category}
                </span>

                <button className="bg-white/5 hover:bg-cyan-500 text-gray-300 hover:text-white border border-white/10 hover:border-cyan-500 text-[10px] font-black px-6 py-2.5 rounded-2xl transition-all duration-300 uppercase tracking-widest">
                  Details
                </button>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
