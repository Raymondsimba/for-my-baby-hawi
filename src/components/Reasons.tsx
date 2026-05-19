import { CONTENT } from "../constants/content";
import { Section } from "./Section";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export const Reasons = () => {
  return (
    <Section>
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-serif text-rose-900 text-center mb-16">
          Why I Appreciate You
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {CONTENT.reasons.map((reason, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/80 p-8 rounded-2xl shadow-lg border border-rose-100 text-center space-y-4 hover:shadow-xl transition-shadow"
            >
              <div className="w-12 h-12 bg-rose-50 rounded-full flex items-center justify-center mx-auto">
                <Heart className="text-rose-500 fill-rose-500" size={24} />
              </div>
              <h3 className="text-xl font-serif text-rose-800">{reason.title}</h3>
              <p className="text-slate-600 font-light">{reason.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
};