import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        {/* landing page hero dramatic dark gym with red lighting */}
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
          alt="Gym interior"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-background/80 bg-gradient-to-t from-background via-background/60 to-transparent mix-blend-multiply" />
        
        {/* Subtle orange glow effect */}
        <img 
          src={`${import.meta.env.BASE_URL}images/orange-glow.png`}
          alt=""
          className="absolute top-1/4 right-1/4 w-[800px] h-[800px] opacity-30 mix-blend-screen pointer-events-none"
        />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left pt-20 pb-32">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-6"
          >
            <MapPin size={16} className="text-primary" />
            <span className="text-xs font-semibold tracking-wider text-white/80 uppercase">
              Chandra Layout & Nagarbhavi, Bangalore
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
            className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-display font-bold leading-[0.9] text-white mb-6 text-glow"
          >
            FORGE YOUR <br />
            <span className="text-primary">LEGACY</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground mb-10 max-w-xl mx-auto md:mx-0 font-medium"
          >
            Join Titan's Fitness — the top-rated gym in Bangalore offering expert personal training, professional strength conditioning, and specialized weight loss programs.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start"
          >
            <a
              href="#pricing"
              className="w-full sm:w-auto px-8 py-4 bg-primary text-white font-display font-bold text-lg tracking-widest uppercase rounded-sm hover:bg-white hover:text-black transition-all duration-300 flex items-center justify-center gap-2 group box-glow"
            >
              Start Journey
              <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#services"
              className="w-full sm:w-auto px-8 py-4 bg-transparent border border-white/20 text-white font-display font-bold text-lg tracking-widest uppercase rounded-sm hover:bg-white/10 transition-all duration-300 flex items-center justify-center"
            >
              Explore Services
            </a>
          </motion.div>
        </div>
      </div>

      {/* Decorative slant at the bottom */}
      <div className="absolute bottom-0 w-full h-24 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  );
}
