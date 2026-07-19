import type { ChangeEvent } from "react";

type InputFieldProps = {
  label: string;
  placeholder: string;
  value: string;
  large?: boolean;
  onChange: (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
};

export default function InputField({
  label,
  placeholder,
  value,
  large = false,
  onChange,
}: InputFieldProps) {
  return (
    <label className="flex w-full flex-col gap-2">
      <span className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
        {label}
      </span>
      {large ? (
        <textarea
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          rows={5}
          className="min-h-32 w-full resize-y rounded-md border border-black/10 bg-white px-3 py-2 text-sm text-zinc-950 outline-none transition placeholder:text-zinc-400 focus:border-zinc-500 focus:ring-2 focus:ring-zinc-200 dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-50 dark:focus:border-zinc-400 dark:focus:ring-zinc-800"
        />
      ) : (
        <input
          type="text"
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className="h-11 w-full rounded-md border border-black/10 bg-white px-3 text-sm text-zinc-950 outline-none transition placeholder:text-zinc-400 focus:border-zinc-500 focus:ring-2 focus:ring-zinc-200 dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-50 dark:focus:border-zinc-400 dark:focus:ring-zinc-800"
        />
      )}
    </label>
  );
}
