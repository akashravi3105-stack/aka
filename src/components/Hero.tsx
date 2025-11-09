import { Button } from "@/components/ui/button";
import { MapPin, Sparkles } from "lucide-react";
import heroImage from "@/assets/hero-food.jpg";
import { useNavigate } from "react-router-dom";
import { AuthNavLink } from "@/components/AuthNavLink";

export const Hero = () => {
  const navigate = useNavigate();

  const handleFindFoodClick = () => {
    navigate("/map");
  };

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Delicious healthy meals" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/85 to-background/40" />
      </div>

      {/* Header with Auth */}
      <div className="absolute top-0 left-0 right-0 z-20 py-4">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="text-2xl font-bold">Hungry Hero</div>
          <AuthNavLink />
        </div>
      </div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 py-20">
        <div className="max-w-2xl space-y-8">
          <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full border border-primary/20">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">AI-Powered Food Discovery</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
            Smart Meals,
            <span className="bg-gradient-hero bg-clip-text text-transparent"> Tailored </span>
            For You
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-xl">
            Discover nearby restaurants with AI-powered recommendations based on your location, weather, and health preferences. Perfect meals, every time.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button variant="hero" size="lg" className="group" onClick={handleFindFoodClick}>
              <MapPin className="w-5 h-5 group-hover:scale-110 transition-transform" />
              Find Food Near Me
            </Button>
            <Button variant="outline" size="lg">
              Learn More
            </Button>
          </div>

          <div className="flex items-center gap-8 pt-4">
            <div>
              <p className="text-3xl font-bold text-foreground">1000+</p>
              <p className="text-sm text-muted-foreground">Restaurants</p>
            </div>
            <div className="w-px h-12 bg-border" />
            <div>
              <p className="text-3xl font-bold text-foreground">50k+</p>
              <p className="text-sm text-muted-foreground">Happy Users</p>
            </div>
            <div className="w-px h-12 bg-border" />
            <div>
              <p className="text-3xl font-bold text-foreground">AI</p>
              <p className="text-sm text-muted-foreground">Powered</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};