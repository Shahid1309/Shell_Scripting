import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface PricingTier {
  name: string;
  price: string;
  description: string;
  features: string[];
  popular?: boolean;
}

interface PricingCardProps {
  tier: PricingTier;
  index: number;
}

export default function PricingCard({ tier, index }: PricingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card className={`relative h-full border p-8 flex flex-col ${
        tier.popular 
          ? "bg-gradient-to-b from-background to-background border-primary shadow-[0_0_30px_-10px_rgba(59,130,246,0.3)]" 
          : "glass-card border-white/10 bg-white/5"
      }`}>
        {tier.popular && (
          <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
            <span className="bg-gradient-primary text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider shadow-lg">
              Most Popular
            </span>
          </div>
        )}

        <div className="mb-8">
          <h3 className="text-xl font-semibold text-white mb-2">{tier.name}</h3>
          <p className="text-muted-foreground text-sm mb-6 h-10">{tier.description}</p>
          <div className="flex items-baseline">
            <span className="text-4xl font-display font-bold text-white">{tier.price}</span>
            <span className="text-muted-foreground ml-2">/month</span>
          </div>
        </div>

        <ul className="space-y-4 mb-8 flex-grow">
          {tier.features.map((feature, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-gray-300">
              <div className={`mt-1 rounded-full p-0.5 ${tier.popular ? "bg-primary text-white" : "bg-white/10 text-gray-400"}`}>
                <Check className="h-3 w-3" />
              </div>
              {feature}
            </li>
          ))}
        </ul>

        <Button 
          className={`w-full py-6 text-lg ${
            tier.popular 
              ? "bg-gradient-primary hover:opacity-90 text-white shadow-lg" 
              : "bg-white/10 hover:bg-white/20 text-white border border-white/10"
          }`}
        >
          Choose Plan
        </Button>
      </Card>
    </motion.div>
  );
}
