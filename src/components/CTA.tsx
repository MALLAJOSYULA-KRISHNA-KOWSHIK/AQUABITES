import { motion } from 'framer-motion';
import { MessageCircle, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { generalInquiry } from '@/utils/whatsapp';

const CTA = () => {
  const handleCall = () => {
    window.location.href = 'tel:+919346480362';
  };

  return (
    <section className="py-20 bg-gradient-hero relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-1/4 w-64 h-64 bg-teal-400/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-ocean-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
            🌊 Ready for Fresh Seafood? 🌊
          </h2>
          <p className="text-xl md:text-2xl text-ocean-100 mb-10">
            Visit store now....!😲
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              onClick={generalInquiry}
              className="bg-gradient-cta hover:opacity-90 text-accent-foreground h-14 px-8 text-lg font-semibold shadow-coral animate-pulse-glow"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              WhatsApp Us
            </Button>
            <Button 
              size="lg"
              variant="outline"
              onClick={handleCall}
              className="border-2 border-primary-foreground/30 text-primary-foreground bg-primary-foreground/10 hover:bg-primary-foreground/20 h-14 px-8 text-lg font-semibold backdrop-blur-sm"
            >
              <Phone className="w-5 h-5 mr-2" />
              Call Now
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
