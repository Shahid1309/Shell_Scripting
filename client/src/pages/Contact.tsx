import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionTitle from "@/components/SectionTitle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useForm } from "react-hook-form";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const { register, handleSubmit, reset } = useForm();
  const { toast } = useToast();

  const onSubmit = (data: any) => {
    console.log(data);
    toast({
      title: "Message Sent",
      description: "We'll get back to you as soon as possible.",
    });
    reset();
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle 
            subtitle="Get In Touch" 
            title="Start Your Transformation" 
            description="Have questions? Visit us, call us, or send us a message."
          />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
                  <CardContent className="p-6 flex flex-col items-center text-center">
                    <div className="p-3 bg-primary/10 rounded-full text-primary mb-4">
                      <MapPin className="h-6 w-6" />
                    </div>
                    <h3 className="text-white font-semibold mb-2">Visit Us</h3>
                    <p className="text-gray-400 text-sm">123 Fitness Blvd<br/>Los Angeles, CA 90012</p>
                  </CardContent>
                </Card>

                <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
                  <CardContent className="p-6 flex flex-col items-center text-center">
                    <div className="p-3 bg-primary/10 rounded-full text-primary mb-4">
                      <Phone className="h-6 w-6" />
                    </div>
                    <h3 className="text-white font-semibold mb-2">Call Us</h3>
                    <p className="text-gray-400 text-sm">+1 (555) 123-4567<br/>Mon-Fri, 9am-6pm</p>
                  </CardContent>
                </Card>

                <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
                  <CardContent className="p-6 flex flex-col items-center text-center">
                    <div className="p-3 bg-primary/10 rounded-full text-primary mb-4">
                      <Mail className="h-6 w-6" />
                    </div>
                    <h3 className="text-white font-semibold mb-2">Email Us</h3>
                    <p className="text-gray-400 text-sm">info@elitephysique.com<br/>support@elitephysique.com</p>
                  </CardContent>
                </Card>

                <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
                  <CardContent className="p-6 flex flex-col items-center text-center">
                    <div className="p-3 bg-primary/10 rounded-full text-primary mb-4">
                      <Clock className="h-6 w-6" />
                    </div>
                    <h3 className="text-white font-semibold mb-2">Opening Hours</h3>
                    <p className="text-gray-400 text-sm">Mon-Fri: 5am - 11pm<br/>Sat-Sun: 7am - 9pm</p>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white/5 border border-white/10 rounded-xl p-8 backdrop-blur-md">
              <h3 className="text-2xl font-display font-bold text-white mb-6">Send a Message</h3>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300">First Name</label>
                    <Input 
                      {...register("firstName")} 
                      className="bg-black/20 border-white/10 focus:border-primary text-white placeholder:text-gray-600"
                      placeholder="John" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300">Last Name</label>
                    <Input 
                      {...register("lastName")} 
                      className="bg-black/20 border-white/10 focus:border-primary text-white placeholder:text-gray-600"
                      placeholder="Doe" 
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Email</label>
                  <Input 
                    {...register("email")} 
                    type="email"
                    className="bg-black/20 border-white/10 focus:border-primary text-white placeholder:text-gray-600"
                    placeholder="john@example.com" 
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Message</label>
                  <Textarea 
                    {...register("message")} 
                    className="bg-black/20 border-white/10 focus:border-primary text-white placeholder:text-gray-600 min-h-[150px]"
                    placeholder="Tell us about your fitness goals..." 
                  />
                </div>

                <Button type="submit" className="w-full bg-gradient-primary hover:opacity-90 text-white">
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
