type ButtonProps = {
  children: React.ReactNode;
  type?: "primary" | "secondary" | "outline" | "danger";
  className?: string;
};

function Button({ children, type = "primary", className = "" }: ButtonProps) {
  const styles = {
    primary: "bg-primary-700 text-white hover:bg-primary-800",
    secondary: "bg-white text-gray-900 hover:bg-gray-100",
    outline:
      "border border-primary-700 bg-transparent text-primary-700 hover:bg-white/10 hover:border-primary-900",
    danger: "bg-red-600 text-white hover:bg-red-700",
  };

  return (
    <button
      className={`
        group
    inline-flex items-center justify-center gap-2
    rounded-lg px-6 py-3
    text-sm font-medium
    cursor-pointer
    transition-colors duration-200
        ${styles[type]}
        ${className}
      `}
    >
      {children}
    </button>
  );
}

export default Button;
