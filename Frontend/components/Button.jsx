const stylesByVariant = {
  primary:
    "bg-[#6C2BD9] text-white hover:bg-[#5E25BE] active:bg-[#5220A6]",
  secondary:
    "bg-[#D7C6FF] text-[#1F1B2E] hover:bg-[#CBB5FF] active:bg-[#BEA3FF]",
};

const Button = ({
  text,
  onClick,
  disabled,
  variant = "primary",
  className = "",
}) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={[
        "w-full py-3 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed",
        stylesByVariant[variant] ?? stylesByVariant.primary,
        className,
      ].join(" ")}
    >
      {text}
    </button>
  );
};

export default Button;
