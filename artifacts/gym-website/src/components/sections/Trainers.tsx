import { motion } from "framer-motion";
import { Instagram, Trophy } from "lucide-react";

const abhishekAchievements = [
  "Mr. Bangalore (Junior)",
  "Mr. Karnataka (Senior)",
  "Mr. Karnataka (Junior)",
  "East India's Strongest Man (Under 70Kg) - Title",
  "Asia Pacific Competitor",
];

const otherTrainers = [
  {
    name: "Vikram Reddy",
    role: "Senior Personal Trainer",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop",
    specialty: "Strength & Conditioning",
  },
  {
    name: "Priya Sharma",
    role: "Transformation Specialist",
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=2070&auto=format&fit=crop",
    specialty: "Weight Loss & Nutrition",
  },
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

        {/* Abhishek — Featured Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="group relative rounded-2xl overflow-hidden border border-primary/30 bg-secondary mb-8 shadow-2xl shadow-primary/10"
        >
          <div className="grid md:grid-cols-2 items-stretch">
            {/* Photo */}
            <div className="relative h-80 md:h-auto overflow-hidden">
              <img
                src={`${import.meta.env.BASE_URL}images/abhishek-manogna.jpg`}
                alt="Abhishek Manogna"
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-secondary hidden md:block" />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/20 to-transparent md:hidden" />
            </div>

            {/* Content */}
            <div className="relative z-10 p-8 md:p-12 flex flex-col justify-center">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary border border-primary/40 rounded-full px-3 py-1 mb-4 w-fit">
                Head Coach &amp; Founder
              </span>
              <h3 className="text-4xl md:text-5xl font-display font-bold text-white uppercase tracking-wide mb-2">
                Abhishek<br /><span className="text-primary">Manogna</span>
              </h3>
              <p className="text-muted-foreground mb-6 text-sm">Bodybuilding &amp; Competition Prep Specialist</p>

              {/* Achievements */}
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                  <Trophy className="text-primary w-5 h-5" />
                  <span className="text-white font-bold uppercase tracking-widest text-sm">Achievements</span>
                </div>
                <ul className="space-y-2">
                  {abhishekAchievements.map((achievement, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-1.5 w-2 h-2 rounded-full bg-primary shrink-0" />
                      <span className="text-white/80 text-sm">{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="https://www.instagram.com/titans_fitness_zone/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-primary hover:text-white transition-colors"
              >
                <Instagram size={18} />
                Follow on Instagram
              </a>
            </div>
          </div>
        </motion.div>

        {/* Other Trainers */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {otherTrainers.map((trainer, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="group relative overflow-hidden rounded-xl bg-secondary border border-white/5"
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80" />
              </div>

              <div className="absolute bottom-0 left-0 w-full p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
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
