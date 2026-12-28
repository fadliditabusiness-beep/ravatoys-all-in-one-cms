import Image from "next/image";
import Link from "next/link";
import FooterColumn from "@/components/molecules/FooterColumn";
import SocialLinks from "@/components/molecules/SocialLinks";
import { footerContent, siteConfig } from "@/lib/data";
import { getCurrentYear } from "@/lib/date";
import { legalLinks } from "@/lib/legal";

export default function Footer() {
  return (
    <footer className="bg-surface-container-lowest dark:bg-inverse-surface w-full pt-section-gap pb-stack-lg border-t border-surface-container">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-12 gap-gutter">
        <div className="md:col-span-4 mb-10 md:mb-0">
          <div className="flex items-center gap-4 mb-6">
            <Image
              src={siteConfig.logo}
              alt={`${siteConfig.name} Logo`}
              width={56}
              height={56}
              className="h-12 w-auto"
            />
          </div>
          <p className="text-on-surface-variant font-body-md text-body-md mb-8">
            {footerContent.about}
          </p>
        </div>

        <div className="md:col-span-2">
          <FooterColumn
            title={footerContent.exploreTitle}
            links={footerContent.exploreLinks}
          />
        </div>
        <div className="md:col-span-2">
          <FooterColumn
            title={footerContent.supportTitle}
            links={footerContent.supportLinks}
          />
        </div>

        <div className="md:col-span-4">
          <h4 className="font-bold text-primary mb-6">
            {footerContent.socialTitle}
          </h4>
          <p className="text-on-surface-variant mb-6">
            {footerContent.socialText}
          </p>
          <SocialLinks />
        </div>

        <div className="md:col-span-12 pt-12 mt-12 border-t border-surface-container text-center">
          <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3 mb-6">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="focus-ring text-on-surface-variant hover:text-on-secondary-container transition-all"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="text-on-surface-variant font-body-md text-body-md opacity-60">
            © {getCurrentYear()} {siteConfig.name}. All Rights
            Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
