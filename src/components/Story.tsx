import { CONTENT } from "../constants/content";
import { Section } from "./Section";
import { motion } from "framer-motion";
import { Calendar } from "lucide-react";

export const Story = () => {
  return (
    <Section className="bg-rose-50/50">
      <div className="max-w-5xl mx-auto text-center space-y-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 px-6 py-2 bg-rose-100 text-rose-600 rounded-full font-medium"
        >
          <Calendar size={18} />
          {CONTENT.story.milestone}
        </motion.div>

        <h2 className="text-4xl md:text-6xl font-serif text-rose-900">
          {CONTENT.story.title}
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 relative">
            <motion.div
              initial={{ rotate: -5, opacity: 0 }}
              whileInView={{ rotate: -2, opacity: 1 }}
              className="bg-white p-3 shadow-xl rounded-sm"
            >
              <img
                src={CONTENT.story.image}
                alt="Our Story"
                className="w-full aspect-square object-cover"
              />
              <p className="font-serif italic mt-4 text-slate-500">The day it all began...</p>
            </motion.div>
          </div>
          <div className="order-1 md:order-2 text-left space-y-6">
            <p className="text-xl md:text-2xl text-slate-700 leading-relaxed italic">
              "{CONTENT.story.description}"
            </p>
            <div className="h-1 w-24 bg-rose-200" />
            <p className="text-slate-500 font-light">
              Since that day, every moment has been a testament to the love we share and the peace you bring to my soul.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
};