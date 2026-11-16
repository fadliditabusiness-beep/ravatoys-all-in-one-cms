import { FaInstagram, FaTiktok } from "react-icons/fa";
import { SiShopee } from "react-icons/si";
import { socialUrls } from "@/lib/data";

// Brand colours and icons stay in code; only the destinations are editable.
export const socialLinks = [
  {
    label: "Instagram",
    href: socialUrls.instagram,
    color: "#E4405F",
    icon: <FaInstagram />,
  },
  {
    label: "TikTok",
    href: socialUrls.tiktok,
    color: "#000000",
    icon: <FaTiktok />,
  },
  {
    label: "Shopee",
    href: socialUrls.shopee,
    color: "#EE4D2D",
    icon: <SiShopee />,
  },
];

type SocialLinksProps = {
  className?: string;
  iconClassName?: string;
};

export default function SocialLinks({
  className = "flex gap-3",
  iconClassName = "focus-ring w-10 h-10 rounded-full flex items-center justify-center text-white bouncy-hover active-scale",
}: SocialLinksProps) {
  return (
    <div className={className}>
      {socialLinks.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={link.label}
          style={{ backgroundColor: link.color }}
          className={iconClassName}
        >
          {link.icon}
        </a>
      ))}
    </div>
  );
}
