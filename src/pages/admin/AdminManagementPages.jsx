import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Plus,
  RefreshCw,
  Pencil,
  Power,
  X,
  ChevronLeft,
  ChevronRight,
  Users,
  Store,
  Tags,
  Package,
  ShoppingBag,
  Wallet,
  CreditCard,
} from "../../components/ui/icons";
import toast from "react-hot-toast";

import { adminService } from "../../services/admin.service";
import Button from "../../components/ui/Button";
import Badge from "../../components/ui/Badge";
import LoadingSpinner from "../../components/ui/LoadingSpinner";
import AdminStatCard from "../../components/admin/AdminStatCard";

const currency = (amount) =>
  new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 2,
  }).format(Number(amount || 0));

const getError = (error, fallback) =>
  error.response?.data?.message || error.message || fallback;

const statusVariant = (status) => {
  const variants = {
    active: "success",
    paid: "success",
    delivered: "success",
    pending: "warning",
    unpaid: "warning",
    confirmed: "info",
    processing: "info",
    shipped: "primary",
    suspended: "danger",
    inactive: "danger",
    cancelled: "danger",
    failed: "danger",
    refunded: "neutral",
  };

  return variants[String(status || "").toLowerCase()] || "neutral";
};

const StatusBadge = ({ status }) => (
  <Badge variant={statusVariant(status)}>
    {status || "Unknown"}
  </Badge>
);

