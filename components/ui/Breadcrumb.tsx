import Link from 'next/link';

interface BreadcrumbItem {
  label: string;
  href: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <div className="flex items-center gap-2 text-sm">
      {items.map((item, index) => (
        <div key={index} className="flex items-center gap-2">
          {index < items.length - 1 ? (
            <>
              <Link
                href={item.href}
                className="text-[#4c739a] dark:text-slate-400 hover:text-primary transition-colors"
              >
                {item.label}
              </Link>
              <span className="text-[#4c739a] dark:text-slate-400">/</span>
            </>
          ) : (
            <span className="text-[#0d141b] dark:text-white font-medium">
              {item.label}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
