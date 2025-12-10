import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionTitle from "@/components/SectionTitle";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import heroImage from "@assets/generated_images/cinematic_dark_gym_hero_background_with_blue_lighting.png";

export default function About() {
  const facilities = [
    "Olympic Lifting Platforms",
    "Cardio Cinema",
    "Sauna & Steam Rooms",
    "Functional Training Zone",
    "Recovery Lounge",
    "Juice Bar & Café",
    "Private Shower Suites",
    "Towel Service",
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle 
            subtitle="About Us" 
            title="Redefining Fitness" 
            description="We believe fitness is not just a destination, but a journey of self-discovery and empowerment."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
               <h3 className="text-3xl font-display font-bold text-white mb-6">Our Mission</h3>
               <p className="text-gray-300 text-lg leading-relaxed mb-6">
                 At ElitePhysique, we strive to create an environment where champions are made. 
                 We combine state-of-the-art technology with old-school grit to provide a training 
                 experience unlike any other.
               </p>
               <p className="text-gray-300 text-lg leading-relaxed">
                 Whether you are an elite athlete or just starting your journey, our community 
                 is here to support you every step of the way. We focus on holistic health, 
                 combining physical training with mental resilience.
               </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[400px] rounded-2xl overflow-hidden"
            >
              <img 
                src={heroImage} 
                alt="Gym Interior" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-blue-900/20 mix-blend-overlay" />
            </motion.div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px] rounded-full pointer-events-none" />
            
            <h3 className="text-3xl font-display font-bold text-white mb-10 text-center">World Class Facilities</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {facilities.map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-gray-300 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
