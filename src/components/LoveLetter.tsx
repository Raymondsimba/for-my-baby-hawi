import { CONTENT } from "../constants/content";
import { Section } from "./Section";
import { motion } from "framer-motion";

export const LoveLetter = () => {
  return (
    <Section className="bg-stone-50">
      <div className="max-w-3xl mx-auto bg-white p-10 md:p-20 shadow-2xl relative">
        <div className="absolute top-0 left-0 w-full h-2 bg-rose-400 opacity-20" />
        <div className="absolute top-4 left-4 border-2 border-rose-100 w-[calc(100%-32px)] h-[calc(100%-32px)]" />
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 2 }}
          className="relative z-10 space-y-8"
        >
          <p className="font-serif text-rose-800 italic text-xl">Dearest Hawi,</p>
          
          <div className="space-y-6">
            {CONTENT.loveLetter.text.split("\
").map((line, i) => (
              <p key={i} className="text-lg md:text-xl text-slate-700 leading-relaxed font-light first-letter:text-4xl first-letter:font-serif first-letter:text-rose-500">
                {line}
              </p>
            ))}
          </div>
          
          <div className="pt-10 text-right">
            <p className="font-serif text-rose-800 text-lg">With all my love,</p>
            <p className="font-serif text-rose-900 text-3xl mt-2">{CONTENT.names.him}</p>
          </div>
        </motion.div>
      </div>
    </Section>
  );
};