import {
  Bean,
  Handshake,
  LayoutGrid,
  Leaf,
  Sprout,
  Wheat,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  all: LayoutGrid,
  tamarind: Bean,
  dhaniya: Sprout,
  cardamom: Leaf,
  rice: Wheat,
  services: Handshake,
};

/** Lucide has no chilli or garlic, so these two are drawn to its 24px grid. */
const drawn: Record<string, string[]> = {
  chilli: [
    "M14.5 7c0-2.5 1.2-4 3.5-4",
    "M10.5 8.5C12 6.5 17 6.5 18.5 8.5 19.5 14.5 13.5 21 4 21c4.5-2.2 6-5.2 6-9.5 0-1.3.1-2.2.5-3Z",
  ],
  garlic: [
    "M12 2.500V6",
    "M12 6c-.8 3.2-7 4.3-7 9.200C5 19 8 21 12 21s7-2 7-5.800C19 10.3 12.8 9.2 12 6Z",
    "M12 11c-2.3 3-2.3 7 0 10 2.3-3 2.3-7 0-10Z",
  ],
};

export function ProductTabIcon({
  tab,
  className,
}: {
  tab: string;
  className?: string;
}) {
  if (drawn[tab]) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden
      >
        {drawn[tab].map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
    );
  }
  const Icon = icons[tab] ?? LayoutGrid;
  return <Icon strokeWidth={1.75} className={className} aria-hidden />;
}
