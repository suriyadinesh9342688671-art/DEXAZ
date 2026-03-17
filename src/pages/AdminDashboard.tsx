import { ChangeEvent, FormEvent, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { useAdminAuth } from "@/context/AdminAuthContext";
import { useProducts } from "@/context/ProductsContext";

type EditableFields = {
  name: string;
  description: string;
  price: string;
  offPercent: string;
};

const initialFormState = {
  name: "",
  description: "",
  price: "",
  category: "Admin Added",
  image: "",
};

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { logout } = useAdminAuth();
  const { products, addProduct, updateProduct, deleteProduct, setPrice, increasePrice, decreasePrice } = useProducts();

  const [form, setForm] = useState(initialFormState);
  const [editRowId, setEditRowId] = useState<number | null>(null);
  const [editState, setEditState] = useState<EditableFields | null>(null);
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");
  const [editError, setEditError] = useState("");
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const sortedProducts = useMemo(
    () => [...products].sort((a, b) => b.id - a.id),
    [products]
  );

  const onImageUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    setFormError("");
    setFormSuccess("");
    setIsUploadingImage(true);

    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({ ...prev, image: String(reader.result || "") }));
      setIsUploadingImage(false);
    };
    reader.onerror = () => {
      setFormError("Unable to read selected image. Please try another file.");
      setIsUploadingImage(false);
    };
    reader.readAsDataURL(file);
  };

  const onCreateProduct = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError("");
    setFormSuccess("");

    if (isUploadingImage) {
      setFormError("Image upload is still in progress. Please wait a moment.");
      return;
    }

    const name = form.name.trim();
    const description = form.description.trim();
    const price = Number(form.price);

    if (!name || !description || !form.image || !form.price) {
      setFormError("All fields are required: name, image, description, and price.");
      return;
    }

    if (!Number.isFinite(price) || price <= 0) {
      setFormError("Price must be a valid number greater than 0.");
      return;
    }

    addProduct({
      name,
      description,
      image: form.image,
      category: form.category.trim() || "Admin Added",
      price,
    });

    setForm(initialFormState);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    setFormSuccess("Product added successfully.");
  };

  const beginEdit = (id: number, payload: EditableFields) => {
    setEditRowId(id);
    setEditState(payload);
  };

  const saveEdit = (id: number) => {
    if (!editState) {
      return;
    }

    setEditError("");
    const nextName = editState.name.trim();
    const nextDescription = editState.description.trim();
    const nextPrice = Number(editState.price);
    const nextOffPercent = Number(editState.offPercent);

    if (!nextName || !nextDescription) {
      setEditError("Product name and description cannot be empty.");
      return;
    }

    if (!Number.isFinite(nextPrice) || nextPrice <= 0) {
      setEditError("Price must be a valid number greater than 0.");
      return;
    }

    if (!Number.isFinite(nextOffPercent) || nextOffPercent < 0 || nextOffPercent > 100) {
      setEditError("OFF percent must be between 0 and 100.");
      return;
    }

    updateProduct(id, {
      name: nextName,
      description: nextDescription,
      discountPercent: Number(nextOffPercent.toFixed(2)),
    });
    setPrice(id, nextPrice);

    setEditRowId(null);
    setEditState(null);
  };

  const onDeleteProduct = (id: number) => {
    setFormSuccess("");
    setEditError("");
    deleteProduct(id);
  };

  const onLogout = () => {
    logout();
    navigate("/admin/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-muted/30 px-4 py-6">
      <div className="mx-auto w-full max-w-7xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-card p-4 sm:p-6">
          <div>
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            <p className="text-sm text-muted-foreground">Manage products, pricing, and inventory list.</p>
          </div>
          <button
            onClick={onLogout}
            className="rounded-lg border px-4 py-2 text-sm font-semibold hover:bg-muted"
          >
            Logout
          </button>
        </div>

        <section className="rounded-2xl border bg-card p-4 sm:p-6">
          <h2 className="text-lg font-bold">Add New Product</h2>
          <form className="mt-4 grid gap-4 md:grid-cols-2" onSubmit={onCreateProduct}>
            <div>
              <label className="mb-1 block text-sm font-medium">Product Name</label>
              <input
                value={form.name}
                onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
                className="w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none ring-primary/30 focus:ring"
                placeholder="Enter product name"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">Category</label>
              <input
                value={form.category}
                onChange={(event) => setForm((prev) => ({ ...prev, category: event.target.value }))}
                className="w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none ring-primary/30 focus:ring"
                placeholder="Enter category"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">Product Price</label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={form.price}
                onChange={(event) => setForm((prev) => ({ ...prev, price: event.target.value }))}
                className="w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none ring-primary/30 focus:ring"
                placeholder="Enter price"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">Product Image Upload</label>
              <input
                type="file"
                accept="image/*"
                onChange={onImageUpload}
                ref={fileInputRef}
                className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
              />
              {isUploadingImage && <p className="mt-1 text-xs text-muted-foreground">Uploading image...</p>}
            </div>

            <div className="md:col-span-2">
              <label className="mb-1 block text-sm font-medium">Product Description</label>
              <textarea
                value={form.description}
                onChange={(event) => setForm((prev) => ({ ...prev, description: event.target.value }))}
                className="min-h-24 w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none ring-primary/30 focus:ring"
                placeholder="Enter description"
              />
            </div>

            {formError && (
              <div className="md:col-span-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                {formError}
              </div>
            )}

            {formSuccess && (
              <div className="md:col-span-2 rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-700">
                {formSuccess}
              </div>
            )}

            <div className="md:col-span-2">
              <button
                type="submit"
                disabled={isUploadingImage}
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
              >
                <Plus className="h-4 w-4" /> Add Product
              </button>
            </div>
          </form>
        </section>

        <section className="rounded-2xl border bg-card p-4 sm:p-6">
          <h2 className="text-lg font-bold">Product List</h2>
          {editError && (
            <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {editError}
            </div>
          )}
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[980px] text-sm">
              <thead>
                <tr className="border-b text-left text-xs uppercase tracking-wide text-muted-foreground">
                  <th className="px-3 py-3">Image</th>
                  <th className="px-3 py-3">Product Name</th>
                  <th className="px-3 py-3">Description</th>
                  <th className="px-3 py-3">Price</th>
                  <th className="px-3 py-3">Off %</th>
                  <th className="px-3 py-3">Edit</th>
                  <th className="px-3 py-3">Delete</th>
                </tr>
              </thead>
              <tbody>
                {sortedProducts.map((product) => {
                  const isEditing = editRowId === product.id;

                  return (
                    <tr key={product.id} className="border-b align-top">
                      <td className="px-3 py-3">
                        <img src={product.image} alt={product.name} className="h-14 w-14 rounded-lg border object-cover" />
                      </td>

                      <td className="px-3 py-3">
                        {isEditing ? (
                          <input
                            value={editState?.name || ""}
                            onChange={(event) =>
                              setEditState((prev) => ({
                                name: event.target.value,
                                description: prev?.description || "",
                                price: prev?.price || "0",
                                offPercent: prev?.offPercent || "0",
                              }))
                            }
                            className="w-full rounded-lg border bg-background px-2 py-1.5 text-sm"
                          />
                        ) : (
                          <p className="font-medium">{product.name}</p>
                        )}
                      </td>

                      <td className="px-3 py-3">
                        {isEditing ? (
                          <textarea
                            value={editState?.description || ""}
                            onChange={(event) =>
                              setEditState((prev) => ({
                                name: prev?.name || "",
                                description: event.target.value,
                                price: prev?.price || "0",
                                offPercent: prev?.offPercent || "0",
                              }))
                            }
                            className="min-h-16 w-full rounded-lg border bg-background px-2 py-1.5 text-sm"
                          />
                        ) : (
                          <p className="max-w-sm text-muted-foreground">{product.description}</p>
                        )}
                      </td>

                      <td className="px-3 py-3">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => decreasePrice(product.id, 10)}
                              className="rounded-md border px-2 py-1 text-xs"
                            >
                              -10
                            </button>
                            <button
                              type="button"
                              onClick={() => increasePrice(product.id, 10)}
                              className="rounded-md border px-2 py-1 text-xs"
                            >
                              +10
                            </button>
                          </div>

                          {isEditing ? (
                            <input
                              type="number"
                              min="0"
                              step="0.01"
                              value={editState?.price || ""}
                              onChange={(event) =>
                                setEditState((prev) => ({
                                  name: prev?.name || "",
                                  description: prev?.description || "",
                                  price: event.target.value,
                                  offPercent: prev?.offPercent || "0",
                                }))
                              }
                              className="w-28 rounded-lg border bg-background px-2 py-1.5 text-sm"
                            />
                          ) : (
                            <p className="font-semibold text-primary">Rs. {product.discountedPrice.toFixed(2)}</p>
                          )}
                        </div>
                      </td>

                      <td className="px-3 py-3">
                        {isEditing ? (
                          <input
                            type="number"
                            min="0"
                            max="100"
                            step="0.01"
                            value={editState?.offPercent || ""}
                            onChange={(event) =>
                              setEditState((prev) => ({
                                name: prev?.name || "",
                                description: prev?.description || "",
                                price: prev?.price || "0",
                                offPercent: event.target.value,
                              }))
                            }
                            className="w-24 rounded-lg border bg-background px-2 py-1.5 text-sm"
                          />
                        ) : (
                          <p className="font-semibold text-accent-foreground">{product.discountPercent}%</p>
                        )}
                      </td>

                      <td className="px-3 py-3">
                        {isEditing ? (
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => saveEdit(product.id)}
                              className="rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground"
                            >
                              Save
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setEditRowId(null);
                                setEditState(null);
                                setEditError("");
                              }}
                              className="rounded-md border px-3 py-1.5 text-xs"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              beginEdit(product.id, {
                                name: product.name,
                                description: product.description,
                                price: String(product.discountedPrice),
                                offPercent: String(product.discountPercent),
                              })
                            }
                            className="inline-flex items-center gap-1 rounded-md border px-3 py-1.5 text-xs"
                          >
                            <Pencil className="h-3.5 w-3.5" /> Edit
                          </button>
                        )}
                      </td>

                      <td className="px-3 py-3">
                        <button
                          type="button"
                          onClick={() => onDeleteProduct(product.id)}
                          className="inline-flex items-center gap-1 rounded-md border border-red-200 px-3 py-1.5 text-xs text-red-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" /> Delete
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
