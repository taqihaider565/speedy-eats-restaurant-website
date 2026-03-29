import { Link } from "react-router-dom";
import { Instagram, Facebook, Twitter } from "lucide-react";

const Footer = () => (
  <footer className="bg-foreground text-primary-foreground">
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="font-display text-2xl font-bold mb-4">🍔 BiteBox</h3>
          <p className="text-primary-foreground/70 font-body text-sm">
            Serving up bold flavors and good vibes since 2020. Life's too short for boring food.
          </p>
        </div>
        <div>
          <h4 className="font-display font-bold mb-3">Quick Links</h4>
          <div className="flex flex-col gap-2 font-body text-sm text-primary-foreground/70">
            <Link to="/" className="hover:text-secondary transition-colors">Home</Link>
            <Link to="/menu" className="hover:text-secondary transition-colors">Menu</Link>
            <Link to="/promotions" className="hover:text-secondary transition-colors">Deals</Link>
            <Link to="/contact" className="hover:text-secondary transition-colors">Contact</Link>
          </div>
        </div>
        <div>
          <h4 className="font-display font-bold mb-3">Hours</h4>
          <div className="text-sm text-primary-foreground/70 font-body space-y-1">
            <p>Mon - Thu: 10am - 10pm</p>
            <p>Fri - Sat: 10am - 12am</p>
            <p>Sunday: 11am - 9pm</p>
          </div>
        </div>
        <div>
          <h4 className="font-display font-bold mb-3">Follow Us</h4>
          <div className="flex gap-3">
            <a href="#" className="bg-primary-foreground/10 p-2.5 rounded-full hover:bg-secondary hover:text-secondary-foreground transition-colors">
              <Instagram size={20} />
            </a>
            <a href="#" className="bg-primary-foreground/10 p-2.5 rounded-full hover:bg-secondary hover:text-secondary-foreground transition-colors">
              <Facebook size={20} />
            </a>
            <a href="#" className="bg-primary-foreground/10 p-2.5 rounded-full hover:bg-secondary hover:text-secondary-foreground transition-colors">
              <Twitter size={20} />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10 mt-8 pt-6 text-center text-sm text-primary-foreground/50 font-body">
        © 2026 BiteBox. All rights reserved. Made with 🔥
      </div>
    </div>
  </footer>
);

export default Footer;
