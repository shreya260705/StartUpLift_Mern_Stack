import React from "react";
import { motion } from "framer-motion";
import { MessageSquare, Heart, Share2, ThumbsUp } from "lucide-react";

const DashboardNetwork = () => {
  const posts = [
    {
      id: 1,
      author: "Alex Rivera",
      role: "Founder @ EcoBottle",
      time: "2h ago",
      content: "Just closed our pre-seed round! Huge thanks to the StartupLift mentors for the pitch deck feedback. 🚀 #fundraising #startup",
      likes: 24,
      comments: 5,
      avatar: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
      id: 2,
      author: "Priya Sharma",
      role: "CTO @ DataMind",
      time: "5h ago",
      content: "Looking for recommendations on a good legal firm for IP protection in the EU. Any suggestions?",
      likes: 12,
      comments: 8,
      avatar: "https://randomuser.me/api/portraits/women/65.jpg"
    }
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-[var(--text-primary)]">Founder Network</h1>
        <p className="text-[var(--text-secondary)] mt-1">Connect, share, and learn from other founders.</p>
      </motion.div>

      {/* Post Composer (Mock) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-[var(--bg-primary)]/50 backdrop-blur-xl border border-[var(--color-primary)]/10 rounded-2xl p-6"
      >
        <div className="flex gap-4">
          <div className="w-10 h-10 rounded-full bg-[var(--color-primary)]/20 flex items-center justify-center text-[var(--color-primary)] font-bold">
            U
          </div>
          <input 
            type="text" 
            placeholder="Share your milestones or ask a question..." 
            className="flex-1 bg-[var(--bg-primary)] border border-[var(--text-primary)]/10 rounded-full px-6 focus:outline-none focus:border-[var(--color-primary)]/50"
          />
        </div>
      </motion.div>

      {/* Feed */}
      <div className="space-y-6">
        {posts.map((post, i) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-[var(--bg-primary)]/50 backdrop-blur-xl border border-[var(--color-primary)]/10 rounded-2xl p-6 hover:border-[var(--color-primary)]/20 transition-all"
          >
            <div className="flex items-center gap-4 mb-4">
              <img src={post.avatar} alt={post.author} className="w-12 h-12 rounded-full" />
              <div>
                <h3 className="font-bold text-[var(--text-primary)]">{post.author}</h3>
                <p className="text-xs text-[var(--text-secondary)]">{post.role} • {post.time}</p>
              </div>
            </div>

            <p className="text-[var(--text-primary)] mb-6 text-base leading-relaxed">
              {post.content}
            </p>

            <div className="flex items-center gap-6 border-t border-[var(--text-primary)]/5 pt-4">
              <button className="flex items-center gap-2 text-[var(--text-secondary)] hover:text-red-500 transition-colors text-sm font-medium">
                <Heart size={18} /> {post.likes}
              </button>
              <button className="flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--color-primary)] transition-colors text-sm font-medium">
                <MessageSquare size={18} /> {post.comments}
              </button>
              <button className="flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--color-primary)] transition-colors text-sm font-medium ml-auto">
                <Share2 size={18} /> Share
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default DashboardNetwork;
