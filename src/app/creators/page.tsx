import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Creators — SUB2SUB",
  description: "Discover YouTube creators who have chosen to list their channels in the free SUB2SUB directory.",
  alternates: { canonical: "https://sub2sub.com/creators" },
};

export default function CreatorsPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Creators</h1>
        <p className="text-sm text-ink-500 mt-1">Creators who have chosen to share their channels in the directory.</p>
      </div>
      <div className="card p-6 space-y-4 text-sm text-ink-500 leading-relaxed">
        <p>SUB2SUB is a directory for creators to share public YouTube channels and videos. Browse listings to find content that genuinely interests you.</p>
        <h2 className="text-lg font-semibold text-ink-900">Featured Creator: kailjeze</h2>
        <p>Visit the <Link href="/creators/kailjeze" className="text-brand-500 hover:underline">kailjeze profile</Link> to see a creator profile listed on the site.</p>
        <h2 className="text-lg font-semibold text-ink-900">Why Creators Choose SUB2SUB</h2>
        <p>Listings are free and intended for discovery only. Sub2Sub does not promise audience growth or exchange rewards for engagement.</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Free YouTube creator listings</li>
          <li>Free public video listings</li>
          <li>Voluntary content discovery</li>
        </ul>
        <h2 className="text-lg font-semibold text-ink-900">Join the Community</h2>
        <p>Creators can connect a YouTube channel and add a free listing. Visitors decide for themselves which content to view or follow.</p>
      </div>
      <div className="text-center">
        <Link href="/creators/kailjeze" className="btn btn-primary mr-2">View kailjeze Profile</Link>
        <Link href="/login" className="btn btn-secondary">Join SUB2SUB</Link>
      </div>
    </div>
  );
}
