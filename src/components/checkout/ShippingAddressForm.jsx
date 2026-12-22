import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { MapPin } from "../../components/ui/icons";

import AuthField from "../auth/AuthField";
import Button from "../ui/Button";

const shippingSchema = z.object({
  recipientName: z
    .string()
    .trim()
    .min(2, "Recipient name is required.")
    .max(100),

  phone: z
    .string()
    .trim()
    .min(7, "Enter a valid phone number.")
    .max(25, "Phone number is too long."),

  street: z
    .string()
    .trim()
    .min(3, "Street address is required.")
    .max(200),

  city: z
    .string()
    .trim()
    .min(2, "City is required.")
    .max(80),

  district: z
    .string()
    .trim()
    .min(2, "District is required.")
    .max(80),

  postalCode: z
    .string()
    .trim()
    .min(3, "Postal code is required.")
    .max(15),

  deliveryInstructions: z
    .string()
    .trim()
    .max(500, "Instructions cannot exceed 500 characters.")
    .optional()
    .default(""),
});

const ShippingAddressForm = ({
  onSubmit,
  submitting = false,
  defaultValues,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(shippingSchema),
    defaultValues: {
      recipientName: defaultValues?.recipientName || "",
      phone: defaultValues?.phone || "",
      street: defaultValues?.street || "",
      city: defaultValues?.city || "",
      district: defaultValues?.district || "",
      postalCode: defaultValues?.postalCode || "",
      deliveryInstructions:
        defaultValues?.deliveryInstructions || "",
    },
  });

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-2xl border border-gray-100 bg-white p-6"
    >
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-100 text-brand-800">
          <MapPin size={20} />
        </div>

        <div>
          <h2 className="text-lg font-extrabold text-gray-900">
            Delivery Address
          </h2>

          <p className="text-xs text-gray-500">
            Where should we deliver your groceries?
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <AuthField
          label="Recipient Name"
          name="recipientName"
          placeholder="Full name"
          autoComplete="name"
          register={register}
          error={errors.recipientName}
          disabled={submitting}
        />

        <AuthField
          label="Phone Number"
          name="phone"
          type="tel"
          placeholder="+8801XXXXXXXXX"
          autoComplete="tel"
          register={register}
          error={errors.phone}
          disabled={submitting}
        />

        <div className="sm:col-span-2">
          <AuthField
            label="Street Address"
            name="street"
            placeholder="House, road, area"
            autoComplete="street-address"
            register={register}
            error={errors.street}
            disabled={submitting}
          />
        </div>

        <AuthField
          label="City"
          name="city"
          placeholder="City"
          register={register}
          error={errors.city}
          disabled={submitting}
        />

        <AuthField
          label="District"
          name="district"
          placeholder="District"
          register={register}
          error={errors.district}
          disabled={submitting}
        />

        <AuthField
          label="Postal Code"
          name="postalCode"
          placeholder="Postal code"
          register={register}
          error={errors.postalCode}
          disabled={submitting}
        />

        <div className="sm:col-span-2">
          <label
            htmlFor="deliveryInstructions"
            className="mb-2 block text-sm font-semibold text-gray-700"
          >
            Delivery Instructions (Optional)
          </label>

          <textarea
            id="deliveryInstructions"
            rows={3}
            placeholder="Any directions for the delivery person?"
            disabled={submitting}
            {...register("deliveryInstructions")}
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-brand-600 focus:ring-4 focus:ring-brand-100 disabled:bg-gray-100"
          />

          {errors.deliveryInstructions && (
            <p className="mt-1 text-xs text-red-600">
              {errors.deliveryInstructions.message}
            </p>
          )}
        </div>
      </div>

      <Button
        type="submit"
        fullWidth
        size="lg"
        loading={submitting}
        className="mt-6"
      >
        Place Order
      </Button>
    </form>
  );
};

export default ShippingAddressForm;
