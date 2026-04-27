import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-admara-black border-t border-admara-wine py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="font-display text-lg font-light italic mb-4">
              ADMARA
            </h3>
            <p className="text-admara-ivory/60 text-sm font-body leading-relaxed">
              {siteConfig.taglineSecondary}
            </p>
          </div>
          <div>
            <p className="font-caption text-xs tracking-widest uppercase mb-4 text-admara-champagne">
              Location
            </p>
            <p className="text-admara-ivory font-body text-sm">{siteConfig.location}</p>
            <p className="text-admara-ivory/60 font-body text-sm">{siteConfig.operatingScope}</p>
          </div>
          <div>
            <p className="font-caption text-xs tracking-widest uppercase mb-4 text-admara-champagne">
              Contact
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-admara-ivory hover:text-admara-champagne transition-colors font-body text-sm"
            >
              {siteConfig.email}
            </a>
          </div>
          <div>
            <p className="font-caption text-xs tracking-widest uppercase mb-4 text-admara-champagne">
              Resources
            </p>
            <a
              href={siteConfig.lookbookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-admara-ivory hover:text-admara-champagne transition-colors font-body text-sm block"
            >
              Live Lookbook
            </a>
          </div>
        </div>
        <div className="border-t border-admara-wine/30 pt-8">
          <p className="text-admara-ivory/40 text-xs font-body text-center">
            © {new Date().getFullYear()} ADMARA STUDIO. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
