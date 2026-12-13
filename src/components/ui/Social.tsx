import { site } from "@/data/site";

const paths: Record<string, React.ReactNode> = {
  facebook: <path d="M14.2 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H8.5v3h2.6V21h3.1Z" fill="currentColor" />,
  instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
    </g>
  ),
  pinterest: <path d="M12.3 3C7.4 3 5 6.5 5 9.4c0 1.8.7 3.3 2.1 3.9.2.1.5 0 .5-.3l.2-.9c.1-.3 0-.4-.2-.6-.4-.5-.7-1.2-.7-2.1 0-2.7 2-5.1 5.3-5.1 2.9 0 4.4 1.8 4.4 4.1 0 3.1-1.4 5.7-3.4 5.7-1.1 0-2-.9-1.7-2.1.3-1.4 1-2.8 1-3.8 0-.9-.5-1.6-1.4-1.6-1.1 0-2 1.2-2 2.7 0 1 .3 1.6.3 1.6l-1.4 5.8c-.4 1.7-.1 3.8 0 4 0 .1.2.2.3.1.1-.2 1.5-1.9 2-3.6l.8-3c.4.7 1.5 1.4 2.7 1.4 3.6 0 6-3.3 6-7.6C19.6 6.2 16.8 3 12.3 3Z" fill="currentColor" />,
  goodreads: (
    <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
      <circle cx="12" cy="10" r="4.3" />
      <path d="M16.3 6v8.7c0 3.2-1.9 5.3-4.6 5.3-2.1 0-3.6-1.1-4-2.8" />
    </g>
  ),
  amazon: (
    <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M4.5 15.5c4.6 3 10.5 3.2 15 .3" />
      <path d="M17 14.6l2.9 1-.6 3" />
      <path d="M9 7.8c.4-1.3 1.6-2 3.2-2 2 0 3.1 1 3.1 3v4.8M15.3 10c-4.2 0-6.5.8-6.5 3 0 1.3.9 2 2.2 2 1.8 0 3.4-1.2 4.3-2.6" />
    </g>
  ),
};

const labels: Record<string, string> = { facebook: "Facebook", instagram: "Instagram", pinterest: "Pinterest", goodreads: "Goodreads", amazon: "Amazon" };

export function SocialIcon({ name, className = "h-5 w-5" }: { name: keyof typeof site.socials; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      {paths[name]}
    </svg>
  );
}

export function SocialRow({ className = "", item = "" }: { className?: string; item?: string }) {
  return (
    <ul className={`flex flex-wrap gap-2.5 ${className}`}>
      {(Object.keys(site.socials) as (keyof typeof site.socials)[]).map((k) => (
        <li key={k}>
          <a
            href={site.socials[k]}
            target="_blank"
            rel="noopener"
            aria-label={`Sarah on ${labels[k]}`}
            className={`grid h-11 w-11 place-items-center rounded-full transition duration-300 hover:-translate-y-1 hover:rotate-6 ${item}`}
          >
            <SocialIcon name={k} />
          </a>
        </li>
      ))}
    </ul>
  );
}
