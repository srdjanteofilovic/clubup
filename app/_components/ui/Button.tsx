type ButtonProps = {
  children: React.ReactNode;
  type?:
    | "primary"
    | "secondary"
    | "outline"
    | "danger"
    | "icon"
    | "iconSecondary";
  className?: string;
  onClick?: () => void;
};

function Button({
  children,
  type = "primary",
  onClick,
  className = "",
}: ButtonProps) {
  const styles = {
    primary: "bg-primary-700 text-white hover:bg-primary-800",
    secondary: "bg-white text-gray-900 hover:bg-gray-100",
    outline:
      "border border-primary-700 bg-transparent text-primary-700 hover:bg-white/10 hover:border-primary-900",
    danger: "bg-red-600 text-white hover:bg-red-700",
    icon: "bg-primary-600 text-white border border-gray-200 hover:bg-primary-700 p-2",
    iconSecondary: "bg-gray-100 text-gray-600 hover:bg-gray-200 p-2",
  };

  return (
    <button
      onClick={onClick}
      type="button"
      className={`
        group
    inline-flex items-center justify-center gap-1
    rounded-lg px-4 py-2
    text-sm font-medium
    cursor-pointer
    transition-colors duration-300
        ${styles[type]}
        ${className}
      `}
    >
      {children}
    </button>
  );
}

export default Button;
