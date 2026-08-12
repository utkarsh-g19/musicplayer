const LINKS = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "YouTube", href: "https://youtube.com" },
];

export default function SocialLinks() {
  return (
    <div className="flex items-center gap-4 text-[13px] text-dusk-50/80">
      {LINKS.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noreferrer noopener"
          className="drop-shadow-sm transition hover:text-marigold-400 focus-visible:outline-none focus-visible:text-marigold-400"
        >
          {link.label}
        </a>
      ))}
    </div>
  );
}
