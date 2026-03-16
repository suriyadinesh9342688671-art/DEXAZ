import { Minus, Plus } from "lucide-react";
import { Product } from "@/data/products";
import { Badge } from "@/components/ui/badge";

interface ProductCardProps {
  product: Product;
  quantity: number;
  onAdd: () => void;
  onRemove: () => void;
}

export function ProductCard({ product, quantity, onAdd, onRemove }: ProductCardProps) {
  return (
    <div className="group rounded-xl bg-card shadow-md hover:shadow-lg transition-shadow overflow-hidden border">
      <div className="relative aspect-[4/3] bg-muted">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover"
          loading="lazy"
        />
        <Badge className="absolute top-2 right-2 bg-accent text-accent-foreground font-bold text-xs">
          {product.discountPercent}% OFF
        </Badge>
      </div>

      <div className="p-3 space-y-2">
        <p className="text-xs font-medium text-primary/70 uppercase tracking-wide">
          {product.category}
        </p>
        <h3 className="font-semibold text-sm leading-tight text-foreground line-clamp-2">
          {product.name}
        </h3>
        <p className="text-xs text-muted-foreground line-clamp-2">{product.description}</p>

        <div className="flex items-baseline gap-2">
          <span className="text-lg font-bold text-primary">₹{product.discountedPrice.toFixed(2)}</span>
          <span className="text-xs text-muted-foreground line-through">₹{product.mrp}</span>
        </div>

        <p className="text-xs text-muted-foreground">{product.packInfo}</p>

        {/* Quantity selector */}
        <div className="flex items-center gap-1 pt-1">
          {quantity > 0 ? (
            <div className="flex items-center gap-2 w-full">
              <button
                onClick={onRemove}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="flex-1 text-center font-bold tabular-nums">{quantity}</span>
              <button
                onClick={onAdd}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={onAdd}
              className="w-full rounded-lg bg-primary py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition"
            >
              Add to Enquiry
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
