import React from "react";
import { motion } from "framer-motion";

const tools = [
  "Figma", "Notion", "Slack", "Discord",
  "GitHub", "Linear", "Vercel", "Stripe",
  "Framer", "React", "Tailwind", "Firebase"
];

function ToolTag({ name }) {
  return (
    <div className="mx-4 px-6 py-3 rounded-full border border-[var(--text-primary)]/10 bg-[var(--bg-primary)] text-[var(--text-secondary)] font-semibold text-lg whitespace-nowrap">
      {name}
    </div>
  );
}

export default function ToolsSection() {
  return (
    <section id="tools" className="py-16 sm:py-20 md:py-24 overflow-hidden bg-[var(--bg-primary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center mb-10 sm:mb-16">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--text-primary)] mb-3 sm:mb-4 px-4">
          Works Seamlessly with Your Tools
        </h2>
        <p className="text-[var(--text-secondary)] text-base sm:text-lg px-4">Integrate with the stack you already love.</p>
      </div>

      <div className="relative flex overflow-hidden">

        {/* Gradient Masks */}
        <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-r from-[var(--bg-primary)] to-transparent z-10"></div>
        <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-l from-[var(--bg-primary)] to-transparent z-10"></div>

        <motion.div
          className="flex"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        >
          {/* Double the list for seamless loop */}
          {[...tools, ...tools].map((tool, index) => (
            <div key={`${tool}-${index}`} className="mx-2 sm:mx-4 px-4 sm:px-6 py-2 sm:py-3 rounded-full border border-[var(--text-primary)]/10 bg-[var(--bg-primary)] text-[var(--text-secondary)] font-semibold text-base sm:text-lg whitespace-nowrap">
              {tool}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
