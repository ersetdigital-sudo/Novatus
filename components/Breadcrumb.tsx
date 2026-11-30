import Link from "next/link";

export type Crumb = { href?: string; label: string };

export default function Breadcrumb({ items, className = "" }: { items: Crumb[]; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={`text-xs font-semibold text-[#8A877C] ${className}`}>
      <ol className="flex items-center gap-1.5 overflow-x-auto whitespace-nowrap">
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-1.5">
              {index > 0 ? (
                <span aria-hidden="true" className="text-[#C9C5B8]">
                  ›
                </span>
              ) : null}
              {item.href && !last ? (
                <Link href={item.href} className="transition hover:text-[#14140F]">
                  {item.label}
                </Link>
              ) : (
                <span className={last ? "text-[#14140F]" : ""} aria-current={last ? "page" : undefined}>
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
