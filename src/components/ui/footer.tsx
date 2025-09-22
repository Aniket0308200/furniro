import { Button } from "./button";
import { Input } from "./input";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-background border-t border-border">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-primary">Furniro</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              400 University Drive Suite 200 Coral Gables,<br />
              FL 33134 USA
            </p>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Links</h4>
            <nav className="flex flex-col space-y-3">
              <Link to="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Home
              </Link>
              <Link to="/shop" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Shop
              </Link>
              <Link to="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                About
              </Link>
              <Link to="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Contact
              </Link>
            </nav>
          </div>

          {/* Help */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Help</h4>
            <nav className="flex flex-col space-y-3">
              <Link to="/payment-options" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Payment Options
              </Link>
              <Link to="/returns" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Returns
              </Link>
              <Link to="/privacy" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Privacy Policies
              </Link>
            </nav>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Newsletter</h4>
            <div className="flex space-x-2">
              <Input 
                type="email" 
                placeholder="Enter Your Email Address" 
                className="flex-1"
              />
              <Button variant="outline" className="px-6">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        <hr className="my-8 border-border" />

        <div className="text-center text-sm text-muted-foreground">
          <p>2023 Furniro. All rights reserved</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;