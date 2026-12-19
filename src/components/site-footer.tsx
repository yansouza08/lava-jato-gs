import { business } from "@/lib/business";

export function SiteFooter() {
  return (
    <footer className="border-t border-border px-4 py-8 text-center text-sm text-muted-foreground">
      <p className="font-medium text-foreground">{business.name}</p>
      <p className="mt-1">{business.address}</p>
      <p className="mt-1">
        <a href={business.phoneHref} className="hover:text-primary">
          {business.phoneDisplay}
        </a>
      </p>
    </footer>
  );
}
