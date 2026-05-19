import { useState, useRef } from "react";
import { CONTENT } from "../constants/content";
import { Section } from "./Section";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { Heart, Sparkles } from "lucide-react";

export const Proposal = () => {
  const [isAccepted, setIsAccepted] = useState(false);
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [noCount, setNoCount] = useState(0);
  const [noScale, setNoScale] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleNoInteraction = () => {
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const maxX = rect.width / 2 - 50;
    const maxY = rect.height / 2 - 30;

    const randomX = (Math.random() - 0.5) * maxX * 1.5;
    const randomY = (Math.random() - 0.5) * maxY * 1.5;

    setNoButtonPos({ x: randomX, y: randomY });
    setNoCount((prev) => prev + 1);
    setNoScale((prev) => Math.max(0.4, prev - 0.1));

    const message = CONTENT.proposal.noMessages[noCount % CONTENT.proposal.noMessages.length];
    toast(message, {
      icon: "🥺",
      style: { background: "#fff1f2", color: "#e11d48" },
    });
  };

  const handleYes = () => {
    setIsAccepted(true);
    toast.success("Hooray! Best day ever! ❤️", {
      duration: 5000,
    });
  };

  return (
    <Section className="relative overflow-hidden min-h-[80vh]">
      <div 
        ref={containerRef}
        className="max-w-4xl mx-auto text-center relative z-10 w-full"
      >
        <AnimatePresence mode="wait">
          {!isAccepted ? (
            <motion.div
              key="ask"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="space-y-12"
            >
              <div className="relative inline-block">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="absolute -top-12 -left-12 text-rose-400"
                >
                  <Heart size={48} fill="currentColor" />
                </motion.div>
                <h2 className="text-4xl md:text-7xl font-serif text-rose-900 drop-shadow-sm px-4">
                  {CONTENT.proposal.question}
                </h2>
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ repeat: Infinity, duration: 2, delay: 1 }}
                  className="absolute -bottom-12 -right-12 text-rose-400"
                >
                  <Heart size={48} fill="currentColor" />
                </motion.div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-8 mt-12 min-h-[200px]">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleYes}
                  className="px-12 py-4 bg-rose-500 text-white rounded-full text-2xl font-bold shadow-xl shadow-rose-200 hover:bg-rose-600 transition-colors flex items-center gap-2"
                >
                  Yes ❤️
                </motion.button>

                <motion.button
                  animate={{ 
                    x: noButtonPos.x, 
                    y: noButtonPos.y,
                    scale: noScale
                  }}
                  onMouseEnter={handleNoInteraction}
                  onClick={handleNoInteraction}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="px-8 py-3 bg-slate-100 text-slate-500 rounded-full text-xl font-medium border border-slate-200 hover:bg-white"
                >
                  No 💔
                </motion.button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <div className="relative inline-block">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", damping: 10 }}
                  className="w-32 h-32 bg-rose-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl"
                >
                  <Sparkles size={64} className="text-white" />
                </motion.div>
                <h2 className="text-5xl md:text-7xl font-serif text-rose-900 mb-6">
                  YESSS! ❤️
                </h2>
                <p className="text-2xl md:text-3xl text-rose-600 font-light italic">
                  {CONTENT.proposal.successMessage}
                </p>
                
                <div className="mt-12 flex justify-center gap-4">
                  {[...Array(12)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ 
                        opacity: [0, 1, 0],
                        y: -100 - Math.random() * 200,
                        x: (Math.random() - 0.5) * 200
                      }}
                      transition={{ 
                        repeat: Infinity, 
                        duration: 2 + Math.random() * 2,
                        delay: i * 0.2
                      }}
                      className="text-rose-400 absolute"
                    >
                      <Heart size={24} fill="currentColor" />
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Section>
  );
};