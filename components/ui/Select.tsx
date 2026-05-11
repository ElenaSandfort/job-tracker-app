type SelectOption = {
  label: string;
  value: string;
};

type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  options: SelectOption[];
};

export function Select({
  className = "",
  id,
  label,
  options,
  ...props
}: SelectProps) {
  const selectId = id ?? props.name;

  return (
    <label className="grid gap-2 text-sm font-medium text-stone-800">
      <span>{label}</span>
      <select
        id={selectId}
        className={[
          "h-10 rounded-md border border-stone-200 bg-white px-3 text-sm text-stone-950 shadow-sm",
          "focus:border-stone-400 focus:outline-none focus:ring-4 focus:ring-stone-200/70",
          className,
        ].join(" ")}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
