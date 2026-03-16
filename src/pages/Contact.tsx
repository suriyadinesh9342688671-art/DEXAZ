import { Phone, MessageCircle, MapPin } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function Contact() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <div className="flex-1 container px-4 py-16">
        <h1 className="text-3xl font-bold text-center mb-2">Contact Us</h1>
        <p className="text-center text-muted-foreground mb-10">Dummy support details for enquiry-style ordering flow</p>

        <div className="grid gap-6 sm:grid-cols-3 max-w-2xl mx-auto">
          <a
            href="tel:+919342688671"
            className="flex flex-col items-center gap-3 rounded-xl border bg-card p-8 shadow-sm hover:shadow-md transition text-center"
          >
            <Phone className="h-10 w-10 text-primary" />
            <h3 className="font-bold">Phone</h3>
            <p className="text-sm text-muted-foreground">+91 9342688671</p>
          </a>

          <a
            href="https://wa.me/919342688671"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-3 rounded-xl border bg-card p-8 shadow-sm hover:shadow-md transition text-center"
          >
            <MessageCircle className="h-10 w-10 text-green-600" />
            <h3 className="font-bold">WhatsApp</h3>
            <p className="text-sm text-muted-foreground">+91 9342688671</p>
          </a>

          <div className="flex flex-col items-center gap-3 rounded-xl border bg-card p-8 shadow-sm text-center">
            <MapPin className="h-10 w-10 text-primary" />
            <h3 className="font-bold">Address</h3>
            <p className="text-sm text-muted-foreground">12 Sample Road, Demo Colony, Test City</p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
