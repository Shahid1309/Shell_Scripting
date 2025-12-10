import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Member since 2023",
    content: "The trainers here are exceptional. They pushed me beyond what I thought was possible. I've lost 20lbs and gained so much confidence.",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Athlete",
    content: "As a professional athlete, I need high-end equipment and knowledgeable staff. ElitePhysique delivers on every front. The best gym in the city.",
    rating: 5,
  },
  {
    name: "Emma Davis",
    role: "Yoga Enthusiast",
    content: "The studio atmosphere is unmatched. It's my sanctuary after a long day of work. The classes are challenging yet restorative.",
    rating: 5,
  },
  {
    name: "James Wilson",
    role: "Bodybuilder",
    content: "Serious equipment for serious lifters. The environment is motivating and the community is supportive. Highly recommend.",
    rating: 4,
  },
];

export default function Testimonials() {
  return (
    <div className="w-full max-w-6xl mx-auto px-4">
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-2 md:-ml-4">
          {testimonials.map((testimonial, index) => (
            <CarouselItem key={index} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
              <div className="p-1">
                <Card className="bg-white/5 border-white/10 backdrop-blur-sm h-full">
                  <CardContent className="flex flex-col p-6 h-full">
                    <Quote className="h-8 w-8 text-primary/40 mb-4" />
                    <p className="text-gray-300 mb-6 flex-grow italic">"{testimonial.content}"</p>
                    
                    <div className="mt-auto">
                      <div className="flex text-yellow-500 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={`h-4 w-4 ${i < testimonial.rating ? "fill-current" : "text-gray-600"}`} 
                          />
                        ))}
                      </div>
                      <h4 className="text-white font-semibold">{testimonial.name}</h4>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="flex justify-center mt-8 gap-4">
          <CarouselPrevious className="static translate-y-0 bg-white/10 border-white/20 text-white hover:bg-primary hover:text-white" />
          <CarouselNext className="static translate-y-0 bg-white/10 border-white/20 text-white hover:bg-primary hover:text-white" />
        </div>
      </Carousel>
    </div>
  );
}
