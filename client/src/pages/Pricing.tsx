import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionTitle from "@/components/SectionTitle";
import PricingCard from "@/components/PricingCard";
import { useState } from "react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);

  const plans = [
    {
      name: "Basic",
      price: isAnnual ? "$39" : "$49",
      description: "Essential access for the casual fitness enthusiast.",
      features: [
        "Access to gym floor",
        "Locker room access",
        "1 Free PT session",
        "Free WiFi",
      ],
    },
    {
      name: "Pro",
      price: isAnnual ? "$79" : "$99",
      description: "Unlimited access and premium perks for serious results.",
      popular: true,
      features: [
        "All Basic features",
        "Unlimited group classes",
        "Sauna & Steam room",
        "Nutrition consultation",
        "Guest passes (2/month)",
      ],
    },
    {
      name: "Elite",
      price: isAnnual ? "$129" : "$149",
      description: "The ultimate VIP experience with zero compromises.",
      features: [
        "All Pro features",
        "Weekly PT session",
        "Private locker",
        "Laundry service",
        "Priority class booking",
        "Massage therapy (1/month)",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle 
            subtitle="Membership" 
            title="Invest In Yourself" 
            description="Simple, transparent pricing. No hidden fees. Cancel anytime."
          />

          <div className="flex items-center justify-center gap-4 mb-12">
            <Label htmlFor="billing-mode" className={`text-sm font-medium ${!isAnnual ? "text-white" : "text-gray-400"}`}>Monthly</Label>
            <Switch id="billing-mode" checked={isAnnual} onCheckedChange={setIsAnnual} />
            <Label htmlFor="billing-mode" className={`text-sm font-medium ${isAnnual ? "text-white" : "text-gray-400"}`}>
              Yearly <span className="text-primary text-xs ml-1">(Save 20%)</span>
            </Label>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan, index) => (
              <PricingCard key={index} tier={plan} index={index} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
