import { ICON_MAP } from "./iconMap";

const sizeMap = { sm: 16, md: 20, lg: 24, xl: 32 };

const Icon = ({
  name,
  size = 20,
  className = "",
  color,
  style,
  title,
  "aria-hidden": ariaHidden,
  ...props
}) => {
  const iconName = ICON_MAP[name] || String(name || "help").toLowerCase().replace(/\s+/g, "-");
  const px = typeof size === "number" ? size : (sizeMap[size] || 20);
  const url = `https://img.icons8.com/ios-glyphs/${px}/${iconName}.png`;

  const mergedStyle = {
    width: px,
    height: px,
    display: "inline-block",
    backgroundColor: color || "currentColor",
    WebkitMaskImage: `url(${url})`,
    WebkitMaskRepeat: "no-repeat",
    WebkitMaskPosition: "center",
    WebkitMaskSize: "contain",
    maskImage: `url(${url})`,
    maskRepeat: "no-repeat",
    maskPosition: "center",
    maskSize: "contain",
    flexShrink: 0,
    verticalAlign: "middle",
    ...style,
  };

  return (
    <span
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : (ariaHidden ?? true)}
      className={className}
      style={mergedStyle}
      {...props}
    />
  );
};

export default Icon;
