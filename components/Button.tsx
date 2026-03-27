type Props = {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
};

export default function Button({ children, variant = "primary" }: Props) {
  const base =
    "px-6 py-2 rounded-full font-semibold transition-all duration-200 ease-out";

  const variants = {
    primary: `
      bg-yellow-400 text-blue-900
      hover:bg-yellow-300
      hover:shadow-[0_10px_25px_rgba(250,204,21,0.4)]
      hover:-translate-y-0.5
      active:translate-y-[1px]
      active:shadow-md
    `,
    secondary: `
      bg-white text-blue-900 border border-slate-200
      hover:bg-slate-50
      hover:shadow-md
      hover:-translate-y-0.5
      active:translate-y-[1px]
    `,
  };

  return (
    <button className={`${base} ${variants[variant]}`}>
      {children}
    </button>
  );
}