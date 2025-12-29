import { motion } from 'framer-motion';
import { ShoppingBag, MessageCircle, Home } from 'lucide-react';

const steps = [
  {
    icon: ShoppingBag,
    number: '1',
    title: 'Choose Your Catch',
    description: "Browse today's fresh availability and select your favorite seafood"
  },
  {
    icon: MessageCircle,
    number: '2',
    title: 'Sms via WhatsApp',
    description: 'Simply message us for stock availablity'
  },
  {
    icon: Home,
    number: '3',
    title: 'In store Pickup',
    description: 'Get your fresh seafood directly from our store'
  }
];

const HowItWorks = () => {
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
            🌊 How It Works 🌊
          </h2>
          <p className="text-lg text-muted-foreground">
            Fresh seafood at your doorstep in 3 simple steps
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-12 max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative text-center"
            >
              {/* Connector line (hidden on mobile) */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-primary/30 to-transparent" />
              )}

              {/* Step number badge */}
              <div className="relative inline-block mb-6">
                <div className="w-24 h-24 rounded-full bg-ocean-50 flex items-center justify-center mx-auto relative">
                  <step.icon className="w-10 h-10 text-primary" />
                  <span className="absolute -top-1 -right-1 w-8 h-8 rounded-full bg-gradient-cta text-accent-foreground font-bold flex items-center justify-center text-sm shadow-coral">
                    {step.number}
                  </span>
                </div>
              </div>

              <h3 className="font-display text-2xl font-semibold text-foreground mb-3">
                {step.title}
              </h3>
              <p className="text-muted-foreground max-w-xs mx-auto">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
