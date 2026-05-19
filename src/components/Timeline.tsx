import { useEffect, useState } from "react";
import { CONTENT } from "../constants/content";
import { Section } from "./Section";
import { differenceInDays, differenceInHours, differenceInMinutes, differenceInSeconds } from "date-fns";
import { motion } from "framer-motion";

export const Timeline = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const start = new Date(CONTENT.dates.anniversary);
    
    const timer = setInterval(() => {
      const now = new Date();
      setTimeLeft({
        days: differenceInDays(now, start),
        hours: differenceInHours(now, start) % 24,
        minutes: differenceInMinutes(now, start) % 60,
        seconds: differenceInSeconds(now, start) % 60,
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const items = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <Section className="bg-rose-50/30">
      <div className="text-center max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-serif text-rose-800 mb-4">
          Time Spent Together
        </h2>
        <p className="text-slate-500 mb-12 font-light italic">Every second with you is a treasure</p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {items.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-6 rounded-3xl shadow-md border border-rose-50"
            >
              <div className="text-4xl md:text-5xl font-serif text-rose-600 mb-2">
                {item.value}
              </div>
              <div className="text-xs uppercase tracking-widest text-slate-400 font-medium">
                {item.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
};