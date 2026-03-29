import { motion } from "framer-motion";
import { Dumbbell, Flame, Users, MonitorPlay, Activity, Trophy } from "lucide-react";

const services = [
  {
    icon: Activity,
    title: "Personal Training",
    description: "One-on-one personalized fitness training tailored to your specific goals and body type.",
  },
  {
    icon: Dumbbell,
    title: "Strength Training",
    description: "Professional strength and conditioning programs using top-tier free weights and machines.",
  },
  {
    icon: Flame,
    title: "Weight Loss",
    description: "Specialized weight loss and body transformation programs that yield lasting results.",
  },
  {
    icon: Trophy,
    title: "Bodybuilding",
    description: "Structured bodybuilding and hypertrophy programs for serious aesthetic goals.",
  },
  {
    icon: MonitorPlay,
    title: "Online Coaching",
    description: "Remote fitness training and nutrition planning, specially tailored for NRIs.",
  },
  {
    icon: Users,
    title: "Group Fitness",
    description: "High-energy group classes that build community while burning calories.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export function Services() {
  return (
    <section id="services" className="py-24 bg-secondary relative">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white via-background to-background pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-bold tracking-widest uppercase mb-2 text-sm flex items-center justify-center gap-2">
            <span className="w-8 h-0.5 bg-primary inline-block"></span>
            Our Expertise
            <span className="w-8 h-0.5 bg-primary inline-block"></span>
          </h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-white uppercase">
            Services That Drive <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400">Results</span>
          </h3>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              className="bg-card border border-white/5 p-8 rounded-xl hover:border-primary/50 transition-all duration-300 group hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/10 relative overflow-hidden"
            >
              {/* Hover gradient background */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="w-14 h-14 bg-secondary border border-white/10 rounded-lg flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform duration-300 group-hover:bg-primary group-hover:text-white relative z-10">
                <service.icon size={28} />
              </div>
              <h4 className="text-xl font-display font-bold text-white mb-3 uppercase tracking-wide relative z-10">{service.title}</h4>
              <p className="text-muted-foreground leading-relaxed relative z-10">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
