import { Card } from "@/components/ui/card";
import { MapPin, Cloud, User, Sparkles } from "lucide-react";

const steps = [
  {
    icon: MapPin,
    step: "01",
    title: "Share Your Location",
    description: "Allow location access so we can find restaurants near you. We detect nearby food centers within seconds.",
  },
  {
    icon: Cloud,
    step: "02",
    title: "We Check the Weather",
    description: "Our system analyzes current weather conditions to suggest appropriate meal options - warm or cool.",
  },
  {
    icon: User,
    step: "03",
    title: "Set Your Preferences",
    description: "Tell us about your dietary needs, allergies, budget range, and cuisine preferences.",
  },
  {
    icon: Sparkles,
    step: "04",
    title: "Get Smart Suggestions",
    description: "AI analyzes all factors and recommends the perfect meals from nearby restaurants with prices and directions.",
  },
];

export const HowItWorks = () => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            How It Works
          </h2>
          <p className="text-lg text-muted-foreground">
            Four simple steps to discover your perfect meal, powered by AI and real-time data.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <Card 
              key={index}
              className="p-6 bg-gradient-card border-border relative overflow-hidden group hover:shadow-hover transition-all"
            >
              {/* Step Number Background */}
              <div className="absolute -top-4 -right-4 text-8xl font-bold text-muted/10 group-hover:text-primary/10 transition-colors">
                {step.step}
              </div>
              
              <div className="relative">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-gradient-hero transition-all">
                  <step.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm">{step.description}</p>
              </div>

              {/* Connector Line (except for last item) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gradient-to-r from-primary/50 to-transparent" />
              )}
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
