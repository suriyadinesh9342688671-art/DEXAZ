import { useState, useCallback } from "react";
import { useProducts } from "@/context/ProductsContext";

export function useCart() {
  const { products } = useProducts();
  const [quantities, setQuantities] = useState<Record<number, number>>({});

  const addItem = useCallback((id: number) => {
    setQuantities((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  }, []);

  const removeItem = useCallback((id: number) => {
    setQuantities((prev) => {
      const current = prev[id] || 0;
      if (current <= 1) {
        const { [id]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [id]: current - 1 };
    });
  }, []);

  const getQuantity = useCallback((id: number) => quantities[id] || 0, [quantities]);

  const totalItems = Object.values(quantities).reduce((sum, q) => sum + q, 0);

  const totalPrice = Object.entries(quantities).reduce((sum, [id, qty]) => {
    const product = products.find((p) => p.id === Number(id));
    return sum + (product ? product.discountedPrice * qty : 0);
  }, 0);

  const generateWhatsAppMessage = useCallback(() => {
    const lines = Object.entries(quantities)
      .filter(([, qty]) => qty > 0)
      .map(([id, qty]) => {
        const p = products.find((pr) => pr.id === Number(id))!;
        return `• ${p.name} × ${qty} = ₹${(p.discountedPrice * qty).toFixed(2)}`;
      });

    return encodeURIComponent(
      `🎆 *Cracker Connect Enquiry*\n\n${lines.join("\n")}\n\n*Total: ₹${totalPrice.toFixed(2)}*\n\nPlease share availability details.`
    );
  }, [quantities, totalPrice]);

  const clearCart = useCallback(() => setQuantities({}), []);

  return { quantities, addItem, removeItem, getQuantity, totalItems, totalPrice, generateWhatsAppMessage, clearCart };
}
