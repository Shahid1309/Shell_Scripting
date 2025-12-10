import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionTitle from "@/components/SectionTitle";
import TrainerCard from "@/components/TrainerCard";
import trainer1Img from "@assets/generated_images/male_personal_trainer_headshot.png";
import trainer2Img from "@assets/generated_images/female_personal_trainer_headshot.png";

export default function Trainers() {
  const trainers = [
    {
      name: "Marcus Sterling",
      role: "Head Coach",
      image: trainer1Img,
      bio: "Former Olympian with 15 years of experience in strength and conditioning. Specializes in hypertrophy and contest prep.",
    },
    {
      name: "Elena Rodriguez",
      role: "Yoga & Mobility",
      image: trainer2Img,
      bio: "Certified advanced yoga instructor specializing in functional movement and recovery. Helps athletes prevent injury.",
    },
    {
      name: "David Chen",
      role: "Performance Coach",
      image: trainer1Img, // Reusing for demo
      bio: "Expert in athletic performance and explosive power training. Works with pro athletes.",
    },
    {
      name: "Sarah Jenkins",
      role: "Nutrition Specialist",
      image: trainer2Img, // Reusing for demo
      bio: "Registered Dietitian and fitness coach helping members fuel their bodies for optimal performance.",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle 
            subtitle="Our Team" 
            title="World-Class Coaches" 
            description="Our trainers are more than just instructors; they are mentors dedicated to your success."
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {trainers.map((trainer, index) => (
              <TrainerCard key={index} {...trainer} index={index} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
