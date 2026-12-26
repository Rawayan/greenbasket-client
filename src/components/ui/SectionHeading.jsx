import { Link } from "react-router-dom";

import { ArrowRight } from "../../components/ui/icons";

const SectionHeading = ({
  eyebrow,
  title,
  description,
  actionLabel,
  actionTo,
  centered = false,
  className = "",
}) => {
  return (
    <div
      className={[
        "mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",
        centered ? "text-center sm:flex-col sm:items-center" : "",
        className,
      ].join(" ")}
    >
      <div className={centered ? "max-w-2xl" : "max-w-2xl"}>
        {eyebrow && (
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-accent-600">
            {eyebrow}
          </p>
        )}

        <h2 className="font-display text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
          {title}
        </h2>

        {description && (
          <p className="mt-3 text-sm leading-7 text-gray-600 sm:text-base">
            {description}
          </p>
        )}
      </div>

      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-brand-700 transition hover:text-brand-900"
        >
          {actionLabel}
          <ArrowRight size={17} />
        </Link>
      )}
    </div>
  );
};

export default SectionHeading;
