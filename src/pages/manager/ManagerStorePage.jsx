
import { useEffect, useState } from "react";
import { Store, Save, MapPin, Phone, RefreshCw } from "../../components/ui/icons";
import toast from "react-hot-toast";

import { managerService } from "../../services/manager.service";
import { LoadingSpinner } from "../../components/ui";
import Button from "../../components/ui/Button";

const initialForm = {
  name: "",
  description: "",
  logo: "",
  contactPhone: "",
  address: {
    street: "",
    city: "",
    district: "",
    postalCode: "",
  },
};

const ManagerStorePage = () => {
  const [store, setStore] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadStore = async () => {
    try {
      const data = await managerService.getMyStore();

      setStore(data);
      setForm({
        name: data.name || "",
        description: data.description || "",
        logo: data.logo || "",
        contactPhone: data.contactPhone || "",
        address: {
          street: data.address?.street || "",
          city: data.address?.city || "",
          district: data.address?.district || "",
          postalCode: data.address?.postalCode || "",
        },
      });
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Could not load your assigned store."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStore();
  }, []);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const updateAddress = (event) => {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      address: {
        ...current.address,
        [name]: value,
      },
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.name.trim()) {
      toast.error("Store name is required.");
      return;
    }

    setSaving(true);

    try {
      const updatedStore = await managerService.updateMyStore({
        name: form.name.trim(),
        description: form.description.trim(),
        logo: form.logo.trim(),
        contactPhone: form.contactPhone.trim(),
        address: form.address,
      });

      setStore(updatedStore);
      toast.success("Store information updated successfully.");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Could not update store information."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <LoadingSpinner size="large" />;
  }

  if (!store) {
    return (
      <div className="rounded-2xl border border-gray-100 bg-white p-8 text-center">
        <Store className="mx-auto text-gray-400" size={36} />
        <h2 className="mt-3 font-bold text-gray-900">
          No active assigned store
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          Contact the administrator to check your store assignment.
        </p>
        <Button
          className="mt-5"
          variant="outline"
          leftIcon={RefreshCw}
          onClick={() => {
            setLoading(true);
            loadStore();
          }}
        >
          Refresh
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <p className="text-sm font-semibold text-brand-700">
          Store Management
        </p>
        <h1 className="mt-1 text-2xl font-extrabold text-gray-900 sm:text-3xl">
          My Store
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          View and update the information of your assigned store.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
        <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl bg-brand-50">
          {form.logo ? (
            <img
              src={form.logo}
              alt={store.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <Store size={32} className="text-brand-700" />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <h2 className="text-lg font-bold text-gray-900">
            {store.name}
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Store slug: {store.slug}
          </p>
          <span className="mt-2 inline-flex rounded-full bg-green-50 px-3 py-1 text-xs font-semibold capitalize text-green-700">
            {store.status}
          </span>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7"
      >
        <div>
          <h2 className="text-lg font-bold text-gray-900">
            Store Information
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Update your store's public information.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="space-y-2 sm:col-span-2">
            <span className="text-sm font-semibold text-gray-700">
              Store Name
            </span>
            <input
              name="name"
              value={form.name}
              onChange={updateField}
              required
              maxLength={120}
              className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
            />
          </label>

          <label className="space-y-2 sm:col-span-2">
            <span className="text-sm font-semibold text-gray-700">
              Description
            </span>
            <textarea
              name="description"
              value={form.description}
              onChange={updateField}
              rows={4}
              maxLength={1000}
              className="w-full resize-y rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
            />
          </label>

          <label className="space-y-2 sm:col-span-2">
            <span className="text-sm font-semibold text-gray-700">
              Store Logo URL
            </span>
            <input
              type="url"
              name="logo"
              value={form.logo}
              onChange={updateField}
              placeholder="https://example.com/store-logo.png"
              className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
            />
            <span className="text-xs text-gray-500">
              Provide an image URL. Store logo file upload is not available in the current backend API.
            </span>
          </label>

          <label className="space-y-2 sm:col-span-2">
            <span className="flex items-center gap-2 text-sm font-semibold text-gray-700">
              <Phone size={15} /> Contact Phone
            </span>
            <input
              name="contactPhone"
              value={form.contactPhone}
              onChange={updateField}
              maxLength={25}
              className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
            />
          </label>
        </div>

        <div className="border-t border-gray-100 pt-5">
          <h3 className="flex items-center gap-2 font-bold text-gray-900">
            <MapPin size={18} className="text-brand-700" />
            Store Address
          </h3>

          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            <label className="space-y-2 sm:col-span-2">
              <span className="text-sm font-semibold text-gray-700">
                Street
              </span>
              <input
                name="street"
                value={form.address.street}
                onChange={updateAddress}
                maxLength={200}
                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
              />
            </label>

            <label className="space-y-2">
              <span className="text-sm font-semibold text-gray-700">
                City
              </span>
              <input
                name="city"
                value={form.address.city}
                onChange={updateAddress}
                maxLength={100}
                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
              />
            </label>

            <label className="space-y-2">
              <span className="text-sm font-semibold text-gray-700">
                District
              </span>
              <input
                name="district"
                value={form.address.district}
                onChange={updateAddress}
                maxLength={100}
                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
              />
            </label>

            <label className="space-y-2">
              <span className="text-sm font-semibold text-gray-700">
                Postal Code
              </span>
              <input
                name="postalCode"
                value={form.address.postalCode}
                onChange={updateAddress}
                maxLength={20}
                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
              />
            </label>
          </div>
        </div>

        <div className="flex justify-end border-t border-gray-100 pt-5">
          <Button type="submit" loading={saving} leftIcon={Save}>
            Save Store Information
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ManagerStorePage;
