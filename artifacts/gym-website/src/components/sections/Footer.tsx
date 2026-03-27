import { Dumbbell, Instagram, Facebook, Twitter, MapPin } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary pt-16 pb-8 border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Col */}
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-6">
               <img 
                src={`${import.meta.env.BASE_URL}images/titan-logo-real.png`} 
                alt="Titan Fitness Logo" 
                className="w-8 h-8 object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.parentElement?.querySelector('.fallback-icon')?.classList.remove('hidden');
                }}
              />
              <Dumbbell className="fallback-icon hidden w-8 h-8 text-primary" />
              <span className="font-display font-bold text-2xl tracking-wider text-white">
                TITAN<span className="text-primary">FITNESS</span>
              </span>
            </a>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Forge your legacy with Bangalore's premier fitness destination. Expert coaching, top-tier equipment, and a community driven by results.
            </p>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/titans_fitness_zone/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-background border border-white/10 flex items-center justify-center text-white hover:bg-primary hover:border-primary transition-all duration-300">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background border border-white/10 flex items-center justify-center text-white hover:bg-primary hover:border-primary transition-all duration-300">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background border border-white/10 flex items-center justify-center text-white hover:bg-primary hover:border-primary transition-all duration-300">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-white uppercase tracking-wider mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'About Us', 'Our Services', 'Trainers', 'Pricing', 'Contact'].map((item) => (
                <li key={item}>
                  <a href={`#${item.split(' ')[0].toLowerCase()}`} className="text-muted-foreground text-sm hover:text-primary transition-colors flex items-center gap-2 before:content-[''] before:w-1.5 before:h-1.5 before:rounded-full before:bg-primary/50 hover:before:bg-primary">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-bold text-white uppercase tracking-wider mb-6">Programs</h4>
            <ul className="space-y-3">
              {['Personal Training', 'Strength Conditioning', 'Weight Loss', 'Bodybuilding', 'Online Coaching'].map((item) => (
                <li key={item}>
                  <a href="#services" className="text-muted-foreground text-sm hover:text-primary transition-colors flex items-center gap-2 before:content-[''] before:w-1.5 before:h-1.5 before:rounded-full before:bg-primary/50 hover:before:bg-primary">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h4 className="font-display font-bold text-white uppercase tracking-wider mb-6">Our Branches</h4>
            <div className="space-y-4">
              <div className="flex gap-3">
                <MapPin size={18} className="text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="text-white text-sm font-semibold mb-1">Chandra Layout</p>
                  <p className="text-muted-foreground text-xs leading-relaxed">Main Branch, Papreddy Palya, Bengaluru</p>
                </div>
              </div>
              <div className="flex gap-3 opacity-80">
                <MapPin size={18} className="text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="text-white text-sm font-semibold mb-1">Nagarbhavi</p>
                  <p className="text-muted-foreground text-xs leading-relaxed">Second Branch, Bengaluru</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-xs">
            &copy; {currentYear} Titan's Fitness Zone. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-muted-foreground">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
