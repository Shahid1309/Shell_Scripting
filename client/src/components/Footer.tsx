import { Dumbbell, Instagram, Twitter, Facebook, Youtube } from "lucide-react";
import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-background border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Dumbbell className="h-8 w-8 text-primary" />
              <span className="text-2xl font-display font-bold text-white tracking-wider">
                ELITE<span className="text-primary">PHYSIQUE</span>
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Premium fitness facilities designed to help you reach your peak performance. 
              Join the elite community today.
            </p>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Programs</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/programs" className="hover:text-primary transition-colors cursor-pointer">Strength Training</Link></li>
              <li><Link href="/programs" className="hover:text-primary transition-colors cursor-pointer">Cardio & HIIT</Link></li>
              <li><Link href="/programs" className="hover:text-primary transition-colors cursor-pointer">Yoga & Mobility</Link></li>
              <li><Link href="/programs" className="hover:text-primary transition-colors cursor-pointer">Personal Training</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/about" className="hover:text-primary transition-colors cursor-pointer">About Us</Link></li>
              <li><Link href="/trainers" className="hover:text-primary transition-colors cursor-pointer">Our Trainers</Link></li>
              <li><Link href="/pricing" className="hover:text-primary transition-colors cursor-pointer">Membership</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors cursor-pointer">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Connect</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Instagram className="h-5 w-5" /></a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Facebook className="h-5 w-5" /></a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Youtube className="h-5 w-5" /></a>
            </div>
            <div className="mt-6">
              <p className="text-sm text-muted-foreground mb-2">Subscribe to our newsletter</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="bg-white/5 border border-white/10 rounded px-3 py-2 text-sm text-white w-full focus:outline-none focus:border-primary transition-colors"
                />
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} ElitePhysique. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
