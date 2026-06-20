import Link from "next/link";
import Image from "next/image";
import { awards } from "@/lib/data/content";
import { siteConfig } from "@/lib/data/site";
import { SectionImageBg } from "@/components/ui/section-image-bg";

const vipImage =
  "https://normascafe.com/spillover/proto/normascafe/images/gallery/restaurant/gallery6.webp";

export function AwardsSection() {
  return (
    <section className="section-pad section-bg-white border-t-4 border-normas-red">
      <div className="container-normas">
        <div className="text-center">
          <p className="eyebrow">Recognition</p>
          <h2 className="display-heading mt-2">Awards &amp; recognition</h2>
        </div>
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {awards.map((a) => (
            <div key={`${a.source}-${a.title}`} className="heritage-border bg-normas-cream/50 p-5 text-center">
              <p className="text-[10px] font-bold uppercase tracking-widest text-normas-red">{a.source}</p>
              <p className="mt-2 font-display text-sm leading-snug">{a.title}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center">
          <a href={siteConfig.reviewsUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-normas-red hover:underline">Leave a Review →</a>
        </p>
      </div>
    </section>
  );
}

export function VipSection() {
  return (
    <SectionImageBg image={vipImage} overlay="cream" className="section-pad section-bg-tan border-y-4 border-normas-red">
      <div className="container-normas grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="eyebrow">VIP Club</p>
          <h2 className="display-heading mt-2">Join the Norma&apos;s family</h2>
          <p className="mt-4 text-normas-brown">
            Sign up for exclusive offers and invites. Tell us your birthday, anniversary, and favorite location — we&apos;ll make every visit feel personal.
          </p>
          <Link href="/mailing-list" className="btn-primary mt-6">Join VIP Club</Link>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden heritage-border bg-white shadow-lg lg:aspect-auto lg:min-h-[280px]">
          <Image
            src="https://normascafe.com/spillover/proto/normascafe/images/design/gift-card.webp"
            alt="Norma's Cafe VIP Club"
            fill
            className="object-cover"
            sizes="50vw"
            unoptimized
          />
        </div>
      </div>
    </SectionImageBg>
  );
}

export function InstagramSection() {
  return (
    <section className="section-pad bg-normas-charcoal text-white">
      <div className="container-normas text-center">
        <p className="eyebrow !text-normas-gold">Follow Along</p>
        <h2 className="display-heading mt-2">@normascafe</h2>
        <p className="mx-auto mt-4 max-w-lg text-white/70">
          Daily specials, community events, Mile-High Pies, and Oak Cliff hospitality — straight from our kitchen to your feed.
        </p>
        <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8 !bg-normas-gold !text-normas-charcoal">
          Follow on Instagram
        </a>
      </div>
    </section>
  );
}
