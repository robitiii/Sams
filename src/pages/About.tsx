import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Package, Users } from "lucide-react";
import homeDecorImage from "@/assets/home-decor.jpg";

const About = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-[var(--gradient-section)] py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-sans font-bold mb-6">About SAMSA TRADING</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A proudly South African company dedicated to bringing quality, style, and functionality 
            to every home across the nation.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-sans font-bold mb-6">Our Story</h2>
            <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
              <p>
                SAMSA TRADING was founded with a simple yet powerful vision: to make quality home goods 
                and kitchenware accessible to every household in South Africa. Based in the vibrant city 
                of Cape Town, we've grown from a small startup to a trusted name in home essentials.
              </p>
              <p>
                Our journey began with a passion for beautiful, functional products that enhance daily 
                living. We believe that everyone deserves a home filled with items they love—pieces that 
                combine practicality with aesthetic appeal.
              </p>
              <p>
                Today, we proudly serve customers across South Africa, offering an extensive range of 
                home goods, kitchenware, cookware, tableware, storage solutions, and home décor. Each 
                product in our collection is carefully selected to meet our rigorous standards for quality, 
                durability, and value.
              </p>
            </div>
          </div>
          <div className="relative">
            <img
              src={homeDecorImage}
              alt="Beautiful home interior"
              className="rounded-lg shadow-[var(--shadow-elegant)] w-full h-[500px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* Mission & Values Preview */}
      <section className="bg-[var(--gradient-section)] py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-sans font-bold text-center mb-12">What Drives Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-[var(--shadow-card)]">
              <CardContent className="p-8 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  <Package className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-sans font-semibold mb-3">Quality First</h3>
                <p className="text-muted-foreground">
                  Every product meets our stringent quality standards to ensure you receive only the best 
                  for your home.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-[var(--shadow-card)]">
              <CardContent className="p-8 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-sans font-semibold mb-3">Customer Care</h3>
                <p className="text-muted-foreground">
                  Your satisfaction is our priority. We're here to help before, during, and after every 
                  purchase.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-[var(--shadow-card)]">
              <CardContent className="p-8 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  <MapPin className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-sans font-semibold mb-3">Proudly South African</h3>
                <p className="text-muted-foreground">
                  Based in Cape Town, we understand the unique needs of South African homes and deliver 
                  accordingly.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Commitment Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-sans font-bold mb-6">Our Commitment to You</h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            At SAMSA TRADING, we're committed to being more than just a supplier—we're your partner in 
            creating a home you love. We promise to deliver exceptional quality, outstanding value, and 
            reliable service with every interaction.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Whether you're furnishing a new kitchen, updating your dining room, or adding those finishing 
            touches to make your house feel like home, SAMSA TRADING has everything you need.
          </p>
        </div>
      </section>
    </div>
  );
};

export default About;
