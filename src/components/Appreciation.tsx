import { CONTENT } from "../constants/content";
import { Section } from "./Section";
import { motion } from "framer-motion";

export const Appreciation = () => {
  return (
    <Section className="bg-white/50 backdrop-blur-sm">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 space-y-6">
          <motion.h2 
            className="text-4xl md:text-5xl font-serif text-rose-600 mb-8"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            {CONTENT.appreciation.title}
          </motion.h2>
          {CONTENT.appreciation.paragraphs.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="text-lg md:text-xl text-slate-700 leading-relaxed font-light"
            >
              {p}
            </motion.p>
          ))}
        </div>
        <motion.div 
          className="flex-1 w-full max-w-sm"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl rotate-2">
            <img
              src={CONTENT.appreciation.image}
              alt="Appreciation"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </Section>
  );
};