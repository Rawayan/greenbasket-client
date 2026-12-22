
import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  Search,
  Package,
  Pencil,
  Trash2,
  Upload,
  X,
  Boxes,
  AlertTriangle,
  RefreshCw,
  ImagePlus,
  Save,
} from "../../components/ui/icons";
import toast from "react-hot-toast";

import { managerService } from "../../services/manager.service";
import { LoadingSpinner } from "../../components/ui";
import Button from "../../components/ui/Button";

const emptyForm = {
  name: "",
  description: "",
  sku: "",
  categoryId: "",
  price: "",
  compareAtPrice: "",
  unit: "piece",
  stock: "0",
  lowStockThreshold: "5",
  brand: "",
  isFeatured: false,
};

const currency = (value) =>
  `৳${Number(value || 0).toLocaleString("en-BD", {
    maximumFractionDigits: 2,
  })}`;

const ManagerProductsPage = ({ inventoryOnly = false }) => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
  const [stockFilter, setStockFilter] = useState(
    inventoryOnly ? "attention" : "all"
  );

  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [selectedImages, setSelectedImages] = useState([]);
  const [stockDrafts, setStockDrafts] = useState({});

  const loadData = async () => {
    try {
      const [productData, categoryData] = await Promise.all([
        managerService.getMyProducts(),
        managerService.getCategories(),
      ]);

      setProducts(productData);
      setCategories(categoryData);
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Could not load products."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    return products.filter((product) => {
      const matchesSearch =
        !query ||
        product.name?.toLowerCase().includes(query) ||
        product.sku?.toLowerCase().includes(query) ||
        product.brand?.toLowerCase().includes(query);

      const threshold = Number(product.lowStockThreshold ?? 5);
      const stock = Number(product.stock || 0);

      let matchesStock = true;

      if (stockFilter === "low") {
        matchesStock =
          product.isActive && stock > 0 && stock <= threshold;
      } else if (stockFilter === "out") {
        matchesStock = product.isActive && stock === 0;
      } else if (stockFilter === "attention") {
        matchesStock =
          product.isActive &&
          (stock === 0 || stock <= threshold);
      } else if (stockFilter === "inactive") {
        matchesStock = !product.isActive;
      }

      return matchesSearch && matchesStock;
    });
  }, [products, search, stockFilter]);

  const openCreateModal = () => {
    setEditingProduct(null);
    setForm(emptyForm);
    setSelectedImages([]);
    setModalOpen(true);
  };

  const openEditModal = (product) => {
    setEditingProduct(product);

    setForm({
      name: product.name || "",
      description: product.description || "",
      sku: product.sku || "",
      categoryId:
        product.category?._id || product.category || "",
      price: String(product.price ?? ""),
      compareAtPrice:
        product.compareAtPrice == null
          ? ""
          : String(product.compareAtPrice),
      unit: product.unit || "piece",
      stock: String(product.stock ?? 0),
      lowStockThreshold: String(
        product.lowStockThreshold ?? 5
      ),
      brand: product.brand || "",
      isFeatured: Boolean(product.isFeatured),
    });

    setSelectedImages([]);
    setModalOpen(true);
  };

  const updateForm = (event) => {
    const { name, value, type, checked } = event.target;

    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleImageSelection = (event) => {
    const files = Array.from(event.target.files || []);

    if (files.length > 8) {
      toast.error("You can select a maximum of 8 images.");
      event.target.value = "";
      return;
    }

    const invalidFile = files.find(
      (file) =>
        !["image/jpeg", "image/png", "image/webp", "image/avif"].includes(
          file.type
        ) || file.size > 5 * 1024 * 1024
    );

    if (invalidFile) {
      toast.error(
        "Use JPEG, PNG, WEBP or AVIF images. Maximum size is 5 MB per image."
      );
      event.target.value = "";
      return;
    }

    setSelectedImages(files);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.categoryId) {
      toast.error("Please select a category.");
      return;
    }

    const price = Number(form.price);
    const compareAtPrice =
      form.compareAtPrice === ""
        ? null
        : Number(form.compareAtPrice);

    if (!Number.isFinite(price) || price < 0) {
      toast.error("Enter a valid product price.");
      return;
    }

    if (
      compareAtPrice !== null &&
      (!Number.isFinite(compareAtPrice) ||
        compareAtPrice <= price)
    ) {
      toast.error(
        "Compare-at price must be greater than selling price."
      );
      return;
    }

    const payload = {
      name: form.name.trim(),
      description: form.description.trim(),
      sku: form.sku.trim(),
      categoryId: form.categoryId,
      price,
      compareAtPrice,
      unit: form.unit.trim() || "piece",
      stock: Number(form.stock),
      lowStockThreshold: Number(form.lowStockThreshold),
      brand: form.brand.trim(),
      isFeatured: Boolean(form.isFeatured),
    };

    if (
      !Number.isInteger(payload.stock) ||
      payload.stock < 0 ||
      !Number.isInteger(payload.lowStockThreshold) ||
      payload.lowStockThreshold < 0
    ) {
      toast.error("Stock and low-stock threshold must be whole numbers.");
      return;
    }

    setSaving(true);

    try {
      let savedProduct;

      if (editingProduct) {
        savedProduct = await managerService.updateProduct(
          editingProduct._id,
          payload
        );
      } else {
        savedProduct = await managerService.createProduct(payload);
      }

      if (selectedImages.length > 0) {
        const currentImageCount = editingProduct
          ? (editingProduct.images || []).length
          : 0;

        if (currentImageCount + selectedImages.length > 8) {
          toast.error(
            "A product can have a maximum of 8 images. Product details were saved, but images were not uploaded."
          );
        } else {
          try {
            await managerService.uploadProductImages(
              savedProduct._id,
              selectedImages
            );
          } catch (imageError) {
            toast.error(
              imageError.response?.data?.message ||
                "Product saved, but image upload failed."
            );
          }
        }
      }

      if (editingProduct) {
        toast.success("Product updated successfully.");
      } else {
        toast.success("Product created successfully.");
      }

      setModalOpen(false);
      setEditingProduct(null);
      setSelectedImages([]);
      await loadData();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Could not save product."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDeactivate = async (product) => {
    const confirmed = window.confirm(
      `Deactivate "${product.name}"?`
    );

    if (!confirmed) return;

    try {
      await managerService.deleteProduct(product._id);
      toast.success("Product deactivated.");
      await loadData();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Could not deactivate product."
      );
    }
  };

  const saveStock = async (product) => {
    const rawValue = stockDrafts[product._id];

    if (rawValue === undefined) return;

    const stock = Number(rawValue);

    if (!Number.isInteger(stock) || stock < 0) {
      toast.error("Stock must be a non-negative whole number.");
      return;
    }

    try {
      await managerService.updateProduct(product._id, { stock });

      setStockDrafts((current) => {
        const next = { ...current };
        delete next[product._id];
        return next;
      });

      toast.success("Inventory updated.");
      await loadData();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Could not update inventory."
      );
    }
  };

  const removeImage = async (product, imageUrl) => {
    try {
      await managerService.removeProductImage(
        product._id,
        imageUrl
      );

      toast.success("Product image removed.");
      await loadData();

      setEditingProduct((current) =>
        current?._id === product._id
          ? {
              ...current,
              images: current.images.filter(
                (image) => image !== imageUrl
              ),
            }
          : current
      );
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Could not remove image."
      );
    }
  };

  if (loading) {
    return <LoadingSpinner size="large" />;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-brand-700">
            Store Management
          </p>
          <h1 className="mt-1 text-2xl font-extrabold text-gray-900 sm:text-3xl">
            {inventoryOnly ? "Inventory Management" : "My Products"}
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            {inventoryOnly
              ? "Monitor stock levels and update product inventory."
              : "Create, update and manage products in your assigned store."}
          </p>
        </div>

        {!inventoryOnly && (
          <Button leftIcon={Plus} onClick={openCreateModal}>
            Add Product
          </Button>
        )}
      </div>

      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Total Products</p>
          <p className="mt-2 text-2xl font-extrabold text-gray-900">
            {products.length}
          </p>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Low Stock</p>
          <p className="mt-2 text-2xl font-extrabold text-amber-600">
            {
              products.filter(
                (product) =>
                  product.isActive &&
                  Number(product.stock) > 0 &&
                  Number(product.stock) <=
                    Number(product.lowStockThreshold ?? 5)
              ).length
            }
          </p>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Out of Stock</p>
          <p className="mt-2 text-2xl font-extrabold text-red-600">
            {
              products.filter(
                (product) =>
                  product.isActive && Number(product.stock) === 0
              ).length
            }
          </p>
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-gray-100 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div className="relative min-w-0 flex-1 sm:max-w-sm">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search name, SKU or brand..."
              className="w-full rounded-xl border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
            />
          </div>

          <select
            value={stockFilter}
            onChange={(event) => setStockFilter(event.target.value)}
            className="rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-brand-500"
          >
            <option value="all">All products</option>
            <option value="low">Low stock</option>
            <option value="out">Out of stock</option>
            <option value="attention">Needs attention</option>
            <option value="inactive">Inactive products</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-5 py-4">Product</th>
                <th className="px-5 py-4">Category</th>
                <th className="px-5 py-4">Price</th>
                <th className="px-5 py-4">Stock</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredProducts.map((product) => {
                const stock = Number(product.stock || 0);
                const threshold = Number(
                  product.lowStockThreshold ?? 5
                );

                const lowStock =
                  product.isActive &&
                  stock > 0 &&
                  stock <= threshold;

                const outOfStock =
                  product.isActive && stock === 0;

                return (
                  <tr key={product._id}>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        {product.images?.[0] ? (
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="h-12 w-12 rounded-xl object-cover"
                          />
                        ) : (
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 text-gray-400">
                            <Package size={20} />
                          </div>
                        )}

                        <div className="min-w-0">
                          <p className="max-w-56 truncate font-semibold text-gray-900">
                            {product.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            SKU: {product.sku}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {product.category?.name || "—"}
                    </td>

                    <td className="px-5 py-4 font-semibold text-gray-800">
                      {currency(product.price)}
                    </td>

                    <td className="px-5 py-4">
                      {inventoryOnly ? (
                        <div className="flex items-center gap-2">
                          <input
                            type="number"
                            min="0"
                            step="1"
                            value={
                              stockDrafts[product._id] ??
                              String(product.stock)
                            }
                            onChange={(event) =>
                              setStockDrafts((current) => ({
                                ...current,
                                [product._id]: event.target.value,
                              }))
                            }
                            className="w-20 rounded-lg border border-gray-200 px-2 py-2 text-sm outline-none focus:border-brand-500"
                          />
                          <button
                            type="button"
                            onClick={() => saveStock(product)}
                            disabled={
                              stockDrafts[product._id] === undefined
                            }
                            title="Save stock"
                            className="rounded-lg bg-brand-50 p-2 text-brand-700 disabled:opacity-40"
                          >
                            <Save size={16} />
                          </button>
                        </div>
                      ) : (
                        <div>
                          <p className="font-semibold text-gray-800">
                            {stock} {product.unit || "piece"}
                          </p>
                          {lowStock && (
                            <span className="text-xs font-medium text-amber-600">
                              Low stock
                            </span>
                          )}
                          {outOfStock && (
                            <span className="text-xs font-medium text-red-600">
                              Out of stock
                            </span>
                          )}
                        </div>
                      )}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                          product.isActive
                            ? "bg-green-50 text-green-700"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {product.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => openEditModal(product)}
                          title="Edit product"
                          className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:border-brand-300 hover:text-brand-700"
                        >
                          <Pencil size={16} />
                        </button>

                        {product.isActive && (
                          <button
                            type="button"
                            onClick={() => handleDeactivate(product)}
                            title="Deactivate product"
                            className="rounded-lg border border-red-100 p-2 text-red-600 hover:bg-red-50"
                          >
                            <Trash2 size={16} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}

              {filteredProducts.length === 0 && (
                <tr>
                  <td
                    colSpan="6"
                    className="px-5 py-12 text-center"
                  >
                    <Boxes
                      size={32}
                      className="mx-auto text-gray-300"
                    />
                    <p className="mt-3 font-semibold text-gray-700">
                      No products found
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      Change the search or filter to see products.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {modalOpen && (
        <div className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto bg-black/50 p-3 py-8 sm:p-6">
          <div className="my-auto w-full max-w-3xl rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4 sm:px-7">
              <div>
                <h2 className="text-lg font-extrabold text-gray-900">
                  {editingProduct ? "Edit Product" : "Add New Product"}
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  Product information and inventory details
                </p>
              </div>

              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                aria-label="Close product form"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 p-5 sm:p-7">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-2 sm:col-span-2">
                  <span className="text-sm font-semibold text-gray-700">
                    Product Name
                  </span>
                  <input
                    name="name"
                    value={form.name}
                    onChange={updateForm}
                    required
                    minLength={2}
                    maxLength={160}
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-brand-500"
                  />
                </label>

                <label className="space-y-2 sm:col-span-2">
                  <span className="text-sm font-semibold text-gray-700">
                    Description
                  </span>
                  <textarea
                    name="description"
                    value={form.description}
                    onChange={updateForm}
                    required
                    minLength={10}
                    maxLength={3000}
                    rows={3}
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-brand-500"
                  />
                </label>

                <label className="space-y-2">
                  <span className="text-sm font-semibold text-gray-700">
                    SKU
                  </span>
                  <input
                    name="sku"
                    value={form.sku}
                    onChange={updateForm}
                    required
                    maxLength={60}
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-brand-500"
                  />
                </label>

                <label className="space-y-2">
                  <span className="text-sm font-semibold text-gray-700">
                    Category
                  </span>
                  <select
                    name="categoryId"
                    value={form.categoryId}
                    onChange={updateForm}
                    required
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-brand-500"
                  >
                    <option value="">Select category</option>
                    {categories.map((category) => (
                      <option
                        key={category._id}
                        value={category._id}
                      >
                        {category.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="space-y-2">
                  <span className="text-sm font-semibold text-gray-700">
                    Selling Price (BDT)
                  </span>
                  <input
                    type="number"
                    name="price"
                    value={form.price}
                    onChange={updateForm}
                    required
                    min="0"
                    step="0.01"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-brand-500"
                  />
                </label>

                <label className="space-y-2">
                  <span className="text-sm font-semibold text-gray-700">
                    Compare-at Price (Optional)
                  </span>
                  <input
                    type="number"
                    name="compareAtPrice"
                    value={form.compareAtPrice}
                    onChange={updateForm}
                    min="0"
                    step="0.01"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-brand-500"
                  />
                </label>

                <label className="space-y-2">
                  <span className="text-sm font-semibold text-gray-700">
                    Stock Quantity
                  </span>
                  <input
                    type="number"
                    name="stock"
                    value={form.stock}
                    onChange={updateForm}
                    required
                    min="0"
                    step="1"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-brand-500"
                  />
                </label>

                <label className="space-y-2">
                  <span className="text-sm font-semibold text-gray-700">
                    Low Stock Threshold
                  </span>
                  <input
                    type="number"
                    name="lowStockThreshold"
                    value={form.lowStockThreshold}
                    onChange={updateForm}
                    min="0"
                    step="1"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-brand-500"
                  />
                </label>

                <label className="space-y-2">
                  <span className="text-sm font-semibold text-gray-700">
                    Unit
                  </span>
                  <input
                    name="unit"
                    value={form.unit}
                    onChange={updateForm}
                    maxLength={40}
                    placeholder="piece, kg, liter..."
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-brand-500"
                  />
                </label>

                <label className="space-y-2">
                  <span className="text-sm font-semibold text-gray-700">
                    Brand
                  </span>
                  <input
                    name="brand"
                    value={form.brand}
                    onChange={updateForm}
                    maxLength={100}
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-brand-500"
                  />
                </label>

                <label className="flex items-center gap-3 rounded-xl border border-gray-200 p-4 sm:col-span-2">
                  <input
                    type="checkbox"
                    name="isFeatured"
                    checked={form.isFeatured}
                    onChange={updateForm}
                    className="h-4 w-4 accent-green-700"
                  />
                  <span className="text-sm font-semibold text-gray-700">
                    Mark as featured product
                  </span>
                </label>
              </div>

              {editingProduct?.images?.length > 0 && (
                <div>
                  <h3 className="mb-3 text-sm font-bold text-gray-800">
                    Current Images
                  </h3>

                  <div className="flex flex-wrap gap-3">
                    {editingProduct.images.map((image) => (
                      <div
                        key={image}
                        className="relative h-20 w-20 overflow-hidden rounded-xl border border-gray-200"
                      >
                        <img
                          src={image}
                          alt="Product"
                          className="h-full w-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            removeImage(editingProduct, image)
                          }
                          className="absolute right-1 top-1 rounded-full bg-white/90 p-1 text-red-600 shadow"
                          title="Remove image"
                        >
                          <X size={13} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-200 px-4 py-6 text-center hover:border-brand-400 hover:bg-brand-50/50">
                  <ImagePlus
                    size={25}
                    className="text-brand-700"
                  />
                  <span className="mt-2 text-sm font-semibold text-gray-800">
                    Select product images
                  </span>
                  <span className="mt-1 text-xs text-gray-500">
                    JPEG, PNG, WEBP or AVIF · Maximum 5 MB each
                  </span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/avif"
                    multiple
                    onChange={handleImageSelection}
                    className="hidden"
                  />
                </label>

                {selectedImages.length > 0 && (
                  <p className="mt-2 text-xs font-medium text-brand-700">
                    {selectedImages.length} image(s) selected
                  </p>
                )}
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setModalOpen(false)}
                >
                  Cancel
                </Button>

                <Button
                  type="submit"
                  loading={saving}
                  leftIcon={editingProduct ? Save : Upload}
                >
                  {editingProduct ? "Save Changes" : "Create Product"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManagerProductsPage;
