import { Card, CardContent } from "@/components/ui/card";
import { Award, DollarSign, ShieldCheck, Heart, Truck, Users } from "lucide-react";

const Values = () => {
  const values = [
    {
      icon: Award,
      title: "Trust & Quality",
      description: "We believe in delivering only the best. Every product in our collection undergoes rigorous quality checks to ensure it meets our high standards. When you shop with SAMSA TRADING, you can trust that you're getting products built to last.",
      color: "text-primary",
    },
    {
      icon: DollarSign,
      title: "Affordability",
      description: "Premium quality shouldn't break the bank. We're committed to offering great value without compromising on excellence. Our pricing strategy ensures you get the best products at competitive rates, making quality home goods accessible to everyone.",
      color: "text-accent",
    },
    {
      icon: ShieldCheck,
      title: "Reliability",
      description: "You can count on us. From secure payment processing to safe and fast delivery across South Africa, we've built our reputation on being a reliable partner for your home needs. We stand behind every product we sell.",
      color: "text-primary",
    },
    {
      icon: Heart,
      title: "Customer Care",
      description: "Your satisfaction is at the heart of everything we do. We're here to help before, during, and after your purchase. Our dedicated customer care team is always ready to answer questions, provide guidance, and ensure you have a positive experience.",
      color: "text-accent",
    },
    {
      icon: Truck,
      title: "Fast & Safe Delivery",
      description: "We understand that when you order something for your home, you want it quickly and safely. Our logistics partners ensure prompt delivery across South Africa, with careful handling to ensure your products arrive in perfect condition.",
      color: "text-primary",
    },
    {
      icon: Users,
      title: "Community Focus",
      description: "As a proudly South African company, we're committed to serving our local communities. We understand the unique needs of South African households and strive to provide products and services that truly make a difference in your daily life.",
      color: "text-accent",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-[var(--gradient-section)] py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-serif font-bold mb-6">Our Values</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            At SAMSA TRADING, our values guide everything we do. They shape how we select products, 
            serve our customers, and build relationships within our community.
          </p>
        </div>
      </section>

      {/* Values Grid */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {values.map((value, index) => (
            <Card 
              key={index} 
              className="border-0 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elegant)] transition-all duration-300"
            >
              <CardContent className="p-8">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6 ${value.color}`}>
                  <value.icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-serif font-bold mb-4">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Commitment Statement */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
              Our Promise to You
            </h2>
            <p className="text-xl leading-relaxed text-primary-foreground/90 mb-6">
              When you choose SAMSA TRADING, you're choosing a partner who genuinely cares about 
              transforming your house into a home. We promise to uphold these values in every interaction, 
              every product, and every service we provide.
            </p>
            <p className="text-lg leading-relaxed text-primary-foreground/80">
              We're not just selling products—we're helping you create spaces that reflect your style, 
              meet your needs, and bring joy to your everyday life. That's the SAMSA TRADING difference.
            </p>
          </div>
        </div>
      </section>

      {/* Why These Values Matter */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-serif font-bold text-center mb-8">Why These Values Matter</h2>
          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              In today's market, it's easy to find products. But finding products backed by genuine care, 
              quality assurance, and reliable service? That's much harder. Our values aren't just words 
              on a page—they're the foundation of how we do business every single day.
            </p>
            <p>
              We believe that when you invest in your home, you deserve more than just a transaction. 
              You deserve a partnership with a company that understands your needs, respects your budget, 
              and stands behind what it sells.
            </p>
            <p>
              These values drive us to continuously improve, to listen to our customers, and to never 
              settle for "good enough." They inspire us to build lasting relationships and to be a name 
              you can trust for all your home essentials.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Values;
