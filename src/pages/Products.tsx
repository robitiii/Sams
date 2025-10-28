import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import cookwareImage from "@/assets/cookware-collection.jpg";
import tablewareImage from "@/assets/tableware.jpg";
import storageImage from "@/assets/storage.jpg";

const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Kitchenware", "Cookware", "Tableware", "Home Décor", "Storage", "Cleaning"];

  const products = [
    {
      category: "Cookware",
      items: [
        { name: "Premium Non-Stick Cookware Set", price: "R2,999", image: cookwareImage },
        { name: "Cast Iron Dutch Oven", price: "R1,499", image: cookwareImage },
        { name: "Stainless Steel Pan Collection", price: "R3,499", image: cookwareImage },
      ],
    },
    {
      category: "Tableware",
      items: [
        { name: "Elegant Dinner Set (24-piece)", price: "R1,899", image: tablewareImage },
        { name: "Modern Cutlery Collection", price: "R899", image: tablewareImage },
        { name: "Crystal Glassware Set", price: "R1,299", image: tablewareImage },
      ],
    },
    {
      category: "Storage",
      items: [
        { name: "Kitchen Organization Set", price: "R599", image: storageImage },
        { name: "Pantry Storage Containers", price: "R449", image: storageImage },
        { name: "Multi-Purpose Storage Baskets", price: "R699", image: storageImage },
      ],
    },
  ];

  const filteredProducts = selectedCategory === "All" 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-[var(--gradient-section)] py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-serif font-bold mb-6">Our Products</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover our carefully curated collection of home goods and kitchenware designed to 
            enhance your daily living.
          </p>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="container mx-auto px-4 py-8">
        <div className="flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <Badge
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              className="cursor-pointer px-6 py-2 text-sm transition-all hover:scale-105"
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Badge>
          ))}
        </div>
      </section>

      {/* Products Grid */}
      <section className="container mx-auto px-4 pb-20">
        {filteredProducts.map((category) => (
          <div key={category.category} className="mb-16">
            <h2 className="text-3xl font-serif font-bold mb-8">{category.category}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {category.items.map((item, index) => (
                <Card 
                  key={index} 
                  className="group overflow-hidden border-0 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elegant)] transition-all duration-300 hover:-translate-y-2"
                >
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-2">{item.name}</h3>
                    <p className="text-2xl font-serif font-bold text-primary">{item.price}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* Info Section */}
      <section className="bg-muted py-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground max-w-3xl mx-auto">
            <strong>Note:</strong> Product availability and pricing may vary. For current stock information 
            and special orders, please contact us directly. We're continuously updating our inventory with 
            new arrivals to meet your home essentials needs.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Products;
