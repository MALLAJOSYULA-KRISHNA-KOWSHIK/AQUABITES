import { motion } from 'framer-motion';
import { Phone, MapPin, Instagram, Heart, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-ocean-900 text-ocean-100 py-16">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          {/* Brand */}
          <div className="mb-8">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-2">
              🐟 AQUA BITES 🦐
            </h2>
            <p className="text-ocean-200 italic">From Ocean to Your Table</p>
          </div>

          <div className="w-24 h-px bg-ocean-700 mx-auto mb-8" />

          {/* Contact Info */}
          <div className="space-y-4 mb-8">
            <a 
              href="tel:+919346480362" 
              className="inline-flex items-center gap-2 text-lg hover:text-primary-foreground transition-colors group"
            >
              <Phone className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span>Call/WhatsApp: 9346480362</span>
            </a>

            <div className="flex items-center justify-center gap-2 text-ocean-200">
              <span>👤</span>
              <span>Founder: B. Tridev</span>
            </div>

            <a 
              href="https://insta.openinapp.co/gy8xn" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-lg hover:text-primary-foreground transition-colors group"
            >
              <Instagram className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span>@aquabites</span>
            </a>
          </div>

          {/* Location */}
          <div className="flex items-center justify-center gap-2 text-ocean-200 mb-8">
            <MapPin className="w-4 h-4" />
            <span>Serving Srikakulam</span>
          </div>

          {/* Admin Link */}
          <div className="flex items-center justify-center mb-8">
            <Link
              to="/admin"
              className="inline-flex items-center gap-2 text-lg text-ocean-100 hover:text-primary-foreground transition-colors group"
            >
              <Shield className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span>Admin</span>
            </Link>
          </div>

          <div className="w-24 h-px bg-ocean-700 mx-auto mb-8" />

          {/* Copyright */}
          <div className="text-sm text-ocean-300">
            <p className="mb-2">
              © {currentYear} Aqua Bites. All rights reserved.
            </p>
            <p className="flex items-center justify-center gap-1">
              Made with <Heart className="w-4 h-4 text-coral-500 fill-coral-500" /> for Fresh Seafood Lovers
            </p>
            <p className="mt-2 text-ocean-400">
              Fresh Seafood | Ocean to Table | Srikakulam
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
