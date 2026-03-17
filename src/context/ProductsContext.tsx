import { createContext, ReactNode, useContext, useMemo, useState } from "react";
import { getCategories, initialProducts, Product } from "@/data/products";

const PRODUCTS_STORAGE_KEY = "cracker_connect_products_v1";

type AddProductInput = {
  name: string;
  description: string;
  image: string;
  price: number;
  category?: string;
};

type UpdateProductInput = {
  name?: string;
  description?: string;
  image?: string;
  category?: string;
  discountPercent?: number;
};

type ProductsContextValue = {
  products: Product[];
  categories: string[];
  addProduct: (input: AddProductInput) => void;
  updateProduct: (id: number, input: UpdateProductInput) => void;
  deleteProduct: (id: number) => void;
  setPrice: (id: number, price: number) => void;
  increasePrice: (id: number, delta?: number) => void;
  decreasePrice: (id: number, delta?: number) => void;
};

const ProductsContext = createContext<ProductsContextValue | null>(null);

function readStoredProducts(): Product[] {
  if (typeof window === "undefined") {
    return initialProducts;
  }

  const raw = window.localStorage.getItem(PRODUCTS_STORAGE_KEY);
  if (!raw) {
    return initialProducts;
  }

  try {
    const parsed = JSON.parse(raw) as Product[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : initialProducts;
  } catch {
    return initialProducts;
  }
}

function clampPrice(value: number): number {
  if (!Number.isFinite(value)) {
    return 0;
  }

  return Math.max(0, Number(value.toFixed(2)));
}

export function ProductsProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(() => readStoredProducts());

  const persistProducts = (updater: (prevProducts: Product[]) => Product[]) => {
    setProducts((prevProducts) => {
      const nextProducts = updater(prevProducts);
      if (typeof window !== "undefined") {
        window.localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(nextProducts));
      }
      return nextProducts;
    });
  };

  const addProduct = (input: AddProductInput) => {
    persistProducts((prevProducts) => {
      const maxId = prevProducts.reduce((max, product) => Math.max(max, product.id), 0);
      const price = clampPrice(input.price);

      const nextProduct: Product = {
        id: maxId + 1,
        name: input.name,
        description: input.description,
        image: input.image,
        category: input.category?.trim() || "Admin Added",
        mrp: clampPrice(price * 1.25),
        discountedPrice: price,
        discountPercent: 0,
        packInfo: "custom",
      };

      return [nextProduct, ...prevProducts];
    });
  };

  const updateProduct = (id: number, input: UpdateProductInput) => {
    persistProducts((prevProducts) => {
      return prevProducts.map((product) => {
        if (product.id !== id) {
          return product;
        }

        return {
          ...product,
          name: input.name ?? product.name,
          description: input.description ?? product.description,
          image: input.image ?? product.image,
          category: input.category ?? product.category,
          discountPercent: input.discountPercent ?? product.discountPercent,
        };
      });
    });
  };

  const deleteProduct = (id: number) => {
    persistProducts((prevProducts) => prevProducts.filter((product) => product.id !== id));
  };

  const setPrice = (id: number, price: number) => {
    const normalized = clampPrice(price);
    persistProducts((prevProducts) => {
      return prevProducts.map((product) => {
        if (product.id !== id) {
          return product;
        }

        return {
          ...product,
          discountedPrice: normalized,
          mrp: clampPrice(normalized * 1.25),
        };
      });
    });
  };

  const increasePrice = (id: number, delta = 10) => {
    persistProducts((prevProducts) => {
      return prevProducts.map((product) => {
        if (product.id !== id) {
          return product;
        }

        const normalized = clampPrice(product.discountedPrice + delta);
        return {
          ...product,
          discountedPrice: normalized,
          mrp: clampPrice(normalized * 1.25),
        };
      });
    });
  };

  const decreasePrice = (id: number, delta = 10) => {
    persistProducts((prevProducts) => {
      return prevProducts.map((product) => {
        if (product.id !== id) {
          return product;
        }

        const normalized = clampPrice(product.discountedPrice - delta);
        return {
          ...product,
          discountedPrice: normalized,
          mrp: clampPrice(normalized * 1.25),
        };
      });
    });
  };

  const categories = useMemo(() => getCategories(products), [products]);

  const value: ProductsContextValue = {
    products,
    categories,
    addProduct,
    updateProduct,
    deleteProduct,
    setPrice,
    increasePrice,
    decreasePrice,
  };

  return <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>;
}

export function useProducts() {
  const context = useContext(ProductsContext);
  if (!context) {
    throw new Error("useProducts must be used within ProductsProvider");
  }

  return context;
}
