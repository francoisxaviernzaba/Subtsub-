import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How It Works — Sub2Sub",
  description: "Learn how to browse and create free creator and YouTube video listings on SUB2SUB.",
};

export default function HowItWorksPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">How Sub2Sub Works</h1>
        <p className="text-sm text-ink-500 mt-1">A free directory for creators and visitors. Listings do not promise engagement.</p>
      </div>
      <div className="grid sm:grid-cols-3 gap-6">
        {[
          { title: "Browse", body: "Explore public YouTube videos and creator channels listed by their owners.", icon: "1" },
          { title: "Choose", body: "Open content only when you are genuinely interested. Viewing and subscribing are always voluntary.", icon: "2" },
          { title: "List for free", body: "Connect your YouTube channel to verify ownership, then share a channel or video listing.", icon: "3" },
        ].map((s) => (
          <div key={s.title} className="card p-5 text-center">
            <div className="size-12 rounded-full bg-brand-500 text-white grid place-items-center text-xl font-extrabold mx-auto mb-3">{s.icon}</div>
            <div className="font-semibold mb-1">{s.title}</div>
            <div className="text-sm text-ink-500">{s.body}</div>
          </div>
        ))}
      </div>
      <div className="card p-6 space-y-4">
        <h2 className="text-lg font-semibold">Why Sub2Sub is Different</h2>
        <div className="grid sm:grid-cols-2 gap-4 text-sm text-ink-500">
          <div className="chip py-2 px-3">Free to list</div>
          <div className="chip py-2 px-3">Creator ownership checks</div>
          <div className="chip py-2 px-3">Voluntary discovery</div>
          <div className="chip py-2 px-3">No engagement guarantees</div>
        </div>
        <p className="text-sm text-ink-500">SUB2SUB is a discovery directory, not an engagement exchange. We verify channel ownership for listings but do not verify or reward views, subscriptions, likes, or watch time.</p>
      </div>
      <div className="text-center">
        <Link href="/s2s" className="btn btn-primary">Browse the directory</Link>
      </div>
    </div>
  );
}
