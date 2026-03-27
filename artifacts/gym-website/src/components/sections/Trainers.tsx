import { motion } from "framer-motion";
import { Instagram, Twitter } from "lucide-react";

const trainers = [
  {
    name: "Abhishek Manogna",
    role: "Head Coach & Founder",
    image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=1974&auto=format&fit=crop", // confident fitness trainer portrait
    specialty: "Bodybuilding & Comp Prep"
  },
  {
    name: "Vikram Reddy",
    role: "Senior Personal Trainer",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop", // intense fitness trainer male portrait
    specialty: "Strength & Conditioning"
  },
  {
    name: "Priya Sharma",
    role: "Transformation Specialist",
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=2070&auto=format&fit=crop", // female fitness trainer portrait gym
    specialty: "Weight Loss & Nutrition"
  }
];

export function Trainers() {
  return (
    <section id="trainers" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-primary font-bold tracking-widest uppercase mb-2 text-sm flex items-center gap-2">
              <span className="w-8 h-0.5 bg-primary inline-block"></span>
              The Team
            </h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-white uppercase">
              Meet Your <span className="text-primary">Architects</span>
            </h3>
          </div>
          <p className="text-muted-foreground max-w-sm text-right hidden md:block">
            Our certified experts are dedicated to pushing your limits and ensuring you reach goals you never thought possible.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {trainers.map((trainer, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="group relative overflow-hidden rounded-xl bg-secondary border border-white/5"
            >
              <div className="aspect-[3/4] overflow-hidden relative">
                <img 
                  src={trainer.image} 
                  alt={trainer.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80" />
                
                {/* Social links overlay */}
                <div className="absolute top-4 right-4 flex flex-col gap-2 translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
                  <a href="#" className="w-10 h-10 rounded-full bg-primary/90 text-white flex items-center justify-center hover:bg-white hover:text-primary transition-colors">
                    <Instagram size={18} />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-primary/90 text-white flex items-center justify-center hover:bg-white hover:text-primary transition-colors">
                    <Twitter size={18} />
                  </a>
                </div>
              </div>
              
              <div className="absolute bottom-0 left-0 w-full p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <h4 className="text-primary text-sm font-bold uppercase tracking-wider mb-1">{trainer.role}</h4>
                <h3 className="text-2xl font-display font-bold text-white uppercase tracking-wide mb-2">{trainer.name}</h3>
                <p className="text-white/70 text-sm border-t border-white/20 pt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                  Specialty: {trainer.specialty}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
