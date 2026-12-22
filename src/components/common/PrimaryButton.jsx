function PrimaryButton({ children, className = "", ...rest }) {
  return (
    <button
      className={
        "inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-bold text-black shadow-[0_0_0_1px_rgba(0,235,158,0.2)] transition-all duration-300 hover:bg-brand-bright hover:shadow-[0_0_35px_rgba(0,235,158,0.35)] active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 " +
        className
      }
      {...rest}
    >
      {children}
    </button>
  );
}

export default PrimaryButton;
