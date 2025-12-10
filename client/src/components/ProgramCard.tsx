import { motion } from "framer-motion";
import { ArrowRight, Clock, Users, Zap } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface ProgramCardProps {
  title: string;
  description: string;
  image: string;
  duration: string;
  intensity: string;
  index: number;
}

export default function ProgramCard({ title, description, image, duration, intensity, index }: ProgramCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card className="glass-card overflow-hidden border-0 h-full flex flex-col group relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/90 z-10" />
        
        <div className="h-64 overflow-hidden relative">
          <img 
            src={image} 
            alt={title} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute top-4 right-4 z-20 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
            <span className="text-xs font-medium text-white uppercase tracking-wider">{intensity}</span>
          </div>
        </div>

        <CardContent className="relative z-20 -mt-12 p-6 flex-grow">
          <h3 className="text-2xl font-display font-bold text-white mb-2">{title}</h3>
          <p className="text-gray-300 mb-6 line-clamp-2">{description}</p>
          
          <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4 text-primary" />
              <span>{duration}</span>
            </div>
            <div className="flex items-center gap-1">
              <Zap className="h-4 w-4 text-primary" />
              <span>Level: {intensity}</span>
            </div>
          </div>
        </CardContent>

        <CardFooter className="relative z-20 p-6 pt-0 mt-auto">
          <Button className="w-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm border border-white/10 group-hover:bg-primary group-hover:border-primary transition-all duration-300">
            View Program <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
