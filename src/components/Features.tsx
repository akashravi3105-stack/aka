import { Card } from "@/components/ui/card";
import { MapPin, Cloud, Heart, Sparkles, DollarSign, Navigation } from "lucide-react";

const features = [
  {
    icon: MapPin,
    title: "Location Detection",
    description: "Automatically find nearby restaurants, cafes, and food centers based on your GPS location.",
  },
  {
    icon: Cloud,
    title: "Weather-Aware",
    description: "Get meal suggestions that match the current weather - warm soups on cold days, refreshing salads when it's hot.",
  },
  {
    icon: Heart,
    title: "Health-Based",
    description: "Personalized recommendations considering your dietary preferences, allergies, and health goals.",
  },
  {
    icon: Sparkles,
    title: "AI Recommendations",
    description: "Machine learning algorithms that understand your taste and suggest perfect meals every time.",
  },
  {
    icon: DollarSign,
    title: "Price Transparency",
    description: "See menu prices upfront and filter options by your budget range.",
  },
  {
    icon: Navigation,
    title: "Smart Navigation",
    description: "Get directions to your chosen restaurant with real-time traffic updates.",
  },
];

export const Features = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Everything You Need to Find
            <span className="bg-gradient-hero bg-clip-text text-transparent"> Perfect Meals</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Our AI-powered platform combines location intelligence, weather data, and health preferences to deliver personalized food recommendations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className="p-6 bg-gradient-card border-border hover:shadow-hover transition-all hover:-translate-y-1 cursor-pointer"
            >
              <div className="w-12 h-12 rounded-lg bg-gradient-hero flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
