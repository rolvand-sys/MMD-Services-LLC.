interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'dark' | 'light';
}

export function BrandMark({ size = 'md', variant = 'dark' }: BrandMarkProps) {
  const dimensions =
    size === 'sm'
      ? 'w-11 h-11 rounded-md'
      : size === 'lg'
        ? 'w-16 h-16 rounded-lg'
        : 'w-12 h-12 sm:w-14 sm:h-14 rounded-lg';

  const bg =
    variant === 'light'
      ? 'bg-[#121410] border-[#D1B419] text-[#ECD660]'
      : 'bg-[#1E221B] border-[#D1B419]/75 text-[#ECD660]';

  return (
    <span
      className={`inline-flex flex-col items-center justify-center ${dimensions} ${bg} border-2 shadow-sm shrink-0 select-none relative overflow-hidden`}
      aria-hidden="true"
    >
      <img
        src="./assets/mmd/favicon.png"
        alt="MMD"
        className="w-full h-full object-contain p-1"
      />
    </span>
  );
}
