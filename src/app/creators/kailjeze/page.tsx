import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "kailjeze — SUB2SUB Creator Profile",
  description: "Meet kailjeze, a creator profile listed in the SUB2SUB YouTube discovery directory.",
  alternates: { canonical: "https://sub2sub.com/creators/kailjeze" },
};

export default function KailjezeProfilePage() {
  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">kailjeze</h1>
        <p className="text-sm text-ink-500 mt-1">A creator profile in the SUB2SUB directory.</p>
      </div>
      <div className="card p-6 space-y-4 text-sm text-ink-500 leading-relaxed">
        <p>kailjeze is a creator profile on SUB2SUB. The directory does not track creator growth or verify engagement.</p>
        <h2 className="text-lg font-semibold text-ink-900">Growth Strategy</h2>
        <p>kailjeze focuses on creating high-value content that resonates with a specific niche. Posting consistently and optimizing titles and thumbnails can help viewers understand what a video offers. Sub2Sub listings are for discovery only and do not guarantee views or influence YouTube&apos;s recommendations.</p>
        <h2 className="text-lg font-semibold text-ink-900">Community Engagement</h2>
        <p>Creators can share a free channel or video listing in the directory. Sub2Sub does not reward views, subscriptions, or other engagement.</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Consistent, high-quality content</li>
          <li>Optimized titles and thumbnails</li>
          <li>Active community participation</li>
          <li>Strong subscriber retention</li>
        </ul>
        <h2 className="text-lg font-semibold text-ink-900">Lessons from kailjeze</h2>
        <p>For practical content planning tips, explore our <Link href="/guides" className="text-brand-500 hover:underline">creator guides</Link> and use the <Link href="/tools/channel-growth-audit" className="text-brand-500 hover:underline">channel growth audit</Link>. A directory listing does not guarantee growth.</p>
      </div>
      <div className="text-center">
        <Link href="/creators" className="btn btn-secondary mr-2">All Creators</Link>
        <Link href="/s2s" className="btn btn-primary">Browse listings</Link>
      </div>
    </div>
  );
}
