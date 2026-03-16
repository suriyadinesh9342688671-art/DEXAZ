import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useProducts } from "@/context/ProductsContext";

const pillars = [
  {
    title: "Catalogue-first Experience",
    text: "Structured product sections with clear grouping and simple quantity controls for quick browsing.",
  },
  {
    title: "Demo-friendly Content",
    text: "Every title, description, image, and contact detail is placeholder content for safe prototyping.",
  },
  {
    title: "Responsive Layout",
    text: "The page spacing and section rhythm are optimized for both mobile and desktop storefront viewing.",
  },
];

const milestones = [
  "2018 - Demo concept planning",
  "2020 - First sample catalogue launch",
  "2023 - Full category table upgrade",
  "2026 - Responsive page refresh",
];

export default function About() {
  const { products, categories } = useProducts();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 px-4 py-8">
        <div className="container space-y-10">
          <section className="overflow-hidden rounded-3xl border bg-gradient-to-r from-orange-500 to-red-500 p-8 text-white sm:p-12">
            <p className="text-xs uppercase tracking-[0.25em] text-white/85">About Page</p>
            <h1 className="mt-3 text-4xl font-black sm:text-5xl">About Cracker Connect</h1>
            <p className="mt-4 max-w-2xl text-sm text-white/90 sm:text-base">
              This section is intentionally written with dummy text while matching the visual hierarchy and spacing style of the reference layout.
            </p>
          </section>

          <section className="grid gap-8 lg:grid-cols-[1.25fr_1fr]">
            <article className="rounded-2xl border bg-card p-6 sm:p-8">
              <h2 className="text-2xl font-bold">Who We Are</h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Cracker Connect is a sample storefront concept for showcasing a large fireworks-style product listing website. The entire copy here is placeholder narrative, used only to represent an about-page format.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                The purpose is to demonstrate section arrangement, callout blocks, and supporting details in a clean and readable layout.
              </p>
            </article>

            <aside className="rounded-2xl border bg-card p-6 sm:p-8">
              <h3 className="text-lg font-bold">Demo Snapshot</h3>
              <div className="mt-5 grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-muted p-4 text-center">
                  <p className="text-2xl font-black text-primary">{products.length}+</p>
                  <p className="text-xs text-muted-foreground">Dummy Products</p>
                </div>
                <div className="rounded-xl bg-muted p-4 text-center">
                  <p className="text-2xl font-black text-primary">{categories.length}</p>
                  <p className="text-xs text-muted-foreground">Categories</p>
                </div>
                <div className="rounded-xl bg-muted p-4 text-center">
                  <p className="text-2xl font-black text-primary">80%</p>
                  <p className="text-xs text-muted-foreground">Sample Offer</p>
                </div>
                <div className="rounded-xl bg-muted p-4 text-center">
                  <p className="text-2xl font-black text-primary">24/7</p>
                  <p className="text-xs text-muted-foreground">Demo Support</p>
                </div>
              </div>
            </aside>
          </section>

          <section className="grid gap-5 md:grid-cols-3">
            {pillars.map((pillar) => (
              <article key={pillar.title} className="rounded-2xl border bg-card p-6">
                <h3 className="font-bold">{pillar.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{pillar.text}</p>
              </article>
            ))}
          </section>

          <section className="rounded-2xl border bg-card p-6 sm:p-8">
            <h2 className="text-xl font-bold">Dummy Timeline</h2>
            <ul className="mt-4 space-y-3">
              {milestones.map((item) => (
                <li key={item} className="rounded-xl border bg-background px-4 py-3 text-sm text-muted-foreground">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
