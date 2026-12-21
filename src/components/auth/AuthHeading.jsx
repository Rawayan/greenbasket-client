
const AuthHeading = ({ eyebrow, title, description }) => {
  return (
    <div className="mb-8">
      {eyebrow && (
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-brand-700">
          {eyebrow}
        </p>
      )}

      <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
        {title}
      </h1>

      {description && (
        <p className="mt-3 max-w-lg text-sm leading-7 text-gray-500 sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
};

export default AuthHeading;
