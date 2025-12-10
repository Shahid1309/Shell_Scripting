import { motion } from "framer-motion";
import { Instagram, Twitter, Linkedin } from "lucide-react";

interface TrainerCardProps {
  name: string;
  role: string;
  image: string;
  bio: string;
  index: number;
}

export default function TrainerCard({ name, role, image, bio, index }: TrainerCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative"
    >
      <div className="relative overflow-hidden rounded-xl aspect-[3/4] mb-4">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
        
        {/* Social Icons - Slide up on hover */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-4 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <a href="#" className="p-2 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-primary hover:text-white transition-colors">
            <Instagram className="h-5 w-5" />
          </a>
          <a href="#" className="p-2 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-primary hover:text-white transition-colors">
            <Twitter className="h-5 w-5" />
          </a>
          <a href="#" className="p-2 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-primary hover:text-white transition-colors">
            <Linkedin className="h-5 w-5" />
          </a>
        </div>
      </div>
      
      <div className="text-center">
        <h3 className="text-xl font-display font-bold text-white mb-1">{name}</h3>
        <p className="text-primary text-sm font-medium tracking-wide uppercase mb-3">{role}</p>
        <p className="text-muted-foreground text-sm line-clamp-2 px-4">{bio}</p>
      </div>
    </motion.div>
  );
}
