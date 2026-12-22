
import { useEffect, useState } from "react";
import {
  UserRound,
  Mail,
  Phone,
  Camera,
  Save,
  ShieldCheck,
} from "../../components/ui/icons";
import toast from "react-hot-toast";

import { useAuth } from "../../contexts/AuthContext";
import { customerService } from "../../services/customer.service";
import { LoadingSpinner } from "../../components/ui";
import Button from "../../components/ui/Button";

const CustomerProfilePage = () => {
  const { updateUser } = useAuth();

  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState({
    name: "",
    phone: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);

  useEffect(() => {
    let mounted = true;

    const loadProfile = async () => {
      try {
        const result = await customerService.getProfile();

        if (!mounted) return;

        setProfile(result.user);
        setForm({
          name: result.user?.name || "",
          phone: result.user?.phone || "",
        });
      } catch (error) {
        if (mounted) {
          toast.error(
            error.response?.data?.message ||
              "Could not load your profile."
          );
        }
      } finally {
        if (mounted) setLoading(false);
      }
    };

    loadProfile();

    return () => {
      mounted = false;
    };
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

    const name = form.name.trim();
    const phone = form.phone.trim();

    if (name.length < 2 || name.length > 80) {
      toast.error("Name must be between 2 and 80 characters.");
      return;
    }

    if (phone.length > 20) {
      toast.error("Phone number cannot exceed 20 characters.");
      return;
    }

    setSaving(true);

    try {
      const updatedUser = await customerService.updateProfile({
        name,
        phone,
      });

      setProfile(updatedUser);
      setForm({
        name: updatedUser.name || "",
        phone: updatedUser.phone || "",
      });

      updateUser(updatedUser);
      toast.success("Profile updated successfully.");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Could not update your profile."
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
      const updatedUser = await customerService.uploadAvatar(file);

      setProfile(updatedUser);
      updateUser(updatedUser);

      toast.success("Profile picture updated successfully.");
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

  if (!profile) {
    return (
      <div className="rounded-2xl border border-gray-100 bg-white p-8 text-center">
        <UserRound
          size={36}
          className="mx-auto text-gray-400"
        />
        <h2 className="mt-3 font-bold text-gray-900">
          Profile unavailable
        </h2>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <p className="text-sm font-semibold text-brand-700">
          Account Settings
        </p>
        <h1 className="mt-1 text-2xl font-extrabold text-gray-900 sm:text-3xl">
          My Profile
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Update your personal information and profile picture.
        </p>
      </div>

      <section className="flex flex-wrap items-center gap-5 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
        <div className="relative">
          <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-brand-100 text-3xl font-extrabold text-brand-800">
            {profile.avatar ? (
              <img
                src={profile.avatar}
                alt={profile.name}
                className="h-full w-full object-cover"
              />
            ) : (
              profile.name?.charAt(0)?.toUpperCase() || "C"
            )}
          </div>

          <label
            title="Change profile picture"
            className={`absolute bottom-0 right-0 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-brand-700 text-white shadow ${
              uploadingAvatar
                ? "pointer-events-none opacity-60"
                : ""
            }`}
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
            {profile.name}
          </h2>
          <p className="mt-1 break-all text-sm text-gray-500">
            {profile.email}
          </p>

          <div className="mt-3 flex flex-wrap gap-2">
            <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold capitalize text-brand-700">
              {profile.role}
            </span>

            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                profile.isActive
                  ? "bg-green-50 text-green-700"
                  : "bg-red-50 text-red-700"
              }`}
            >
              {profile.isActive ? "Active" : "Inactive"}
            </span>
          </div>

          {uploadingAvatar && (
            <p className="mt-2 text-xs font-medium text-brand-700">
              Uploading profile picture...
            </p>
          )}
        </div>
      </section>

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7"
      >
        <div>
          <h2 className="text-lg font-bold text-gray-900">
            Personal Information
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Your account information is kept private.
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
            minLength={2}
            maxLength={80}
            className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
          />
        </label>

        <label className="block space-y-2">
          <span className="flex items-center gap-2 text-sm font-semibold text-gray-700">
            <Mail size={16} />
            Email Address
          </span>

          <input
            type="email"
            value={profile.email || ""}
            disabled
            className="w-full cursor-not-allowed rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-500"
          />

          <span className="text-xs text-gray-500">
            Email cannot be changed from this page.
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
            placeholder="Enter your phone number"
            className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
          />
        </label>

        <div className="rounded-xl bg-gray-50 p-4">
          <div className="flex items-start gap-3">
            <ShieldCheck
              size={19}
              className="mt-0.5 text-green-700"
            />
            <div>
              <p className="text-sm font-semibold text-gray-800">
                Account Security
              </p>
              <p className="mt-1 text-xs leading-5 text-gray-500">
                Your account role and email are protected. Contact support if you need help with account access.
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-end border-t border-gray-100 pt-5">
          <Button
            type="submit"
            loading={saving}
            leftIcon={Save}
          >
            Save Changes
          </Button>
        </div>
      </form>
    </div>
  );
};

export default CustomerProfilePage;
