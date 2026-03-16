import { useMemo, useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { OrderBar } from "@/components/OrderBar";
import { ProductCard } from "@/components/ProductCard";
import { useProducts } from "@/context/ProductsContext";
import { useCart } from "@/hooks/useCart";
import { cn } from "@/lib/utils";

type SortKey = "default" | "price-asc" | "price-desc" | "discount";

export default function Shop() {
  const { products, categories } = useProducts();
  const cart = useCart();
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [sort, setSort] = useState<SortKey>("default");

  const filteredProducts = useMemo(() => {
    const filtered = activeCategory
      ? products.filter((p) => p.category === activeCategory)
      : products;

    switch (sort) {
      case "price-asc":
        return [...filtered].sort((a, b) => a.discountedPrice - b.discountedPrice);
      case "price-desc":
        return [...filtered].sort((a, b) => b.discountedPrice - a.discountedPrice);
      case "discount":
        return [...filtered].sort((a, b) => b.discountPercent - a.discountPercent);
      default:
        return filtered;
    }
  }, [activeCategory, sort]);

  const handleOrder = () => {
    const msg = cart.generateWhatsAppMessage();
    window.open(`https://wa.me/919342688671?text=${msg}`, "_blank");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <div className="container px-4 py-6 flex-1">
        <div className="rounded-3xl border bg-gradient-to-r from-primary/95 to-red-500 p-6 text-primary-foreground sm:p-8">
          <h1 className="text-3xl font-black">Products</h1>
          <p className="mt-2 text-sm text-white/90">
            Card-based product catalogue using reference-site images and placeholder product details.
          </p>
        </div>

        <div className="mt-6 flex gap-2 overflow-x-auto pb-3 mb-4 scrollbar-hide">
          <button
            onClick={() => setActiveCategory(null)}
            className={cn(
              "shrink-0 rounded-full px-4 py-2 text-xs font-medium border transition",
              !activeCategory
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card text-muted-foreground border-border hover:border-primary/50"
            )}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "shrink-0 rounded-full px-4 py-2 text-xs font-medium border transition whitespace-nowrap",
                activeCategory === cat
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card text-muted-foreground border-border hover:border-primary/50"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 mb-6">
          <span className="text-xs text-muted-foreground">Sort:</span>
          {(
            [
              ["default", "Default"],
              ["price-asc", "Price ↑"],
              ["price-desc", "Price ↓"],
              ["discount", "Discount"],
            ] as [SortKey, string][]
          ).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setSort(key)}
              className={cn(
                "rounded-md px-3 py-1.5 text-xs font-medium transition",
                sort === key
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted"
              )}
            >
              {label}
            </button>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <p className="text-center text-muted-foreground py-12">No products found in this category.</p>
        )}

        <section className="mb-10">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                quantity={cart.getQuantity(product.id)}
                onAdd={() => cart.addItem(product.id)}
                onRemove={() => cart.removeItem(product.id)}
              />
            ))}
          </div>
        </section>
      </div>

      {/* Spacer for sticky bar */}
      {cart.totalItems > 0 && <div className="h-20" />}

      <Footer />

      <OrderBar
        totalItems={cart.totalItems}
        totalPrice={cart.totalPrice}
        onOrder={handleOrder}
      />
    </div>
  );
}
