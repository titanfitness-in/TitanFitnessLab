import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    text: "Titan's Fitness has completely transformed my approach to fitness. The trainers are incredible, and the community keeps me motivated. I've seen amazing results and have never felt better!",
    name: "Sanjana Srinath",
    duration: null,
  },
  {
    text: "As someone who was intimidated by gyms, Titan's Fitness provided the perfect environment to build my confidence. The staff is supportive, and the facilities are top-notch. Highly recommend!",
    name: "Vinay Narayan",
    duration: "Member for 1 year",
  },
  {
    text: "The variety of classes at Titan's Fitness keeps my routine fresh and challenging. I've seen significant improvements in my strength and endurance. The trainers really know their stuff!",
    name: "Anjali Patel",
    duration: null,
  },
];

export function Pricing() {
  return (
    <section id="reviews" className="py-24 bg-secondary relative border-y border-white/5">
      <div className="absolute inset-0 bg-background/50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-bold tracking-widest uppercase mb-2 text-sm flex items-center justify-center gap-2">
            <span className="w-8 h-0.5 bg-primary inline-block"></span>
            Testimonials
            <span className="w-8 h-0.5 bg-primary inline-block"></span>
          </h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-white uppercase mb-4">
            What Our <span className="text-primary">Members Say</span>
          </h3>
          <p className="text-muted-foreground">
            Real stories from real members who have transformed their lives at Titan's Fitness.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative bg-background rounded-2xl p-8 border border-white/10 hover:border-primary/40 transition-all duration-300 flex flex-col"
            >
              <Quote className="text-primary/30 w-10 h-10 mb-4 shrink-0" />

              <p className="text-white/80 text-base leading-relaxed flex-grow">
                "{review.text}"
              </p>

              <div className="mt-6 pt-6 border-t border-white/10">
                <div className="flex items-center gap-1 mb-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="font-display font-bold text-white uppercase tracking-wide">
                  {review.name}
                </p>
                {review.duration && (
                  <p className="text-muted-foreground text-sm mt-0.5">{review.duration}</p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
