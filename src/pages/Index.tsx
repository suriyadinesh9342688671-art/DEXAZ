import { Link } from "react-router-dom";
import { BadgePercent, Building2, CheckCircle2, PackageSearch } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useProducts } from "@/context/ProductsContext";

const highlights = [
  {
    title: "Sample Showroom Layout",
    desc: "A structured storefront inspired by classic fireworks listing pages.",
    icon: Building2,
  },
  {
    title: "Demo Discount Blocks",
    desc: "Placeholder rates and categories for testing pricing flows.",
    icon: BadgePercent,
  },
  {
    title: "Bulk Catalogue",
    desc: "Large grouped table view to mimic full seasonal product lists.",
    icon: PackageSearch,
  },
  {
    title: "Enquiry-first Ordering",
    desc: "Cart-style quantity picker with a message-ready enquiry button.",
    icon: CheckCircle2,
  },
];

export default function Index() {
  const { products, categories } = useProducts();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <section className="px-4 pt-6 pb-2">
        <div className="container">
          <div className="overflow-hidden rounded-3xl border bg-gradient-to-r from-primary/90 via-primary to-red-500 p-6 text-primary-foreground sm:p-10">
            <div className="grid items-center gap-6 lg:grid-cols-2">
              <div>
                <p className="mb-3 inline-flex rounded-full bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-wide">
                  Seasonal Demo Banner
                </p>
                <h1 className="text-3xl font-black leading-tight sm:text-5xl">Welcome to Cracker Connect</h1>
                <p className="mt-4 max-w-xl text-sm text-white/90 sm:text-base">
                  This page mirrors the structure of a traditional fireworks catalogue website using fully placeholder text and dummy visuals.
                </p>
              </div>
              <div className="rounded-2xl bg-white/15 p-5 backdrop-blur">
                <h2 className="text-lg font-bold">Quick Estimate Access</h2>
                <p className="mt-2 text-sm text-white/90">Browse categories and send your sample enquiry in a single flow.</p>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <Link
                    to="/shop"
                    className="inline-flex items-center justify-center rounded-lg bg-white px-5 py-3 text-sm font-bold text-primary"
                  >
                    View Price List
                  </Link>
                  <Link
                    to="/about"
                    className="inline-flex items-center justify-center rounded-lg border border-white/60 px-5 py-3 text-sm font-bold text-white"
                  >
                    About Page
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-12">
        <div className="container grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">Welcome Section</p>
            <h2 className="mt-3 text-3xl font-extrabold">Dummy Intro Block With Reference-like Spacing</h2>
            <p className="mt-4 max-w-2xl text-muted-foreground leading-relaxed">
              This demo showcases a long catalogue style page layout. Content here is intentionally fictional and designed to match the visual rhythm of the reference website while avoiding real-world text.
            </p>
            <p className="mt-4 max-w-2xl text-muted-foreground leading-relaxed">
              Explore grouped product sections, quantity controls, and footer quick links for a complete storefront prototype.
            </p>
          </div>

          <div className="rounded-2xl border bg-card p-6">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Minimum Demo Order</h3>
            <p className="mt-3 text-4xl font-black text-primary">Rs: 3000</p>
            <p className="mt-2 text-sm text-muted-foreground">Placeholder notice to replicate announcement blocks from the reference design.</p>
          </div>
        </div>
      </section>

      <section className="border-y bg-card/70 px-4 py-6">
        <div className="container grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border bg-background p-4 text-center">
            <p className="text-2xl font-black">{products.length}+</p>
            <p className="text-sm text-muted-foreground">Demo Products</p>
          </div>
          <div className="rounded-xl border bg-background p-4 text-center">
            <p className="text-2xl font-black">{categories.length}</p>
            <p className="text-sm text-muted-foreground">Grouped Categories</p>
          </div>
          <div className="rounded-xl border bg-background p-4 text-center">
            <p className="text-2xl font-black">80%</p>
            <p className="text-sm text-muted-foreground">Demo Discount Theme</p>
          </div>
        </div>
      </section>

      <section className="px-4 py-14">
        <div className="container">
          <h2 className="text-2xl font-bold text-center mb-10">Structure-aligned Feature Blocks</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item) => (
              <div key={item.title} className="rounded-2xl border bg-card p-6">
                <item.icon className="h-8 w-8 text-primary" />
                <h3 className="mt-4 font-bold">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-4 mb-16">
        <div className="container">
          <div className="rounded-2xl border bg-accent/10 p-6 text-center">
            <p className="text-sm text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              Notice: this is a demo enquiry-only interface with placeholder products, placeholder pricing, and placeholder brand details.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link
                to="/shop"
                className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-3 text-sm font-bold text-primary-foreground"
              >
                Open Price List
              </Link>
              <a
                href="https://wa.me/919342688671"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border-2 border-green-600 px-8 py-3 text-sm font-bold text-green-700"
              >
                Demo WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