const PageHeader = ({
  eyebrow,
  title,
  description,
  action,
  onAction,
  actionLabel = "Add New",
}) => (
  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
    <div>
      <p className="text-xs font-bold uppercase tracking-wider text-brand-700">
        {eyebrow}
      </p>
      <h1 className="mt-1 text-2xl font-extrabold text-gray-900">
        {title}
      </h1>
      <p className="mt-2 text-sm text-gray-500">
        {description}
      </p>
    </div>

    <div className="flex flex-wrap gap-2">
      <Button
        variant="outline"
        size="sm"
        leftIcon={RefreshCw}
        onClick={action}
      >
        Refresh
      </Button>

      {onAction && (
        <Button size="sm" leftIcon={Plus} onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  </div>
);

const SearchBox = ({ value, onChange, placeholder }) => (
  <div className="relative w-full sm:max-w-sm">
    <Search
      size={18}
      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
    />
    <input
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder || "Search..."}
      className="min-h-11 w-full rounded-xl border border-gray-200 bg-white pl-10 pr-4 text-sm outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
    />
  </div>
);

const TableShell = ({ children, minWidth = "700px" }) => (
  <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
    <div className="overflow-x-auto">
      <table
        className="w-full text-left text-sm"
        style={{ minWidth }}
      >
        {children}
      </table>
    </div>
  </div>
);

const TableHead = ({ children }) => (
  <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
    {children}
  </thead>
);

const TableCell = ({ children, className = "" }) => (
  <td className={`px-4 py-4 ${className}`}>{children}</td>
);

const EmptyRow = ({ colSpan, children = "No records found." }) => (
  <tr>
    <td
      colSpan={colSpan}
      className="px-5 py-12 text-center text-sm text-gray-500"
    >
      {children}
    </td>
  </tr>
);

const Modal = ({ title, onClose, children, wide = false }) => (
  <div className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-gray-950/50 p-4">
    <div
      className={[
        "my-auto w-full rounded-2xl bg-white shadow-2xl",
        wide ? "max-w-2xl" : "max-w-lg",
      ].join(" ")}
    >
      <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
        <h2 className="text-lg font-bold text-gray-900">{title}</h2>
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
          aria-label="Close dialog"
        >
          <X size={19} />
        </button>
      </div>

      <div className="max-h-[75vh] overflow-y-auto p-5">
        {children}
      </div>
    </div>
  </div>
);

const FormField = ({
  label,
  value,
  onChange,
  type = "text",
  required = false,
  placeholder = "",
  min,
  step,
  options,
  textarea = false,
}) => (
  <label className="block">
    <span className="mb-1.5 block text-sm font-semibold text-gray-700">
      {label}
      {required && <span className="text-red-500"> *</span>}
    </span>

    {options ? (
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        required={required}
        className="min-h-11 w-full rounded-xl border border-gray-200 bg-white px-3 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    ) : textarea ? (
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        required={required}
        placeholder={placeholder}
        rows={3}
        className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
      />
    ) : (
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        required={required}
        placeholder={placeholder}
        min={min}
        step={step}
        className="min-h-11 w-full rounded-xl border border-gray-200 px-3 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
      />
    )}
  </label>
);

const Pagination = ({
  page,
  totalPages,
  onChange,
}) => {
  if (!totalPages || totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-between gap-3 rounded-b-2xl border border-t-0 border-gray-100 bg-white px-4 py-3">
      <p className="text-xs text-gray-500">
        Page {page} of {totalPages}
      </p>

      <div className="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          disabled={page <= 1}
          onClick={() => onChange(page - 1)}
        >
          <ChevronLeft size={16} />
          Previous
        </Button>

        <Button
          variant="outline"
          size="sm"
          disabled={page >= totalPages}
          onClick={() => onChange(page + 1)}
        >
          Next
          <ChevronRight size={16} />
        </Button>
      </div>
    </div>
  );
};

/* =========================================================
   USER MANAGEMENT
========================================================= */

export const AdminUsersPage = () => {
  const [users, setUsers] = useState([]);
  const [pagination, setPagination] = useState({});
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);

  const loadUsers = async () => {
    try {
      setLoading(true);

      const result = await adminService.getUsers({
        page,
        limit: 10,
        search: search.trim() || undefined,
        role: role || undefined,
        status: status || undefined,
      });

      setUsers(result.users || []);
      setPagination(result.pagination || {});
    } catch (error) {
      toast.error(getError(error, "Could not load users."));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, [page, role, status]);

  const handleSearch = (event) => {
    event.preventDefault();
    setPage(1);
    loadUsers();
  };

  const changeRole = async (user, nextRole) => {
    if (user.role === nextRole) return;

    try {
      await adminService.updateUserRole(user._id, nextRole);
      toast.success("User role updated.");
      loadUsers();
    } catch (error) {
      toast.error(getError(error, "Could not update user role."));
    }
  };

  const toggleStatus = async (user) => {
    const nextStatus = !user.isActive;

    if (
      !window.confirm(
        `${nextStatus ? "Activate" : "Deactivate"} ${user.name}'s account?`
      )
    ) {
      return;
    }

    try {
      await adminService.updateUserStatus(user._id, nextStatus);
      toast.success("User status updated.");
      loadUsers();
    } catch (error) {
      toast.error(getError(error, "Could not update user status."));
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Administration"
        title="User Management"
        description="View registered users and manage roles and account status."
        action={loadUsers}
      />

      <div className="flex flex-col gap-3 rounded-2xl border border-gray-100 bg-white p-4 sm:flex-row sm:items-center">
        <form onSubmit={handleSearch} className="flex-1">
          <SearchBox
            value={search}
            onChange={setSearch}
            placeholder="Search name, email or phone..."
          />
        </form>

        <select
          value={role}
          onChange={(event) => {
            setRole(event.target.value);
            setPage(1);
          }}
          className="min-h-11 rounded-xl border border-gray-200 bg-white px-3 text-sm"
        >
          <option value="">All roles</option>
          <option value="admin">Admin</option>
          <option value="manager">Manager</option>
          <option value="customer">Customer</option>
        </select>

        <select
          value={status}
          onChange={(event) => {
            setStatus(event.target.value);
            setPage(1);
          }}
          className="min-h-11 rounded-xl border border-gray-200 bg-white px-3 text-sm"
        >
          <option value="">All statuses</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>

        <Button size="sm" onClick={handleSearch}>
          Search
        </Button>
      </div>

      {loading ? (
        <LoadingSpinner label="Loading users..." />
      ) : (
        <>
          <TableShell minWidth="900px">
            <TableHead>
              <tr>
                <th className="px-4 py-3">User</th>
                <th className="px-4 py-3">Phone</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Joined</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </TableHead>

            <tbody className="divide-y divide-gray-100">
              {users.map((user) => (
                <tr key={user._id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-brand-50 font-bold text-brand-700">
                        {user.avatar ? (
                          <img
                            src={user.avatar}
                            alt={user.name}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          user.name?.charAt(0)?.toUpperCase()
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-gray-800">
                          {user.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          {user.email}
                        </p>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell>{user.phone || "—"}</TableCell>

                  <TableCell>
                    <select
                      value={user.role}
                      onChange={(event) =>
                        changeRole(user, event.target.value)
                      }
                      className="rounded-lg border border-gray-200 bg-white px-2 py-2 text-xs font-semibold"
                    >
                      <option value="admin">Admin</option>
                      <option value="manager">Manager</option>
                      <option value="customer">Customer</option>
                    </select>
                  </TableCell>

                  <TableCell>
                    <StatusBadge
                      status={user.isActive ? "active" : "inactive"}
                    />
                  </TableCell>

                  <TableCell>
                    {user.createdAt
                      ? new Date(user.createdAt).toLocaleDateString()
                      : "—"}
                  </TableCell>

                  <TableCell>
                    <Button
                      size="sm"
                      variant={user.isActive ? "danger" : "outline"}
                      onClick={() => toggleStatus(user)}
                    >
                      <Power size={14} />
                      {user.isActive ? "Deactivate" : "Activate"}
                    </Button>
                  </TableCell>
                </tr>
              ))}

              {users.length === 0 && <EmptyRow colSpan={6} />}
            </tbody>
          </TableShell>

          <Pagination
            page={pagination.currentPage || page}
            totalPages={pagination.totalPages || 1}
            onChange={setPage}
          />
        </>
      )}
    </div>
  );
};

/* =========================================================
   STORE MANAGEMENT
========================================================= */

const emptyStoreForm = {
  name: "",
  description: "",
  managerId: "",
  logo: "",
  contactPhone: "",
  street: "",
  city: "",
  district: "",
  postalCode: "",
};

export const AdminStoresPage = () => {
  const [stores, setStores] = useState([]);
  const [managers, setManagers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(emptyStoreForm);
  const [saving, setSaving] = useState(false);
  const [editingStore, setEditingStore] = useState(null);

  const loadData = async () => {
    try {
      setLoading(true);

      const [storeResult, userResult] = await Promise.all([
        adminService.getStores({ page: 1, limit: 100 }),
        adminService.getUsers({
          page: 1,
          limit: 100,
          role: "manager",
          status: "active",
        }),
      ]);

      setStores(storeResult.stores || []);
      setManagers(userResult.users || []);
    } catch (error) {
      toast.error(getError(error, "Could not load stores."));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const filteredStores = useMemo(() => {
    const term = search.toLowerCase().trim();

    if (!term) return stores;

    return stores.filter((store) =>
      [
        store.name,
        store.slug,
        store.manager?.name,
        store.manager?.email,
      ]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(term))
    );
  }, [stores, search]);

  const openCreate = () => {
    setEditingStore(null);
    setForm(emptyStoreForm);
    setModalOpen(true);
  };

  const openEdit = (store) => {
    setEditingStore(store);
    setForm({
      name: store.name || "",
      description: store.description || "",
      managerId: store.manager?._id || "",
      logo: store.logo || "",
      contactPhone: store.contactPhone || "",
      street: store.address?.street || "",
      city: store.address?.city || "",
      district: store.address?.district || "",
      postalCode: store.address?.postalCode || "",
    });
    setModalOpen(true);
  };

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const submitStore = async (event) => {
    event.preventDefault();

    try {
      setSaving(true);

      if (editingStore) {
        const payload = {
          name: form.name,
          description: form.description,
          logo: form.logo,
          contactPhone: form.contactPhone,
          address: {
            street: form.street,
            city: form.city,
            district: form.district,
            postalCode: form.postalCode,
          },
        };

        await adminService.updateStore(editingStore._id, payload);

        if (
          form.managerId &&
          form.managerId !== editingStore.manager?._id
        ) {
          await adminService.assignStoreManager(
            editingStore._id,
            form.managerId
          );
        }

        toast.success("Store updated successfully.");
      } else {
        if (!form.managerId) {
          toast.error("Please select a store manager.");
          return;
        }

        await adminService.createStore({
          name: form.name,
          description: form.description,
          managerId: form.managerId,
          logo: form.logo,
          contactPhone: form.contactPhone,
          address: {
            street: form.street,
            city: form.city,
            district: form.district,
            postalCode: form.postalCode,
          },
        });

        toast.success("Store created successfully.");
      }

      setModalOpen(false);
      loadData();
    } catch (error) {
      toast.error(getError(error, "Could not save store."));
    } finally {
      setSaving(false);
    }
  };

  const toggleStore = async (store) => {
  const managerId = store.manager?._id;

  if (!managerId) {
    toast.error("This store has no assigned manager.");
    return;
  }

  const nextActive = !store.manager?.isActive;

  if (
    !window.confirm(
      `${nextActive ? "Activate" : "Deactivate"} ${store.name} and its manager?`
    )
  ) {
    return;
  }

  try {
    await adminService.updateManagerStatus(managerId, nextActive);
    toast.success("Store and manager status updated.");
    loadData();
  } catch (error) {
    toast.error(getError(error, "Could not update store status."));
  }
};

  if (loading) {
    return <LoadingSpinner label="Loading stores..." />;
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Administration"
        title="Store Management"
        description="Create stores, assign managers and manage store availability."
        action={loadData}
        onAction={openCreate}
        actionLabel="Create Store"
      />

      <div className="rounded-2xl border border-gray-100 bg-white p-4">
        <SearchBox
          value={search}
          onChange={setSearch}
          placeholder="Search store or manager..."
        />
      </div>

      <TableShell minWidth="850px">
        <TableHead>
          <tr>
            <th className="px-4 py-3">Store</th>
            <th className="px-4 py-3">Manager</th>
            <th className="px-4 py-3">Contact</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Actions</th>
          </tr>
        </TableHead>

        <tbody className="divide-y divide-gray-100">
          {filteredStores.map((store) => (
            <tr key={store._id}>
              <TableCell>
                <div className="flex items-center gap-3">
                  {store.logo ? (
                    <img
                      src={store.logo}
                      alt={store.name}
                      className="h-10 w-10 rounded-lg object-cover"
                    />
                  ) : (
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                      <Store size={18} />
                    </div>
                  )}

                  <div>
                    <p className="font-semibold text-gray-800">
                      {store.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {store.slug}
                    </p>
                  </div>
                </div>
              </TableCell>

              <TableCell>
                <p className="font-medium text-gray-800">
                  {store.manager?.name || "Not assigned"}
                </p>
                <p className="text-xs text-gray-500">
                  {store.manager?.email || ""}
                </p>
              </TableCell>

              <TableCell>{store.contactPhone || "—"}</TableCell>

              <TableCell>
                <StatusBadge
                  status={
                    store.isActive ? store.status : "suspended"
                  }
                />
              </TableCell>

              <TableCell>
                <div className="flex flex-wrap gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => openEdit(store)}
                  >
                    <Pencil size={14} />
                    Edit
                  </Button>

                  <Button
                    size="sm"
                    variant={store.isActive ? "danger" : "outline"}
                    onClick={() => toggleStore(store)}
                  >
                    <Power size={14} />
                    {store.isActive ? "Disable" : "Enable"}
                  </Button>
                </div>
              </TableCell>
            </tr>
          ))}

          {filteredStores.length === 0 && <EmptyRow colSpan={5} />}
        </tbody>
      </TableShell>

      {modalOpen && (
        <Modal
          title={editingStore ? "Edit Store" : "Create Store"}
          onClose={() => setModalOpen(false)}
          wide
        >
          <form onSubmit={submitStore} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                label="Store name"
                value={form.name}
                onChange={(value) => updateField("name", value)}
                required
              />

              <FormField
                label="Contact phone"
                value={form.contactPhone}
                onChange={(value) =>
                  updateField("contactPhone", value)
                }
              />

              <FormField
                label="Logo URL"
                value={form.logo}
                onChange={(value) => updateField("logo", value)}
                placeholder="https://..."
              />

              <FormField
                label="Store manager"
                value={form.managerId}
                onChange={(value) => updateField("managerId", value)}
                required={!editingStore}
                options={[
                  { value: "", label: "Select manager" },
                  ...managers.map((manager) => ({
                    value: manager._id,
                    label: `${manager.name} (${manager.email})`,
                  })),
                ]}
              />
            </div>

            <FormField
              label="Description"
              value={form.description}
              onChange={(value) =>
                updateField("description", value)
              }
              textarea
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                label="Street"
                value={form.street}
                onChange={(value) => updateField("street", value)}
              />
              <FormField
                label="City"
                value={form.city}
                onChange={(value) => updateField("city", value)}
              />
              <FormField
                label="District"
                value={form.district}
                onChange={(value) => updateField("district", value)}
              />
              <FormField
                label="Postal code"
                value={form.postalCode}
                onChange={(value) =>
                  updateField("postalCode", value)
                }
              />
            </div>

            <div className="flex justify-end gap-2 pt-3">
              <Button
                variant="outline"
                onClick={() => setModalOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" loading={saving}>
                {editingStore ? "Save Changes" : "Create Store"}
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};

/* =========================================================
   CATEGORY MANAGEMENT
========================================================= */

const emptyCategoryForm = {
  name: "",
  description: "",
  image: "",
  displayOrder: "0",
};

export const AdminCategoriesPage = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [form, setForm] = useState(emptyCategoryForm);
  const [saving, setSaving] = useState(false);

  const loadCategories = async () => {
    try {
      setLoading(true);
      const result = await adminService.getCategories();
      setCategories(result.categories || []);
    } catch (error) {
      toast.error(getError(error, "Could not load categories."));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const filtered = categories.filter((category) =>
    category.name?.toLowerCase().includes(search.toLowerCase())
  );

  const openCreate = () => {
    setEditingCategory(null);
    setForm(emptyCategoryForm);
    setModalOpen(true);
  };

  const openEdit = (category) => {
    setEditingCategory(category);
    setForm({
      name: category.name || "",
      description: category.description || "",
      image: category.image || "",
      displayOrder: String(category.displayOrder ?? 0),
    });
    setModalOpen(true);
  };

  const submitCategory = async (event) => {
    event.preventDefault();

    const payload = {
      name: form.name.trim(),
      description: form.description,
      image: form.image,
      displayOrder: Number(form.displayOrder || 0),
    };

    try {
      setSaving(true);

      if (editingCategory) {
        await adminService.updateCategory(
          editingCategory._id,
          payload
        );
        toast.success("Category updated.");
      } else {
        await adminService.createCategory(payload);
        toast.success("Category created.");
      }

      setModalOpen(false);
      loadCategories();
    } catch (error) {
      toast.error(getError(error, "Could not save category."));
    } finally {
      setSaving(false);
    }
  };

  const toggleCategory = async (category) => {
    try {
      if (category.isActive) {
        await adminService.deactivateCategory(category._id);
      } else {
        await adminService.activateCategory(category._id);
      }

      toast.success("Category status updated.");
      loadCategories();
    } catch (error) {
      toast.error(getError(error, "Could not update category."));
    }
  };

  if (loading) {
    return <LoadingSpinner label="Loading categories..." />;
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Administration"
        title="Category Management"
        description="Create and organize product categories."
        action={loadCategories}
        onAction={openCreate}
        actionLabel="Add Category"
      />

      <div className="rounded-2xl border border-gray-100 bg-white p-4">
        <SearchBox
          value={search}
          onChange={setSearch}
          placeholder="Search categories..."
        />
      </div>

      <TableShell minWidth="750px">
        <TableHead>
          <tr>
            <th className="px-4 py-3">Category</th>
            <th className="px-4 py-3">Slug</th>
            <th className="px-4 py-3">Display Order</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Actions</th>
          </tr>
        </TableHead>

        <tbody className="divide-y divide-gray-100">
          {filtered.map((category) => (
            <tr key={category._id}>
              <TableCell>
                <div className="flex items-center gap-3">
                  {category.image ? (
                    <img
                      src={category.image}
                      alt={category.name}
                      className="h-10 w-10 rounded-lg object-cover"
                    />
                  ) : (
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                      <Tags size={18} />
                    </div>
                  )}
                  <span className="font-semibold text-gray-800">
                    {category.name}
                  </span>
                </div>
              </TableCell>

              <TableCell>{category.slug}</TableCell>
              <TableCell>{category.displayOrder ?? 0}</TableCell>

              <TableCell>
                <StatusBadge
                  status={category.isActive ? "active" : "inactive"}
                />
              </TableCell>

              <TableCell>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => openEdit(category)}
                  >
                    <Pencil size={14} />
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant={category.isActive ? "danger" : "outline"}
                    onClick={() => toggleCategory(category)}
                  >
                    <Power size={14} />
                    {category.isActive ? "Disable" : "Enable"}
                  </Button>
                </div>
              </TableCell>
            </tr>
          ))}

          {filtered.length === 0 && <EmptyRow colSpan={5} />}
        </tbody>
      </TableShell>

      {modalOpen && (
        <Modal
          title={editingCategory ? "Edit Category" : "Add Category"}
          onClose={() => setModalOpen(false)}
        >
          <form onSubmit={submitCategory} className="space-y-4">
            <FormField
              label="Category name"
              value={form.name}
              onChange={(value) =>
                setForm((current) => ({ ...current, name: value }))
              }
              required
            />

            <FormField
              label="Description"
              value={form.description}
              onChange={(value) =>
                setForm((current) => ({
                  ...current,
                  description: value,
                }))
              }
              textarea
            />

            <FormField
              label="Image URL"
              value={form.image}
              onChange={(value) =>
                setForm((current) => ({ ...current, image: value }))
              }
              placeholder="https://..."
            />

            <FormField
              label="Display order"
              type="number"
              min="0"
              value={form.displayOrder}
              onChange={(value) =>
                setForm((current) => ({
                  ...current,
                  displayOrder: value,
                }))
              }
            />

            <div className="flex justify-end gap-2 pt-2">
              <Button
                variant="outline"
                onClick={() => setModalOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" loading={saving}>
                Save Category
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};

/* =========================================================
   PRODUCT MANAGEMENT
========================================================= */

const emptyProductForm = {
  name: "",
  description: "",
  sku: "",
  storeId: "",
  categoryId: "",
  price: "",
  compareAtPrice: "",
  unit: "piece",
  stock: "0",
  lowStockThreshold: "5",
  brand: "",
  isFeatured: false,
};

const PRODUCT_IMAGE_MAX_COUNT = 8;
const PRODUCT_IMAGE_MAX_SIZE = 5 * 1024 * 1024;
const PRODUCT_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
];

export const AdminProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [stores, setStores] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [form, setForm] = useState(emptyProductForm);
  const [saving, setSaving] = useState(false);
  const [selectedImages, setSelectedImages] = useState([]);
  const [selectedImagePreviews, setSelectedImagePreviews] = useState([]);
  const [existingImages, setExistingImages] = useState([]);
  const [removingImage, setRemovingImage] = useState("");

  useEffect(() => {
    const previews = selectedImages.map((file) => ({
      file,
      url: URL.createObjectURL(file),
    }));

    setSelectedImagePreviews(previews);

    return () => {
      previews.forEach((preview) => URL.revokeObjectURL(preview.url));
    };
  }, [selectedImages]);

  const loadData = async () => {
    try {
      setLoading(true);

      const [productResult, storeResult, categoryResult] =
        await Promise.all([
          adminService.getProducts({ page: 1, limit: 100 }),
          adminService.getStores({ page: 1, limit: 100 }),
          adminService.getCategories(),
        ]);

      setProducts(productResult.products || []);
      setStores(storeResult.stores || []);
      setCategories(categoryResult.categories || []);
    } catch (error) {
      toast.error(getError(error, "Could not load products."));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const filtered = products.filter((product) =>
    [
      product.name,
      product.sku,
      product.brand,
      product.category?.name,
      product.store?.name,
    ]
      .filter(Boolean)
      .some((value) =>
        value.toLowerCase().includes(search.toLowerCase())
      )
  );

  const setField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const resetProductModal = () => {
    setModalOpen(false);
    setEditingProduct(null);
    setForm(emptyProductForm);
    setSelectedImages([]);
    setExistingImages([]);
    setRemovingImage("");
  };

  const openCreate = () => {
    setEditingProduct(null);
    setForm(emptyProductForm);
    setSelectedImages([]);
    setExistingImages([]);
    setModalOpen(true);
  };

  const openEdit = (product) => {
    setEditingProduct(product);
    setForm({
      name: product.name || "",
      description: product.description || "",
      sku: product.sku || "",
      storeId: product.store?._id || product.store || "",
      categoryId: product.category?._id || product.category || "",
      price: String(product.price ?? ""),
      compareAtPrice: String(product.compareAtPrice ?? ""),
      unit: product.unit || "piece",
      stock: String(product.stock ?? 0),
      lowStockThreshold: String(product.lowStockThreshold ?? 5),
      brand: product.brand || "",
      isFeatured: Boolean(product.isFeatured),
    });
    setSelectedImages([]);
    setExistingImages(
      Array.isArray(product.images) ? product.images : []
    );
    setModalOpen(true);
  };

  const handleImageSelection = (event) => {
    const files = Array.from(event.target.files || []);
    event.target.value = "";

    if (!files.length) return;

    const remainingSlots =
      PRODUCT_IMAGE_MAX_COUNT - existingImages.length - selectedImages.length;

    if (remainingSlots <= 0) {
      toast.error(`A product can have at most ${PRODUCT_IMAGE_MAX_COUNT} images.`);
      return;
    }

    const acceptedFiles = [];

    for (const file of files) {
      if (!PRODUCT_IMAGE_TYPES.includes(file.type)) {
        toast.error(`${file.name}: only JPEG, PNG, WEBP or AVIF images are allowed.`);
        continue;
      }

      if (file.size > PRODUCT_IMAGE_MAX_SIZE) {
        toast.error(`${file.name}: image size must be 5 MB or less.`);
        continue;
      }

      if (acceptedFiles.length >= remainingSlots) {
        toast.error(`You can add only ${remainingSlots} more image(s).`);
        break;
      }

      acceptedFiles.push(file);
    }

    if (acceptedFiles.length) {
      setSelectedImages((current) => [...current, ...acceptedFiles]);
    }
  };

  const removeSelectedImage = (index) => {
    setSelectedImages((current) =>
      current.filter((_, imageIndex) => imageIndex !== index)
    );
  };

  const removeExistingImage = async (imageUrl) => {
    if (!editingProduct?._id || !imageUrl) return;

    try {
      setRemovingImage(imageUrl);
      await adminService.removeProductImage(editingProduct._id, imageUrl);
      setExistingImages((current) =>
        current.filter((image) => image !== imageUrl)
      );
      toast.success("Product image removed.");
      await loadData();
    } catch (error) {
      toast.error(getError(error, "Could not remove product image."));
    } finally {
      setRemovingImage("");
    }
  };

  const submitProduct = async (event) => {
    event.preventDefault();

    const payload = {
      name: form.name.trim(),
      description: form.description.trim(),
      sku: form.sku.trim(),
      categoryId: form.categoryId,
      price: Number(form.price),
      compareAtPrice:
        form.compareAtPrice === ""
          ? null
          : Number(form.compareAtPrice),
      unit: form.unit,
      stock: Number(form.stock),
      lowStockThreshold: Number(form.lowStockThreshold),
      brand: form.brand,
      isFeatured: Boolean(form.isFeatured),
    };

    if (!editingProduct) {
      payload.storeId = form.storeId;
    }

    try {
      setSaving(true);

      let saveResult;

      if (editingProduct) {
        saveResult = await adminService.updateProduct(
          editingProduct._id,
          payload
        );
      } else {
        saveResult = await adminService.createProduct(payload);
      }

      const savedProduct =
        saveResult?.product ||
        saveResult?.data?.product ||
        saveResult;

      const productId = savedProduct?._id || editingProduct?._id;

      if (!productId) {
        throw new Error(
          "Product was saved, but the server did not return its ID. Please refresh the product list."
        );
      }

      if (selectedImages.length) {
        try {
          await adminService.uploadProductImages(
            productId,
            selectedImages
          );
          toast.success(
            editingProduct
              ? "Product and images updated successfully."
              : "Product created and images uploaded successfully."
          );
        } catch (uploadError) {
          toast.error(
            getError(
              uploadError,
              "Product was saved, but image upload failed. Edit the product and try uploading the images again."
            )
          );
        }
      } else {
        toast.success(
          editingProduct ? "Product updated." : "Product created."
        );
      }

      resetProductModal();
      await loadData();
    } catch (error) {
      toast.error(getError(error, "Could not save product."));
    } finally {
      setSaving(false);
    }
  };

  const toggleProduct = async (product) => {
    try {
      if (product.isActive) {
        await adminService.deleteProduct(product._id);
        toast.success("Product deactivated.");
      } else {
        await adminService.updateProduct(product._id, {
          isActive: true,
        });
        toast.success("Product activated.");
      }

      await loadData();
    } catch (error) {
      toast.error(getError(error, "Could not update product."));
    }
  };

  if (loading) {
    return <LoadingSpinner label="Loading products..." />;
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Administration"
        title="Product Management"
        description="Manage marketplace products, pricing, inventory, images and availability."
        action={loadData}
        onAction={openCreate}
        actionLabel="Add Product"
      />

      <div className="rounded-2xl border border-gray-100 bg-white p-4">
        <SearchBox
          value={search}
          onChange={setSearch}
          placeholder="Search product, SKU, store or category..."
        />
      </div>

      <TableShell minWidth="950px">
        <TableHead>
          <tr>
            <th className="px-4 py-3">Product</th>
            <th className="px-4 py-3">Store</th>
            <th className="px-4 py-3">Category</th>
            <th className="px-4 py-3">Price</th>
            <th className="px-4 py-3">Stock</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Actions</th>
          </tr>
        </TableHead>

        <tbody className="divide-y divide-gray-100">
          {filtered.map((product) => (
            <tr key={product._id}>
              <TableCell>
                <div className="flex items-center gap-3">
                  {product.images?.[0] ? (
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="h-11 w-11 rounded-lg object-cover"
                    />
                  ) : (
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                      <Package size={18} />
                    </div>
                  )}

                  <div>
                    <p className="font-semibold text-gray-800">
                      {product.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      SKU: {product.sku}
                    </p>
                  </div>
                </div>
              </TableCell>

              <TableCell>
                {product.store?.name || "—"}
              </TableCell>

              <TableCell>
                {product.category?.name || "—"}
              </TableCell>

              <TableCell className="font-semibold">
                {currency(product.price)}
              </TableCell>

              <TableCell>
                <span
                  className={
                    product.stock <= product.lowStockThreshold
                      ? "font-bold text-amber-700"
                      : "text-gray-700"
                  }
                >
                  {product.stock}
                </span>
              </TableCell>

              <TableCell>
                <StatusBadge
                  status={product.isActive ? "active" : "inactive"}
                />
              </TableCell>

              <TableCell>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => openEdit(product)}
                  >
                    <Pencil size={14} />
                    Edit
                  </Button>

                  <Button
                    size="sm"
                    variant={product.isActive ? "danger" : "outline"}
                    onClick={() => toggleProduct(product)}
                  >
                    <Power size={14} />
                    {product.isActive ? "Disable" : "Enable"}
                  </Button>
                </div>
              </TableCell>
            </tr>
          ))}

          {filtered.length === 0 && <EmptyRow colSpan={7} />}
        </tbody>
      </TableShell>

      {modalOpen && (
        <Modal
          title={editingProduct ? "Edit Product" : "Add Product"}
          onClose={resetProductModal}
          wide
        >
          <form onSubmit={submitProduct} className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                label="Product name"
                value={form.name}
                onChange={(value) => setField("name", value)}
                required
              />

              <FormField
                label="SKU"
                value={form.sku}
                onChange={(value) => setField("sku", value)}
                required
              />

              {!editingProduct && (
                <FormField
                  label="Store"
                  value={form.storeId}
                  onChange={(value) => setField("storeId", value)}
                  required
                  options={[
                    { value: "", label: "Select store" },
                    ...stores
                      .filter((store) => store.isActive)
                      .map((store) => ({
                        value: store._id,
                        label: store.name,
                      })),
                  ]}
                />
              )}

              <FormField
                label="Category"
                value={form.categoryId}
                onChange={(value) => setField("categoryId", value)}
                required
                options={[
                  { value: "", label: "Select category" },
                  ...categories
                    .filter((category) => category.isActive)
                    .map((category) => ({
                      value: category._id,
                      label: category.name,
                    })),
                ]}
              />

              <FormField
                label="Price (BDT)"
                type="number"
                min="0"
                step="0.01"
                value={form.price}
                onChange={(value) => setField("price", value)}
                required
              />

              <FormField
                label="Compare at price"
                type="number"
                min="0"
                step="0.01"
                value={form.compareAtPrice}
                onChange={(value) =>
                  setField("compareAtPrice", value)
                }
              />

              <FormField
                label="Stock"
                type="number"
                min="0"
                value={form.stock}
                onChange={(value) => setField("stock", value)}
                required
              />

              <FormField
                label="Low stock threshold"
                type="number"
                min="0"
                value={form.lowStockThreshold}
                onChange={(value) =>
                  setField("lowStockThreshold", value)
                }
              />

              <FormField
                label="Unit"
                value={form.unit}
                onChange={(value) => setField("unit", value)}
                required
              />

              <FormField
                label="Brand"
                value={form.brand}
                onChange={(value) => setField("brand", value)}
              />
            </div>

            <FormField
              label="Description"
              value={form.description}
              onChange={(value) => setField("description", value)}
              textarea
              required
            />

            <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
              <input
                type="checkbox"
                checked={form.isFeatured}
                onChange={(event) =>
                  setField("isFeatured", event.target.checked)
                }
                className="h-4 w-4 accent-green-700"
              />
              Featured product
            </label>

            <section className="space-y-3 rounded-xl border border-gray-200 p-4">
              <div>
                <h3 className="font-semibold text-gray-900">
                  Product images
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  JPEG, PNG, WEBP or AVIF. Maximum 5 MB per image and{" "}
                  {PRODUCT_IMAGE_MAX_COUNT} images per product.
                </p>
              </div>

              {existingImages.length > 0 && (
                <div>
                  <p className="mb-2 text-sm font-medium text-gray-700">
                    Uploaded images
                  </p>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {existingImages.map((imageUrl, index) => (
                      <div
                        key={`${imageUrl}-${index}`}
                        className="relative overflow-hidden rounded-lg border border-gray-200"
                      >
                        <img
                          src={imageUrl}
                          alt={`Product image ${index + 1}`}
                          className="h-28 w-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => removeExistingImage(imageUrl)}
                          disabled={Boolean(removingImage) || saving}
                          className="absolute right-1 top-1 rounded-full bg-red-600 px-2 py-1 text-xs font-semibold text-white shadow disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {removingImage === imageUrl ? "Removing..." : "Remove"}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-gray-700">
                    Select new images ({existingImages.length + selectedImages.length}/{PRODUCT_IMAGE_MAX_COUNT})
                  </span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/avif"
                    multiple
                    onChange={handleImageSelection}
                    disabled={
                      saving ||
                      existingImages.length + selectedImages.length >=
                        PRODUCT_IMAGE_MAX_COUNT
                    }
                    className="block w-full cursor-pointer rounded-lg border border-gray-200 bg-white p-2 text-sm file:mr-3 file:rounded-md file:border-0 file:bg-brand-50 file:px-3 file:py-2 file:font-semibold file:text-brand-700 disabled:cursor-not-allowed disabled:opacity-50"
                  />
                </label>
              </div>

              {selectedImagePreviews.length > 0 && (
                <div>
                  <p className="mb-2 text-sm font-medium text-gray-700">
                    Images ready to upload
                  </p>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {selectedImagePreviews.map((preview, index) => (
                      <div
                        key={`${preview.file.name}-${preview.file.lastModified}-${index}`}
                        className="relative overflow-hidden rounded-lg border border-dashed border-brand-300"
                      >
                        <img
                          src={preview.url}
                          alt={preview.file.name}
                          className="h-28 w-full object-cover"
                        />
                        <div className="p-2">
                          <p className="truncate text-xs text-gray-600">
                            {preview.file.name}
                          </p>
                          <p className="text-[11px] text-gray-400">
                            {(preview.file.size / (1024 * 1024)).toFixed(2)} MB
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeSelectedImage(index)}
                          disabled={saving}
                          className="absolute right-1 top-1 rounded-full bg-gray-900/80 px-2 py-1 text-xs font-semibold text-white disabled:opacity-50"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>

            <div className="flex justify-end gap-2 border-t border-gray-100 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={resetProductModal}
                disabled={saving}
              >
                Cancel
              </Button>
              <Button type="submit" loading={saving}>
                {editingProduct ? "Save Changes" : "Create Product"}
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};

/* =========================================================
   ORDER MANAGEMENT
========================================================= */

export const AdminOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [pagination, setPagination] = useState({});
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);

  const loadOrders = async () => {
    try {
      setLoading(true);

      const result = await adminService.getOrders({
        page,
        limit: 20,
        status: status || undefined,
      });

      setOrders(result.data?.orders || []);
      setPagination(result.pagination || {});
    } catch (error) {
      toast.error(getError(error, "Could not load orders."));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, [page, status]);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Administration"
        title="Order Management"
        description="Review customer orders, delivery details and payment status."
        action={loadOrders}
      />

      <div className="rounded-2xl border border-gray-100 bg-white p-4">
        <select
          value={status}
          onChange={(event) => {
            setStatus(event.target.value);
            setPage(1);
          }}
          className="min-h-11 w-full rounded-xl border border-gray-200 bg-white px-3 text-sm sm:max-w-xs"
        >
          <option value="">All order statuses</option>
          {[
            "pending",
            "confirmed",
            "processing",
            "shipped",
            "delivered",
            "cancelled",
          ].map((item) => (
            <option key={item} value={item}>
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <LoadingSpinner label="Loading orders..." />
      ) : (
        <>
          <TableShell minWidth="1000px">
            <TableHead>
              <tr>
                <th className="px-4 py-3">Order</th>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Delivery</th>
                <th className="px-4 py-3">Total</th>
                <th className="px-4 py-3">Order Status</th>
                <th className="px-4 py-3">Payment</th>
                <th className="px-4 py-3">Date</th>
              </tr>
            </TableHead>

            <tbody className="divide-y divide-gray-100">
              {orders.map((order) => (
                <tr key={order._id}>
                  <TableCell>
                    <p className="font-bold text-gray-800">
                      {order.orderNumber}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {order.items?.length || 0} item(s)
                    </p>
                  </TableCell>

                  <TableCell>
                    <p className="font-semibold text-gray-800">
                      {order.customer?.name || "Customer"}
                    </p>
                    <p className="text-xs text-gray-500">
                      {order.customer?.email || ""}
                    </p>
                  </TableCell>

                  <TableCell>
                    <p className="font-medium text-gray-700">
                      {order.shippingAddress?.recipientName || "—"}
                    </p>
                    <p className="max-w-48 truncate text-xs text-gray-500">
                      {[
                        order.shippingAddress?.city,
                        order.shippingAddress?.district,
                      ]
                        .filter(Boolean)
                        .join(", ")}
                    </p>
                  </TableCell>

                  <TableCell className="font-bold text-gray-800">
                    {currency(order.totalAmount)}
                  </TableCell>

                  <TableCell>
                    <StatusBadge status={order.status} />
                  </TableCell>

                  <TableCell>
                    <StatusBadge status={order.paymentStatus} />
                  </TableCell>

                  <TableCell>
                    {order.createdAt
                      ? new Date(order.createdAt).toLocaleDateString()
                      : "—"}
                  </TableCell>
                </tr>
              ))}

              {orders.length === 0 && <EmptyRow colSpan={7} />}
            </tbody>
          </TableShell>

          <Pagination
            page={pagination.currentPage || page}
            totalPages={pagination.totalPages || 1}
            onChange={setPage}
          />
        </>
      )}
    </div>
  );
};

/* =========================================================
   PAYMENT & REVENUE OVERVIEW
========================================================= */

export const AdminPaymentsPage = () => {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadDashboard = async () => {
    try {
      setLoading(true);
      const result = await adminService.getDashboard();
      setDashboard(result);
    } catch (error) {
      toast.error(
        getError(error, "Could not load payment information.")
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  if (loading) {
    return <LoadingSpinner label="Loading payment overview..." />;
  }

  const overview = dashboard?.overview || {};
  const recentOrders = dashboard?.recentOrders || [];
  const monthlySales = dashboard?.monthlySales || [];

  const paidOrders = recentOrders.filter(
    (order) => order.paymentStatus === "paid"
  ).length;

  const failedOrders = recentOrders.filter(
    (order) => order.paymentStatus === "failed"
  ).length;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Administration"
        title="Payments & Revenue"
        description="Monitor paid revenue, pending payments and recent payment statuses."
        action={loadDashboard}
      />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <AdminStatCard
          title="Total Revenue"
          value={currency(overview.totalRevenue)}
          description="Revenue from orders marked as paid"
          icon={Wallet}
          tone="green"
        />

        <AdminStatCard
          title="Pending Payments"
          value={overview.pendingPayments || 0}
          description="Initiated or pending payment records"
          icon={CreditCard}
          tone="amber"
        />

        <AdminStatCard
          title="Total Orders"
          value={overview.totalOrders || 0}
          description="All customer orders"
          icon={ShoppingBag}
          tone="blue"
        />
      </section>

      <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-bold text-gray-900">
          Recent Order Payment Summary
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Payment statuses of the latest orders returned by the dashboard API.
        </p>

        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl bg-green-50 p-4">
            <p className="text-sm text-green-700">
              Paid in recent orders
            </p>
            <p className="mt-2 text-2xl font-extrabold text-green-800">
              {paidOrders}
            </p>
          </div>

          <div className="rounded-xl bg-amber-50 p-4">
            <p className="text-sm text-amber-700">
              Pending payment records
            </p>
            <p className="mt-2 text-2xl font-extrabold text-amber-800">
              {overview.pendingPayments || 0}
            </p>
          </div>

          <div className="rounded-xl bg-red-50 p-4">
            <p className="text-sm text-red-700">
              Failed in recent orders
            </p>
            <p className="mt-2 text-2xl font-extrabold text-red-800">
              {failedOrders}
            </p>
          </div>
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="border-b border-gray-100 px-5 py-4">
          <h2 className="font-bold text-gray-900">
            Recent Payment Statuses
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-5 py-3">Order</th>
                <th className="px-5 py-3">Customer</th>
                <th className="px-5 py-3">Amount</th>
                <th className="px-5 py-3">Payment Status</th>
                <th className="px-5 py-3">Date</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {recentOrders.map((order) => (
                <tr key={order._id}>
                  <TableCell>
                    <span className="font-semibold text-gray-800">
                      {order.orderNumber}
                    </span>
                  </TableCell>
                  <TableCell>
                    {order.customer?.name || "Customer"}
                  </TableCell>
                  <TableCell className="font-semibold">
                    {currency(order.totalAmount)}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={order.paymentStatus} />
                  </TableCell>
                  <TableCell>
                    {order.createdAt
                      ? new Date(order.createdAt).toLocaleDateString()
                      : "—"}
                  </TableCell>
                </tr>
              ))}

              {recentOrders.length === 0 && <EmptyRow colSpan={5} />}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
        <h2 className="font-bold text-gray-900">
          Monthly Paid Revenue
        </h2>

        <div className="mt-5 space-y-4">
          {monthlySales.map((month) => (
            <div key={`${month.year}-${month.month}`}>
              <div className="mb-1.5 flex items-center justify-between gap-3">
                <span className="text-sm font-medium text-gray-600">
                  {month.label} {month.year}
                </span>
                <span className="text-sm font-bold text-gray-900">
                  {currency(month.revenue)}
                </span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                <div
                  className="h-full rounded-full bg-brand-600"
                  style={{
                    width: `${
                      Math.max(
                        ...monthlySales.map((item) =>
                          Number(item.revenue || 0)
                        ),
                        1
                      ) > 0
                        ? (Number(month.revenue || 0) /
                            Math.max(
                              ...monthlySales.map((item) =>
                                Number(item.revenue || 0)
                              ),
                              1
                            )) *
                          100
                        : 0
                    }%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};