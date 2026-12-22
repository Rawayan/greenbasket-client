
import { useEffect, useState } from "react";
import {
  UserRound,
  Mail,
  Phone,
  Camera,
  Save,
  Store,
} from "../../components/ui/icons";
import toast from "react-hot-toast";

import { useAuth } from "../../contexts/AuthContext";
import { managerService } from "../../services/manager.service";
import { LoadingSpinner } from "../../components/ui";
import Button from "../../components/ui/Button";

const ManagerProfilePage = () => {
  const { user, updateUser } = useAuth();

  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState({
    name: "",
    phone: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);

  const loadProfile = async () => {
    try {
      const data = await managerService.getProfile();

      setProfile(data);
      setForm({
        name: data.user?.name || "",
        phone: data.user?.phone || "",
      });
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Could not load your profile."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.name.trim()) {
      toast.error("Name is required.");
      return;
    }

    setSaving(true);

    try {
      const updated = await managerService.updateProfile({
        name: form.name.trim(),
        phone: form.phone.trim(),
      });

      setProfile((current) => ({
        ...current,
        user: updated,
      }));

      updateUser(updated);
      toast.success("Profile updated successfully.");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Could not update profile."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleAvatarChange = async (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/avif",
    ];

    if (!allowedTypes.includes(file.type)) {
      toast.error("Choose a JPEG, PNG, WEBP or AVIF image.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Profile image must be smaller than 5 MB.");
      event.target.value = "";
      return;
    }

    setUploadingAvatar(true);

    try {
      const updated = await managerService.uploadAvatar(file);

      setProfile((current) => ({
        ...current,
        user: updated,
      }));

      updateUser(updated);
      toast.success("Profile picture updated.");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Could not upload profile picture."
      );
    } finally {
      setUploadingAvatar(false);
      event.target.value = "";
    }
  };

  if (loading) {
    return <LoadingSpinner size="large" />;
  }

  if (!profile?.user) {
    return (
      <div className="rounded-2xl border border-gray-100 bg-white p-8 text-center">
        <UserRound className="mx-auto text-gray-400" size={36} />
        <h2 className="mt-3 font-bold text-gray-900">
          Profile unavailable
        </h2>
      </div>
    );
  }

  const currentUser = profile.user;
  const assignedStore = profile.assignedStore;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <p className="text-sm font-semibold text-brand-700">
          Account Settings
        </p>
        <h1 className="mt-1 text-2xl font-extrabold text-gray-900 sm:text-3xl">
          My Profile
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Manage your personal account information.
        </p>
      </div>

      <section className="flex flex-wrap items-center gap-5 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
        <div className="relative">
          <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-brand-100 text-3xl font-extrabold text-brand-800">
            {currentUser.avatar ? (
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="h-full w-full object-cover"
              />
            ) : (
              currentUser.name?.charAt(0)?.toUpperCase() || "M"
            )}
          </div>

          <label
            className={`absolute bottom-0 right-0 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-brand-700 text-white shadow ${
              uploadingAvatar ? "pointer-events-none opacity-60" : ""
            }`}
            title="Change profile picture"
          >
            <Camera size={16} />
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif"
              onChange={handleAvatarChange}
              disabled={uploadingAvatar}
              className="hidden"
            />
          </label>
        </div>

        <div className="min-w-0 flex-1">
          <h2 className="text-xl font-extrabold text-gray-900">
            {currentUser.name}
          </h2>
          <p className="mt-1 break-all text-sm text-gray-500">
            {currentUser.email}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold capitalize text-brand-700">
              {currentUser.role}
            </span>
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                currentUser.isActive
                  ? "bg-green-50 text-green-700"
                  : "bg-red-50 text-red-700"
              }`}
            >
              {currentUser.isActive ? "Active" : "Inactive"}
            </span>
          </div>

          {uploadingAvatar && (
            <p className="mt-2 text-xs font-medium text-brand-700">
              Uploading profile picture...
            </p>
          )}
        </div>
      </section>

      {assignedStore && (
        <section className="flex items-center gap-4 rounded-2xl border border-brand-100 bg-brand-50/60 p-5">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-brand-700">
            <Store size={23} />
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">
              Assigned Store
            </p>
            <p className="mt-1 font-bold text-gray-900">
              {assignedStore.name}
            </p>
            <p className="mt-1 text-xs capitalize text-gray-500">
              Status: {assignedStore.status}
            </p>
          </div>
        </section>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7"
      >
        <div>
          <h2 className="text-lg font-bold text-gray-900">
            Personal Information
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Update your name and contact number.
          </p>
        </div>

        <label className="block space-y-2">
          <span className="flex items-center gap-2 text-sm font-semibold text-gray-700">
            <UserRound size={16} />
            Full Name
          </span>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            maxLength={80}
            className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
          />
        </label>

        <label className="block space-y-2">
          <span className="flex items-center gap-2 text-sm font-semibold text-gray-700">
            <Mail size={16} />
            Email Address
          </span>
          <input
            type="email"
            value={currentUser.email || ""}
            disabled
            className="w-full cursor-not-allowed rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-500"
          />
          <span className="text-xs text-gray-500">
            Email address cannot be changed from this page.
          </span>
        </label>

        <label className="block space-y-2">
          <span className="flex items-center gap-2 text-sm font-semibold text-gray-700">
            <Phone size={16} />
            Phone Number
          </span>
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            maxLength={20}
            className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
          />
        </label>

        <div className="flex justify-end border-t border-gray-100 pt-5">
          <Button
            type="submit"
            loading={saving}
            leftIcon={Save}
          >
            Save Profile
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ManagerProfilePage;
