import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import SectionTitle from "@/components/SectionTitle";
import ProgramCard from "@/components/ProgramCard";
import TrainerCard from "@/components/TrainerCard";
import PricingCard from "@/components/PricingCard";
import Testimonials from "@/components/Testimonials";
import { Users, Trophy, Timer, Activity } from "lucide-react";
import { motion } from "framer-motion";

import strengthImg from "@assets/generated_images/strength_training_program_image.png";
import cardioImg from "@assets/generated_images/cardio_workout_program_image.png";
import yogaImg from "@assets/generated_images/yoga_and_flexibility_program_image.png";
import trainer1Img from "@assets/generated_images/male_personal_trainer_headshot.png";
import trainer2Img from "@assets/generated_images/female_personal_trainer_headshot.png";

export default function Home() {
  const stats = [
    { label: "Active Members", value: "2,000+", icon: Users },
    { label: "Expert Trainers", value: "15+", icon: Trophy },
    { label: "Weekly Classes", value: "50+", icon: Timer },
    { label: "Success Stories", value: "500+", icon: Activity },
  ];

  const featuredPrograms = [
    {
      title: "Hypertrophy Elite",
      description: "Advanced muscle building program designed for maximum growth and definition.",
      image: strengthImg,
      duration: "12 Weeks",
      intensity: "High",
    },
    {
      title: "Cardio Shred",
      description: "High-intensity interval training to boost endurance and burn fat rapidly.",
      image: cardioImg,
      duration: "8 Weeks",
      intensity: "Medium",
    },
    {
      title: "Zen Mobility",
      description: "Improve flexibility, balance, and mental focus with our premium yoga sessions.",
      image: yogaImg,
      duration: "Ongoing",
      intensity: "Low",
    },
  ];

  const featuredTrainers = [
    {
      name: "Marcus Sterling",
      role: "Head Coach",
      image: trainer1Img,
      bio: "Former Olympian with 15 years of experience in strength and conditioning.",
    },
    {
      name: "Elena Rodriguez",
      role: "Yoga & Mobility",
      image: trainer2Img,
      bio: "Certified advanced yoga instructor specializing in functional movement and recovery.",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      
      <main>
        <HeroSection />

        {/* Stats Section */}
        <section className="py-20 border-b border-white/5 bg-white/5 backdrop-blur-sm relative z-20 -mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="flex justify-center mb-4">
                    <div className="p-3 bg-primary/10 rounded-full text-primary">
                      <stat.icon className="h-6 w-6" />
                    </div>
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold font-display text-white mb-1">{stat.value}</h3>
                  <p className="text-muted-foreground text-sm uppercase tracking-wider">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Programs */}
        <section className="py-24 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionTitle 
              subtitle="Our Programs" 
              title="Train Like A Pro" 
              description="Choose from our scientifically designed programs tailored to your specific goals."
            />
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredPrograms.map((program, index) => (
                <ProgramCard key={index} {...program} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 bg-white/5 border-y border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <SectionTitle 
              subtitle="Testimonials" 
              title="Success Stories" 
              description="Hear from our community of dedicated members who have transformed their lives."
            />
            <Testimonials />
          </div>
        </section>

        {/* Trainers Preview */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionTitle 
              subtitle="Expert Guidance" 
              title="Meet The Team" 
              description="Train with the best in the industry. Our certified coaches are here to guide you."
            />
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
               {featuredTrainers.map((trainer, index) => (
                 <TrainerCard key={index} {...trainer} index={index} />
               ))}
               {/* Placeholder for layout balance if needed, or just center the 2 */}
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
