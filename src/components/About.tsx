import { motion } from 'framer-motion';
import { Fish, Star, Truck, Leaf } from 'lucide-react';

const features = [
  { icon: Fish, label: 'Caught Daily', description: 'Fresh from the sea every morning' },
  { icon: Star, label: 'Premium Quality', description: 'Hand-picked by experts' },
  { icon: Truck, label: 'Fast Delivery', description: 'At your doorstep in 2 hours' },
  { icon: Leaf, label: '100% Natural', description: 'No preservatives, no frozen' },
];

const About = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            🌊 Fresh From The Ocean
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We bring the freshest raw seafood directly from local fishermen to your table. 
            No middlemen. No delays. Just pure ocean goodness.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-card rounded-2xl p-6 text-center shadow-soft hover:shadow-medium transition-all duration-300 h-full border border-border/50 hover:border-primary/30">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-ocean-50 text-primary mb-4 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  {feature.label}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
