import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "What makes StartupLift unique?",
    answer: "We focus on a community-driven approach, combining mentorship from day one with a platform designed for rapid iteration and feedback."
  },
  {
    question: "What kind of exposure can I expect?",
    answer: "Your startup will be visible to our network of 10,000+ founders, investors, and early adopters who are eager to test and support new ideas."
  },
  {
    question: "Is there a fee to join?",
    answer: "Joining the community is free. We offer premium tiers for advanced analytics and direct investor introductions."
  },
  {
    question: "How do I update my project?",
    answer: "You can update your project details, milestones, and pitch deck at any time directly from your dashboard."
  }
];

function FAQItem({ question, answer, isOpen, onClick }) {
  return (
    <div className="border-b border-[var(--text-primary)]/10">
      <button
        onClick={onClick}
        className="w-full py-6 flex items-center justify-between text-left focus:outline-none"
      >
        <span className="text-xl font-medium text-[var(--text-primary)]">{question}</span>
        <span className="text-[var(--color-primary)]">
          {isOpen ? <Minus size={24} /> : <Plus size={24} />}
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-[var(--text-secondary)] text-lg leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-16 sm:py-20 md:py-24 bg-[var(--bg-primary)]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--text-primary)] text-center mb-10 sm:mb-16">
          Questions? We've got answers.
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-[var(--text-primary)]/10">
              <button
                onClick={() => setOpenIndex(index === openIndex ? null : index)}
                className="w-full py-5 sm:py-6 flex items-center justify-between text-left focus:outline-none"
              >
                <span className="text-lg sm:text-xl font-medium text-[var(--text-primary)] pr-4">{faq.question}</span>
                <span className="text-[var(--color-primary)] shrink-0">
                  {openIndex === index ? <Minus size={20} className="sm:w-6 sm:h-6" /> : <Plus size={20} className="sm:w-6 sm:h-6" />}
                </span>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="pb-5 sm:pb-6 text-[var(--text-secondary)] text-base sm:text-lg leading-relaxed">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
