import { motion } from "framer-motion";
import { CONTENT } from "../constants/content";
import { ChevronDown } from "lucide-react";

export const Hero = () => {
  return (
    <section className="h-screen relative flex flex-col items-center justify-center text-center overflow-hidden">
      <motion.div
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2 }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-black/30 z-10" />
        <img
          src={CONTENT.hero.backgroundImage}
          alt="Romantic Background"
          className="w-full h-full object-cover"
        />
      </motion.div>

      <div className="relative z-20 text-white px-4">
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-6xl md:text-8xl font-serif mb-4 drop-shadow-lg"
        >
          {CONTENT.hero.title}
        </motion.h1>
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="text-xl md:text-2xl font-light italic opacity-90 tracking-wide"
        >
          {CONTENT.hero.subtitle}
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/70 animate-bounce"
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
};