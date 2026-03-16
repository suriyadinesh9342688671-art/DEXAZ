import { Link } from "react-router-dom";
import { Phone, MessageCircle, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-card/80">
      <div className="container px-4 py-10">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="text-lg font-bold text-primary mb-3">🎆 Cracker Connect</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Demo fireworks showcase with sample pricing and enquiry workflow.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/" className="hover:text-primary transition">Home</Link></li>
              <li><Link to="/about" className="hover:text-primary transition">About</Link></li>
              <li><Link to="/shop" className="hover:text-primary transition">Price List</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Social Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition">Video Channel</a></li>
              <li><a href="#" className="hover:text-primary transition">Social Feed</a></li>
              <li><a href="#" className="hover:text-primary transition">Photo Updates</a></li>
              <li><a href="#" className="hover:text-primary transition">Message Support</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Get In Touch</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                <a href="tel:+919342688671" className="hover:text-primary transition">+91 9342688671</a>
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4 text-primary" />
                <a href="https://wa.me/919342688671" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition">
                  WhatsApp: +91 9342688671
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                <span>Demo Street, Sample District, Sample City</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t pt-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Cracker Connect. Demo layout and placeholder content.
        </div>
      </div>
    </footer>
  );
}
