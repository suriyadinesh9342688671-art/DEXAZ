import { ShoppingCart, MessageCircle } from "lucide-react";

interface OrderBarProps {
  totalItems: number;
  totalPrice: number;
  onOrder: () => void;
}

export function OrderBar({ totalItems, totalPrice, onOrder }: OrderBarProps) {
  if (totalItems === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t bg-card/95 backdrop-blur shadow-[0_-4px_20px_rgba(0,0,0,0.1)]">
      <div className="container flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="relative">
            <ShoppingCart className="h-6 w-6 text-primary" />
            <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
              {totalItems}
            </span>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">{totalItems} item{totalItems > 1 ? "s" : ""}</p>
            <p className="text-lg font-bold text-foreground tabular-nums">₹{totalPrice.toFixed(2)}</p>
          </div>
        </div>
        <button
          onClick={onOrder}
          className="inline-flex items-center gap-2 rounded-full bg-green-600 px-6 py-3 text-sm font-bold text-white hover:bg-green-700 transition shadow-lg"
        >
          <MessageCircle className="h-4 w-4" />
          Order on WhatsApp
        </button>
      </div>
    </div>
  );
}
