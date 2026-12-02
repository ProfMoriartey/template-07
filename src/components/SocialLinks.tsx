import { site } from "~/data/site";

// Social links from site.ts. Entries with an empty href are skipped.
export default function SocialLinks({
  className = "",
}: {
  className?: string;
}) {
  const links = site.social.filter((link) => link.href);
  if (links.length === 0) return null;
  return (
    <ul className={`flex flex-wrap gap-5 ${className}`}>
      {links.map((link) => (
        <li key={link.label}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="meta transition-colors hover:text-current hover:underline"
          >
            {link.label}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
