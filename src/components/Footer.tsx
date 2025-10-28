import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-sans font-bold text-primary mb-2">SAMSA TRADING</h3>
            <p className="text-xs text-muted-foreground italic mb-4">Where Quality Meets Home</p>
            <p className="text-sm text-muted-foreground">
              Your trusted source for premium home goods and kitchenware in Cape Town, South Africa.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-sans font-semibold mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2">
              <Link to="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                About Us
              </Link>
              <Link to="/products" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Products
              </Link>
              <Link to="/values" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Our Values
              </Link>
              <Link to="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Contact
              </Link>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-sans font-semibold mb-4">Contact Us</h4>
            <div className="flex flex-col gap-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" />
                <span>Cape Town, South Africa</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary" />
                <a href="mailto:info@samsatrading.co.za" className="hover:text-primary transition-colors">
                  info@samsatrading.co.za
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary" />
                <a href="tel:+27123456789" className="hover:text-primary transition-colors">
                  +27 12 345 6789
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} SAMSA TRADING. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
