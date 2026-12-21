const AdminStatCard = ({
  title,
  value,
  description,
  icon: Icon,
  tone = "green",
}) => {
  const tones = {
    green: "bg-green-50 text-green-700",
    blue: "bg-blue-50 text-blue-700",
    amber: "bg-amber-50 text-amber-700",
    purple: "bg-purple-50 text-purple-700",
    rose: "bg-rose-50 text-rose-700",
  };

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-gray-500">
            {title}
          </p>
          <p className="mt-3 text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
            {value}
          </p>
          {description && (
            <p className="mt-2 text-xs text-gray-500">
              {description}
            </p>
          )}
        </div>

        <div
          className={[
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl",
            tones[tone] || tones.green,
          ].join(" ")}
        >
          {Icon && <Icon size={21} />}
        </div>
      </div>
    </div>
  );
};

export default AdminStatCard;