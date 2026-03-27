import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Basic",
    price: "999",
    period: "month",
    description: "Perfect for beginners starting their fitness journey.",
    features: [
      { name: "Access to gym floor", included: true },
      { name: "Cardio equipment", included: true },
      { name: "Locker room access", included: true },
      { name: "Group classes", included: false },
      { name: "Personal training session", included: false },
      { name: "Diet plan", included: false },
    ],
    popular: false,
  },
  {
    name: "Premium",
    price: "1,999",
    period: "month",
    description: "The ideal plan for dedicated fitness enthusiasts.",
    features: [
      { name: "Access to gym floor", included: true },
      { name: "Cardio equipment", included: true },
      { name: "Locker room access", included: true },
      { name: "Unlimited group classes", included: true },
      { name: "1 Personal training session/mo", included: true },
      { name: "Diet plan", included: false },
    ],
    popular: true,
  },
  {
    name: "Elite",
    price: "3,499",
    period: "month",
    description: "Ultimate access with comprehensive coaching.",
    features: [
      { name: "Access to gym floor", included: true },
      { name: "Cardio equipment", included: true },
      { name: "Locker room access", included: true },
      { name: "Unlimited group classes", included: true },
      { name: "4 Personal training sessions/mo", included: true },
      { name: "Customized diet & nutrition plan", included: true },
    ],
    popular: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-secondary relative border-y border-white/5">
      <div className="absolute inset-0 bg-background/50 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-bold tracking-widest uppercase mb-2 text-sm flex items-center justify-center gap-2">
            <span className="w-8 h-0.5 bg-primary inline-block"></span>
            Memberships
            <span className="w-8 h-0.5 bg-primary inline-block"></span>
          </h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-white uppercase mb-4">
            Invest in <span className="text-primary">Yourself</span>
          </h3>
          <p className="text-muted-foreground">
            Choose the perfect plan that aligns with your fitness goals. No hidden fees, just raw results.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className={cn(
                "relative rounded-2xl p-8 border transition-all duration-300",
                plan.popular 
                  ? "bg-card border-primary shadow-2xl shadow-primary/20 md:-translate-y-4" 
                  : "bg-background border-white/10 hover:border-white/20"
              )}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <span className="bg-primary text-white text-xs font-bold uppercase tracking-wider py-1 px-4 rounded-full shadow-lg">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="text-center mb-8 border-b border-white/10 pb-8">
                <h4 className="text-2xl font-display font-bold text-white uppercase mb-2">{plan.name}</h4>
                <p className="text-muted-foreground text-sm mb-6 h-10">{plan.description}</p>
                <div className="flex items-end justify-center gap-1">
                  <span className="text-3xl font-bold text-white">₹</span>
                  <span className="text-6xl font-display font-bold text-primary leading-none">{plan.price}</span>
                  <span className="text-muted-foreground font-semibold pb-2">/{plan.period}</span>
                </div>
              </div>
              
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    {feature.included ? (
                      <Check className="text-primary w-5 h-5 shrink-0 mt-0.5" />
                    ) : (
                      <X className="text-muted-foreground/50 w-5 h-5 shrink-0 mt-0.5" />
                    )}
                    <span className={cn("text-sm", feature.included ? "text-white/90" : "text-muted-foreground/50 line-through")}>
                      {feature.name}
                    </span>
                  </li>
                ))}
              </ul>
              
              <button 
                className={cn(
                  "w-full py-4 rounded-sm font-display font-bold tracking-widest uppercase transition-all duration-300",
                  plan.popular
                    ? "bg-primary text-white hover:bg-white hover:text-black box-glow-hover"
                    : "bg-white/5 text-white hover:bg-primary border border-white/10 hover:border-primary"
                )}
                onClick={() => {
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Choose Plan
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
