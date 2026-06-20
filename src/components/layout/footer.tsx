import Link from "next/link";
import { footerLinks, siteConfig } from "@/lib/data/site";
import { NormasLogo } from "@/components/ui/normas-logo";
import { SocialIcon, socialLabel, type SocialNetwork } from "@/components/ui/social-icons";

function LinkItem({
  href,
  external,
  children,
}: {
  href: string;
  external?: boolean;
  children: React.ReactNode;
}) {
  const cls = "text-sm text-white/70 transition-colors hover:text-normas-gold";
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

export function Footer() {
  return (
    <footer className="bg-normas-charcoal text-white">
      <div className="heritage-strip-bg border-b-4 border-normas-red py-4">
        <p className="text-center font-accent text-2xl text-normas-charcoal">
          {siteConfig.tagline}
        </p>
      </div>

      <div className="container-normas section-pad !py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <NormasLogo size="md" href="/" />
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              {siteConfig.subtagline}
            </p>
            <p className="mt-4 text-sm text-white/70">
              Open Daily: 7am – 8pm
              <br />
              <a href={`tel:${siteConfig.phone.replace(/\D/g, "")}`} className="font-semibold text-normas-gold hover:underline">
                {siteConfig.phone}
              </a>
            </p>
            <div className="mt-4 flex gap-3">
              {(Object.entries(siteConfig.social) as [SocialNetwork, string][]).map(([network, url]) => (
                <a
                  key={network}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white/80 transition-colors hover:border-normas-gold hover:bg-normas-gold/10 hover:text-normas-gold"
                  aria-label={socialLabel(network)}
                >
                  <SocialIcon network={network} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="eyebrow !text-normas-gold">Explore</h3>
            <ul className="mt-4 space-y-2">
              {footerLinks.explore.map((l) => (
                <li key={l.label}>
                  <LinkItem href={l.href} external={"external" in l && l.external}>
                    {l.label}
                  </LinkItem>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="eyebrow !text-normas-gold">About</h3>
            <ul className="mt-4 space-y-2">
              {footerLinks.about.map((l) => (
                <li key={l.label}>
                  <LinkItem href={l.href}>{l.label}</LinkItem>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="eyebrow !text-normas-gold">Connect</h3>
            <ul className="mt-4 space-y-2">
              {footerLinks.connect.map((l) => (
                <li key={l.label}>
                  <LinkItem href={l.href} external={"external" in l && l.external}>
                    {l.label}
                  </LinkItem>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-col gap-2">
              <a href={siteConfig.appStoreUrl} target="_blank" rel="noopener noreferrer" className="btn-cream !text-xs">
                Download iOS App
              </a>
              <a href={siteConfig.playStoreUrl} target="_blank" rel="noopener noreferrer" className="btn-cream !text-xs">
                Download Android App
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center text-xs text-white/50">
          <p>© {new Date().getFullYear()} Norma&apos;s Cafe. All rights reserved. · Dallas, Texas</p>
        </div>
      </div>
    </footer>
  );
}
