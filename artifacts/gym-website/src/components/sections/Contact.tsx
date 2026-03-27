import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const form = e.target as HTMLFormElement;
    const name = (form.elements.namedItem("name") as HTMLInputElement).value;
    const phone = (form.elements.namedItem("phone") as HTMLInputElement).value;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const interest = (form.elements.namedItem("interest") as HTMLSelectElement).value;
    const message = (form.elements.namedItem("message") as HTMLTextAreaElement).value;

    const interestLabels: Record<string, string> = {
      general: "General Membership",
      personal: "Personal Training",
      weightloss: "Weight Loss Program",
      online: "Online Coaching",
    };

    const waMessage = [
      `Hi Titan's Fitness! I'd like to enquire about joining.`,
      ``,
      `*Name:* ${name}`,
      `*Phone:* ${phone || "—"}`,
      `*Email:* ${email}`,
      `*Interested in:* ${interestLabels[interest] ?? interest}`,
      message ? `*Message:* ${message}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const waUrl = `https://wa.me/916360831148?text=${encodeURIComponent(waMessage)}`;
    window.open(waUrl, "_blank");

    form.reset();
    setIsSubmitting(false);
    toast({
      title: "Opening WhatsApp",
      description: "Your enquiry is ready to send via WhatsApp.",
    });
  };

  return (
    <section id="contact" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative large logo watermark */}
      <div className="absolute -right-64 top-0 opacity-[0.02] pointer-events-none select-none grayscale">
         <span className="font-display text-[400px] leading-none">TITAN</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-primary font-bold tracking-widest uppercase mb-2 text-sm flex items-center gap-2">
              <span className="w-8 h-0.5 bg-primary inline-block"></span>
              Get In Touch
            </h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-white uppercase mb-8">
              Ready to <span className="text-primary">Transform?</span>
            </h3>
            <p className="text-muted-foreground mb-12 max-w-md">
              Drop us a message to schedule a free trial, book a personal training consultation, or inquire about our memberships.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-full bg-secondary border border-white/10 flex items-center justify-center shrink-0 group-hover:border-primary group-hover:text-primary transition-colors text-white">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="text-white font-display uppercase tracking-wider font-bold mb-1">Locations</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    6/9, 3rd floor, Therige bhavan,<br/>
                    11th Block, Papreddy Palya,<br/>
                    Nagarbhavi & Chandra Layout,<br/>
                    Bengaluru, Karnataka 560072
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-full bg-secondary border border-white/10 flex items-center justify-center shrink-0 group-hover:border-primary group-hover:text-primary transition-colors text-white">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="text-white font-display uppercase tracking-wider font-bold mb-1">Phone</h4>
                  <p className="text-muted-foreground text-sm">+91 9980291969</p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-full bg-secondary border border-white/10 flex items-center justify-center shrink-0 group-hover:border-primary group-hover:text-primary transition-colors text-white">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="text-white font-display uppercase tracking-wider font-bold mb-1">Email</h4>
                  <p className="text-muted-foreground text-sm">titanfitnesszone@yahoo.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-full bg-secondary border border-white/10 flex items-center justify-center shrink-0 group-hover:border-primary group-hover:text-primary transition-colors text-white">
                  <Clock size={20} />
                </div>
                <div>
                  <h4 className="text-white font-display uppercase tracking-wider font-bold mb-1">Hours</h4>
                  <p className="text-muted-foreground text-sm">Mon-Fri: 5:00 AM - 10:00 PM</p>
                  <p className="text-muted-foreground text-sm">Sat-Sun: 7:00 AM - 9:00 PM</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-card border border-white/5 p-8 md:p-10 rounded-2xl shadow-xl relative overflow-hidden"
          >
            {/* Subtle glow inside form */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[100px] rounded-full" />
            
            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-white/70">Full Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    required
                    className="w-full bg-background border border-white/10 rounded-md px-4 py-3 text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-xs font-bold uppercase tracking-wider text-white/70">Phone Number</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    required
                    className="w-full bg-background border border-white/10 rounded-md px-4 py-3 text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    placeholder="+91"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-white/70">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  required
                  className="w-full bg-background border border-white/10 rounded-md px-4 py-3 text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                  placeholder="john@example.com"
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="interest" className="text-xs font-bold uppercase tracking-wider text-white/70">I'm interested in</label>
                <select 
                  id="interest" 
                  className="w-full bg-background border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all appearance-none"
                >
                  <option value="general">General Membership</option>
                  <option value="personal">Personal Training</option>
                  <option value="weightloss">Weight Loss Program</option>
                  <option value="online">Online Coaching</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-white/70">Message</label>
                <textarea 
                  id="message" 
                  rows={4}
                  className="w-full bg-background border border-white/10 rounded-md px-4 py-3 text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
                  placeholder="Tell us about your fitness goals..."
                ></textarea>
              </div>
              
              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-primary text-white font-display font-bold tracking-widest uppercase rounded-sm hover:bg-white hover:text-black transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed box-glow-hover flex justify-center items-center h-[56px]"
              >
                {isSubmitting ? (
                  <span className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                ) : (
                  "Send via WhatsApp"
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
