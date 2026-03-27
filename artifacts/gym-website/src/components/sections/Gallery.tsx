import { motion } from "framer-motion";

const images = [
  // heavy deadlift dark gym environment
  "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop",
  // battle ropes intense training
  "https://images.unsplash.com/photo-1599058917212-d750089bc07e?q=80&w=2069&auto=format&fit=crop",
  // row of dumbbells
  "https://images.unsplash.com/photo-1583454155184-870a1f63aebc?q=80&w=1974&auto=format&fit=crop",
  // boxing or MMA bag training
  "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?q=80&w=1974&auto=format&fit=crop",
];

export function Gallery() {
  return (
    <section className="py-2 bg-background border-t border-white/5">
      <div className="w-full">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-1">
          {images.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="aspect-square relative overflow-hidden group cursor-crosshair bg-secondary"
            >
              <img 
                src={src} 
                alt={`Gym facility ${index + 1}`} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 mix-blend-overlay transition-colors duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
