export const getButtonClasses = (item) => {
  const baseClasses =
    "rounded-lg h-15 md:h-16 flex items-center justify-center font-bold transition-all duration-150 active:translate-y-[2px] cursor-pointer";

  const spanClasses = item.spanTwo ? "col-span-2" : "";

  if (item.type === "primary") {
    return `${baseClasses} ${spanClasses} bg-[var(--key-primary)] text-white shadow-[0_4px_0_0_var(--key-primary-shadow)] hover:bg-[var(--key-primary-hover)] text-[1.25rem]`;
  }

  if (item.type === "accent") {
    return `${baseClasses} ${spanClasses} bg-[var(--key-accent)] text-[var(--text-accent)] shadow-[0_4px_0_0_var(--key-accent-shadow)] hover:bg-[var(--key-accent-hover)] text-[1.25rem]`;
  }

  return `${baseClasses} ${spanClasses} bg-[var(--key-neutral)] text-[var(--text-key-color)] shadow-[0_4px_0_0_var(--key-neutral-shadow)] hover:bg-[var(--key-neutral-hover)] text-[2rem]`;
};
