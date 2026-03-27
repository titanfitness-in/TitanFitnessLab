import { motion } from "framer-motion";
import { Trophy, Users, Star, Clock } from "lucide-react";

const stats = [
  { icon: Trophy, value: "10+", label: "Years Experience" },
  { icon: Users, value: "2000+", label: "Happy Members" },
  { icon: Star, value: "4.8", label: "Google Rating" },
  { icon: Clock, value: "17h", label: "Open Daily" },
];

export function About() {
  return (
    <section id="about" className="py-24 bg-background relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Images/Visuals */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-lg overflow-hidden border border-white/10 relative z-10">
              {/* athlete lifting weights focused portrait */}
              <img
                src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop"
                alt="Athlete training"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
            </div>
            
            {/* Decorative elements behind image */}
            <div className="absolute -top-6 -left-6 w-full h-full border-2 border-primary/30 rounded-lg z-0" />
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-primary/20 blur-[60px] rounded-full z-0" />
            
            {/* Floating badge */}
            <div className="absolute bottom-8 -right-4 md:-right-12 glass-panel p-6 rounded-lg z-20 shadow-2xl">
              <p className="font-display text-4xl font-bold text-primary mb-1">150+</p>
              <p className="text-sm font-semibold text-white/80 uppercase tracking-wide">5-Star Reviews</p>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-primary font-bold tracking-widest uppercase mb-2 text-sm flex items-center gap-2">
              <span className="w-8 h-0.5 bg-primary inline-block"></span>
              About Titan's
            </h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
              MORE THAN A GYM. <br />IT'S A <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400">LIFESTYLE.</span>
            </h3>
            
            <div className="space-y-4 text-muted-foreground mb-10">
              <p>
                Located in the heart of Chandra Layout & Nagarbhavi, Titan Fitness is Bangalore's premier destination for strength, transformation, and personal excellence.
              </p>
              <p>
                We believe that true strength is built from the inside out. Whether you're looking to lose weight, build muscle, or completely transform your lifestyle, our state-of-the-art facilities and elite certified coaches provide the perfect environment for your success.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20">
                    <stat.icon className="text-primary w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-2xl font-display font-bold text-white">{stat.value}</h4>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
