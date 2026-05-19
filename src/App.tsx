import { FloatingHearts } from "./components/FloatingHearts";
import { Hero } from "./components/Hero";
import { Appreciation } from "./components/Appreciation";
import { Story } from "./components/Story";
import { Reasons } from "./components/Reasons";
import { Timeline } from "./components/Timeline";
import { Gallery } from "./components/Gallery";
import { Proposal } from "./components/Proposal";
import { LoveLetter } from "./components/LoveLetter";
import { Toaster } from "sonner";
import { motion, useScroll, useSpring } from "framer-motion";

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen bg-[#fffafa] selection:bg-rose-100 selection:text-rose-900">
      <Toaster position="top-center" />
      
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1.5 bg-rose-400 origin-left z-50 rounded-r-full"
        style={{ scaleX }}
      />

      <FloatingHearts />
      
      <main className="relative z-10">
        <Hero />
        <Appreciation />
        <Story />
        <Timeline />
        <Reasons />
        <LoveLetter />
        <Gallery />
        <Proposal />
        
        <footer className="py-20 text-center bg-white border-t border-rose-50">
          <p className="text-slate-400 font-serif italic">
            Made with all my heart for Hawi ❤️
          </p>
          <p className="text-slate-300 text-sm mt-2">© 2024 Ray & Hawi</p>
        </footer>
      </main>
    </div>
  );
}

export default App;