import { companyName, socialUrls } from "../contact/contactDetails";

const socialLinks = [
  {
    label: "Facebook",
    href: socialUrls.Facebook,
    icon: (
      <path fill="currentColor" d="M14 22v-9h3l.5-3H14V8c0-1 .3-2 2-2h2V3.3c-.4-.1-1.5-.3-2.8-.3C12.4 3 11 4.7 11 7.8V10H8v3h3v9z" />
    ),
  },
  {
    label: "Instagram",
    href: socialUrls.Instagram,
    icon: (
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </g>
    ),
  },
  {
    label: "LinkedIn",
    href: socialUrls.LinkedIn,
    icon: (
      <path fill="currentColor" d="M6.5 8.5a1.75 1.75 0 1 0 0-3.5 1.75 1.75 0 0 0 0 3.5zM5 10h3v9H5zm5 0h3v1.2c.5-.8 1.4-1.4 2.8-1.4 2.4 0 3.2 1.5 3.2 3.8V19h-3v-4.8c0-1.2-.2-2-1.4-2-1.3 0-1.6 1-1.6 2V19h-3z" />
    ),
  },
];

export default function SocialLinks({ className }: { className: string }) {
  return socialLinks.map(({ label, href, icon }) => (
    <a
      key={label}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${companyName} on ${label}`}
      className={className}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4">
        {icon}
      </svg>
    </a>
  ));
}
