import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About — Sub2Sub",
  description: "SUB2SUB is a free directory for discovering and listing YouTube creators and videos.",
};

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">About Sub2Sub</h1>
        <p className="text-sm text-ink-500 mt-1">Free listings. Voluntary discovery. No engagement guarantees.</p>
      </div>
      <div className="card p-6 space-y-4 text-sm text-ink-500 leading-relaxed">
        <p>Sub2Sub (2Sub) is a free directory where creators can list YouTube channels and videos, and visitors can discover public content.</p>
        <p>Creators verify ownership of a connected YouTube channel before listing content. Visitors choose whether to open or interact with listings; Sub2Sub does not guarantee engagement or growth.</p>
        <h2 className="text-lg font-semibold text-ink-900">Our Mission</h2>
        <p>We believe creator discovery should be clear and voluntary. Listings are provided for discovery only, and the platform does not sell or reward views, watch time, subscriptions, likes, or comments.</p>
        <h2 className="text-lg font-semibold text-ink-900">Ownership and Privacy</h2>
        <p>Channel ownership is checked when creators make listings. We never ask for your YouTube password. Opening or interacting with content is not tracked as a reward task.</p>
        <h2 className="text-lg font-semibold text-ink-900">Platform Features</h2>
        <ul className="list-disc pl-5 space-y-1">
          <li>Free creator and video listings</li>
          <li>Public directory for voluntary discovery</li>
          <li>Listing controls for creators</li>
          <li>No paid promotion or engagement rewards</li>
          <li>Free creator tools and calculators</li>
        </ul>
      </div>
      <div className="text-center">
        <Link href="/s2s" className="btn btn-primary">Browse the directory</Link>
      </div>
    </div>
  );
}
