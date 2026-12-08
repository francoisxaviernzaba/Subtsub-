import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Video Discovery and Audience Network — SUB2SUB",
  description: "Discover public YouTube videos and creator channels listed for free on SUB2SUB.",
};

export default function VideoDiscoveryPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Video Discovery and Audience Network</h1>
        <p className="text-sm text-ink-500 mt-1">Find videos and channels that genuinely interest you.</p>
      </div>
      <div className="card p-6 space-y-4 text-sm text-ink-500 leading-relaxed">
        <p>SUB2SUB is a free directory for public YouTube videos and creator channels. Creators can list content they own, and visitors can browse listings without any obligation to interact.</p>
        <h2 className="text-lg font-semibold text-ink-900">Discover Relevant Content</h2>
        <p>Browse video and channel listings and open the YouTube page when you choose. A listing does not guarantee that anyone will view, subscribe to, or otherwise engage with the content.</p>
        <h2 className="text-lg font-semibold text-ink-900">Build Your Audience Network</h2>
        <p>There are no subscribe-for-subscribe tasks or engagement rewards. Do not interact with content unless you genuinely want to.</p>
        <h2 className="text-lg font-semibold text-ink-900">Platform Verification</h2>
        <p>We never ask for your YouTube password. Channel ownership is checked when creators add listings; views and subscriptions are not tracked or verified as tasks.</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Browse free video and creator listings</li>
          <li>Open public content on YouTube</li>
          <li>List a channel or video you own</li>
          <li>Pause or remove your listings</li>
        </ul>
      </div>
      <div className="text-center">
        <Link href="/how-it-works" className="btn btn-primary mr-2">Learn How It Works</Link>
        <Link href="/s2s" className="btn btn-secondary">Browse listings</Link>
      </div>
    </div>
  );
}
