import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Award, Heart, ShieldCheck, Truck } from "lucide-react";
import heroImage from "@/assets/hero-kitchen.jpg";
import cookwareImage from "@/assets/cookware-collection.jpg";
import tablewareImage from "@/assets/tableware.jpg";
import storageImage from "@/assets/storage.jpg";

const Home = () => {
  const categories = [
    {
      title: "Cookware",
      image: cookwareImage,
      description: "Premium pots, pans, and cooking essentials",
    },
    {
      title: "Tableware",
      image: tablewareImage,
      description: "Elegant dining sets and serving pieces",
    },
    {
      title: "Storage",
      image: storageImage,
      description: "Organize your home with style",
    },
  ];

  const trustPoints = [
    {
      icon: Award,
      title: "Quality Products",
      description: "Carefully curated items for your home",
    },
    {
      icon: Heart,
      title: "Great Value",
      description: "Premium quality at affordable prices",
    },
    {
      icon: ShieldCheck,
      title: "Customer Satisfaction",
      description: "Your happiness is our priority",
    },
    {
      icon: Truck,
      title: "Safe Delivery",
      description: "Fast and reliable shipping across SA",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/70 to-foreground/40" />
        </div>
        
        <div className="relative z-10 text-center text-primary-foreground px-4 max-w-3xl">
          <h1 className="text-5xl md:text-6xl font-sans font-bold mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            Welcome to SAMSA TRADING
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-primary-foreground/90 animate-in fade-in slide-in-from-bottom-5 duration-700 delay-150">
            Discover premium home goods and kitchenware that make every house a home
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300">
            <Button asChild variant="hero" size="lg">
              <Link to="/products">Shop Now</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="bg-card/90 hover:bg-card border-primary-foreground text-foreground">
              <Link to="/about">Learn More</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl font-sans font-bold mb-6">Where Quality Meets Home</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Based in beautiful Cape Town, South Africa, SAMSA TRADING is your trusted partner for everything 
            that makes a house a home. From premium kitchenware to elegant home décor, we carefully select 
            each product to ensure it meets our high standards of quality, functionality, and style.
          </p>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="bg-[var(--gradient-section)] py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-sans font-bold text-center mb-12">Featured Collections</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.map((category, index) => (
              <Card 
                key={index} 
                className="group overflow-hidden border-0 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elegant)] transition-all duration-300 hover:-translate-y-2"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-2xl font-sans font-semibold mb-2">{category.title}</h3>
                  <p className="text-muted-foreground mb-4">{category.description}</p>
                  <Button asChild variant="link" className="p-0 h-auto">
                    <Link to="/products">Explore Collection →</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="text-4xl font-sans font-bold text-center mb-12">Why Choose SAMSA TRADING?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {trustPoints.map((point, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <point.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{point.title}</h3>
              <p className="text-muted-foreground">{point.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-sans font-bold mb-4">
            Ready to Transform Your Home?
          </h2>
          <p className="text-xl mb-8 text-primary-foreground/90">
            Explore our full range of quality home goods and kitchenware today
          </p>
          <Button asChild size="lg" className="bg-card text-foreground hover:bg-card/90">
            <Link to="/products">Browse All Products</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;
