const Container = ({
  children,
  className = "",
  size = "default",
  as: Element = "div",
}) => {
  const sizes = {
    narrow: "max-w-3xl",
    default: "max-w-7xl",
    wide: "max-w-[1440px]",
    full: "max-w-none",
  };

  return (
    <Element
      className={[
        "mx-auto w-full px-4 sm:px-6 lg:px-8",
        sizes[size] || sizes.default,
        className,
      ].join(" ")}
    >
      {children}
    </Element>
  );
};

export default Container;
