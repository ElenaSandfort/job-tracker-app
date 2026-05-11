type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
};

export function Input({ className = "", id, label, ...props }: InputProps) {
  const inputId = id ?? props.name;

  return (
    <label className="grid gap-2 text-sm font-medium text-stone-800">
      <span>{label}</span>
      <input
        id={inputId}
        className={[
          "h-10 rounded-md border border-stone-200 bg-white px-3 text-sm text-stone-950 shadow-sm",
          "placeholder:text-stone-400 focus:border-stone-400 focus:outline-none focus:ring-4 focus:ring-stone-200/70",
          className,
        ].join(" ")}
        {...props}
      />
    </label>
  );
}
