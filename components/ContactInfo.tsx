"use client";

import { useState, useCallback } from "react";
import {
  Mail,
  Copy,
  Download,
  MapPin,
  Check,
  Linkedin,
  Instagram,
  Github,
  Youtube,
  Twitter,
} from "lucide-react";
import { siteConfig } from "@/config/site";

interface ContactInfoProps {
  responseTime?: string;
}

/**
 * Generate vCard content for download
 */
function generateVCard(): string {
  const { name, location, links } = siteConfig;
  const [firstName, ...lastNameParts] = name.split(" ");
  const lastName = lastNameParts.join(" ");

  return `BEGIN:VCARD
VERSION:3.0
N:${lastName};${firstName};;;
FN:${name}
EMAIL;TYPE=INTERNET:${links.email}
ADR;TYPE=WORK:;;${location};;;;
URL:${siteConfig.url}
${links.linkedin ? `X-SOCIALPROFILE;TYPE=linkedin:${links.linkedin}` : ""}
${links.instagram ? `X-SOCIALPROFILE;TYPE=instagram:${links.instagram}` : ""}
${links.twitter ? `X-SOCIALPROFILE;TYPE=twitter:${links.twitter}` : ""}
${links.github ? `X-SOCIALPROFILE;TYPE=github:${links.github}` : ""}
END:VCARD`.trim();
}

/**
 * Download vCard file
 */
function downloadVCard() {
  const vCardContent = generateVCard();
  const blob = new Blob([vCardContent], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = `${siteConfig.name.replace(/\s+/g, "-").toLowerCase()}.vcf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export default function ContactInfo({
  responseTime = "24 hours",
}: ContactInfoProps) {
  const [copied, setCopied] = useState(false);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy email:", err);
    }
  }, []);

  const socialLinks = [
    { icon: Linkedin, href: siteConfig.links.linkedin, label: "LinkedIn" },
    { icon: Instagram, href: siteConfig.links.instagram, label: "Instagram" },
    { icon: Github, href: siteConfig.links.github, label: "GitHub" },
    { icon: Youtube, href: siteConfig.links.youtube, label: "YouTube" },
    { icon: Twitter, href: siteConfig.links.twitter, label: "Twitter" },
  ].filter((link) => link.href);

  return (
    <div className="space-y-8">
      {/* Email Section */}
      <div>
        <p className="mb-3 text-xs font-medium uppercase tracking-wider text-content-muted">
          Email
        </p>
        <a
          href={`mailto:${siteConfig.links.email}`}
          className="block break-all text-lg font-medium text-[var(--primary)] transition-colors hover:text-[var(--primary-light)]"
        >
          {siteConfig.links.email}
        </a>

        {/* Action buttons */}
        <div className="mt-4 flex flex-wrap gap-3">
          <a
            href={`mailto:${siteConfig.links.email}`}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--primary)] px-4 py-2 text-sm font-medium text-black transition-colors hover:bg-[var(--primary-light)]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Send Email
          </a>
          <button
            onClick={copyEmail}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-stroke-subtle px-4 py-2 text-sm font-medium text-content-secondary transition-colors hover:border-stroke hover:bg-surface-secondary"
            aria-label={copied ? "Email copied" : "Copy email address"}
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-green-400" aria-hidden="true" />
                <span className="text-green-400">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                Copy Email
              </>
            )}
          </button>
        </div>
      </div>

      {/* Location */}
      <div>
        <p className="mb-3 text-xs font-medium uppercase tracking-wider text-content-muted">
          Location
        </p>
        <div className="flex items-center gap-2 text-content-secondary">
          <MapPin className="h-4 w-4 text-content-muted" aria-hidden="true" />
          {siteConfig.location}
        </div>
      </div>

      {/* Response Time */}
      <div>
        <p className="mb-3 text-xs font-medium uppercase tracking-wider text-content-muted">
          Response Time
        </p>
        <p className="text-content-secondary">
          Typically responds within{" "}
          <span className="font-medium text-content">{responseTime}</span>
        </p>
      </div>

      {/* Social Links */}
      {socialLinks.length > 0 && (
        <div>
          <p className="mb-4 text-xs font-medium uppercase tracking-wider text-content-muted">
            Connect
          </p>
          <div className="flex flex-wrap gap-3">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-stroke-subtle text-content-secondary transition-all hover:border-[var(--primary)]/50 hover:bg-[var(--primary)]/10 hover:text-[var(--primary)]"
                aria-label={`Follow on ${label}`}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      )}

      {/* vCard Download */}
      <div className="border-t border-stroke-subtle pt-6">
        <button
          onClick={downloadVCard}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-stroke-subtle px-4 py-2 text-sm font-medium text-content-secondary transition-colors hover:border-stroke hover:bg-surface-secondary hover:text-content"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          Download Contact Card
        </button>
        <p className="mt-2 text-xs text-content-muted">
          Save my contact info to your phone or address book
        </p>
      </div>
    </div>
  );
}
