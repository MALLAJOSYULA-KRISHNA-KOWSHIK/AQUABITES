import { motion } from 'framer-motion';
import { Anchor, Award, Zap, ShieldCheck } from 'lucide-react';

const reasons = [
  {
    icon: Anchor,
    title: 'Daily Catch',
    description: 'Sourced fresh from local fishermen every morning'
  },
  {
    icon: Award,
    title: 'Premium Quality',
    description: 'Hand-picked by experts for the best selection'
  },
  {
    icon: Zap,
    title: 'Fast Delivery',
    description: 'Delivered to your door within 2 hours'
  },
  {
    icon: ShieldCheck,
    title: '100% Fresh',
    description: 'No frozen items, guaranteed freshness'
  }
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
            Why Aqua Bites? 🐟
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="text-center p-6"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-ocean text-primary-foreground mb-4 shadow-glow">
                <reason.icon className="w-8 h-8" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                {reason.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
