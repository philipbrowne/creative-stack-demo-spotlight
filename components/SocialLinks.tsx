"use client";

import { siteConfig } from "@/config/site";
import {
  GithubSvgIcon,
  LinkedinSvgIcon,
  InstagramSvgIcon,
  TwitterSvgIcon,
  YoutubeSvgIcon,
  EmailSvgIcon,
} from "@/components/Icons";

/** Map of social platform keys to their icon components */
const socialIcons = {
  github: <GithubSvgIcon className="h-6 w-6" />,
  linkedin: <LinkedinSvgIcon className="h-6 w-6" />,
  instagram: <InstagramSvgIcon className="h-6 w-6" />,
  twitter: <TwitterSvgIcon className="h-6 w-6" />,
  youtube: <YoutubeSvgIcon className="h-6 w-6" />,
  email: <EmailSvgIcon className="h-6 w-6" />,
};

interface SocialLinksProps {
  className?: string;
  iconClassName?: string;
  showTooltip?: boolean;
}

const Tooltip = ({
  children,
  text,
}: {
  children: React.ReactNode;
  text: string;
}) => (
  <span className="tooltip-container">
    {children}
    <span className="tooltip">{text}</span>
  </span>
);

export function SocialLinks({
  className = "",
  iconClassName = "h-12 w-12",
  showTooltip = true,
}: SocialLinksProps) {
  const { links } = siteConfig;

  const socialLinkItems = [
    links.github && {
      name: "GitHub",
      href: links.github,
      icon: socialIcons.github,
    },
    links.linkedin && {
      name: "LinkedIn",
      href: links.linkedin,
      icon: socialIcons.linkedin,
    },
    links.instagram && {
      name: "Instagram",
      href: links.instagram,
      icon: socialIcons.instagram,
    },
    links.twitter && {
      name: "Twitter",
      href: links.twitter,
      icon: socialIcons.twitter,
    },
    links.youtube && {
      name: "YouTube",
      href: links.youtube,
      icon: socialIcons.youtube,
    },
    links.email && {
      name: "Email",
      href: `mailto:${links.email}`,
      icon: socialIcons.email,
    },
  ].filter(Boolean) as { name: string; href: string; icon: React.ReactNode }[];

  const LinkWrapper = showTooltip
    ? Tooltip
    : ({ children }: { children: React.ReactNode }) => <>{children}</>;

  return (
    <div
      className={`flex flex-wrap items-center justify-center gap-2 sm:gap-3 ${className}`}
    >
      {socialLinkItems.map((social) => (
        <LinkWrapper key={social.name} text={social.name}>
          <a
            href={social.href}
            target={social.name !== "Email" ? "_blank" : undefined}
            rel={social.name !== "Email" ? "noopener noreferrer" : undefined}
            className={`flex items-center justify-center rounded-full border border-stroke-subtle text-content-secondary transition-all duration-200 hover:scale-110 hover:border-[var(--primary)] hover:text-[var(--primary)] ${iconClassName}`}
            aria-label={social.name}
          >
            {social.icon}
          </a>
        </LinkWrapper>
      ))}
    </div>
  );
}

// Default export for backward compatibility
export default SocialLinks;
