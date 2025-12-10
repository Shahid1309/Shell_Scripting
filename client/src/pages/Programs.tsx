import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionTitle from "@/components/SectionTitle";
import ProgramCard from "@/components/ProgramCard";
import strengthImg from "@assets/generated_images/strength_training_program_image.png";
import cardioImg from "@assets/generated_images/cardio_workout_program_image.png";
import yogaImg from "@assets/generated_images/yoga_and_flexibility_program_image.png";

export default function Programs() {
  const allPrograms = [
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
    {
      title: "Powerlifting Pro",
      description: "Focus on the big three lifts: Squat, Bench, and Deadlift. Build raw strength.",
      image: strengthImg, 
      duration: "16 Weeks",
      intensity: "Very High",
    },
    {
      title: "Couch to 5k",
      description: "Beginner friendly running program to get you moving and heart healthy.",
      image: cardioImg,
      duration: "6 Weeks",
      intensity: "Low",
    },
    {
      title: "Functional Fitness",
      description: "Real world strength and movement patterns for a healthy, capable body.",
      image: yogaImg,
      duration: "Ongoing",
      intensity: "Medium",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle 
            subtitle="All Programs" 
            title="Choose Your Path" 
            description="Whether you want to build muscle, lose weight, or improve flexibility, we have a program for you."
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allPrograms.map((program, index) => (
              <ProgramCard key={index} {...program} index={index} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
