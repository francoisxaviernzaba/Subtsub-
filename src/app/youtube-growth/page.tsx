import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "YouTube Growth Strategies — SUB2SUB",
  description: "Proven YouTube growth strategies to increase subscribers, watch time, and engagement. Start your journey with SUB2SUB today.",
};

export default function YouTubeGrowthPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">YouTube Growth Strategies</h1>
        <p className="text-sm text-ink-500 mt-1">Proven methods to grow your channel, increase watch time, and build a loyal audience.</p>
      </div>
      <div className="card p-6 space-y-4 text-sm text-ink-500 leading-relaxed">
        <p>Growing a YouTube channel takes consistent content planning and understanding your audience. SUB2SUB offers a free creator directory for discovery, but does not sell or guarantee views, watch time, or subscribers.</p>
        <h2 className="text-lg font-semibold text-ink-900">Core Growth Strategies</h2>
        <p>Consistency is the foundation of YouTube growth. Upload on a regular schedule so your audience knows when to expect new content. Optimize your titles and thumbnails to improve click-through rates. Use relevant tags and descriptions to help YouTube understand your content. And most importantly, create content that provides value — whether that is entertainment, education, or inspiration.</p>
        <h2 className="text-lg font-semibold text-ink-900">Understand Your Audience</h2>
        <p>Use YouTube Studio analytics to learn which topics and formats keep your intended audience interested. Avoid buying or exchanging engagement; it does not replace genuine audience interest.</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Upload consistently on a fixed schedule</li>
          <li>Optimize titles, thumbnails, and descriptions</li>
          <li>Engage with your audience through comments and community posts</li>
          <li>Analyze performance with YouTube Studio and our tools</li>
        </ul>
        <h2 className="text-lg font-semibold text-ink-900">Tools for Growth</h2>
        <p>SUB2SUB offers a suite of free tools to support your growth journey. Use our <Link href="/tools/watch-time-calculator" className="text-brand-500 hover:underline">watch time calculator</Link> to estimate how much watch time you need for monetization. Try the <Link href="/youtube-title-generator" className="text-brand-500 hover:underline">title generator</Link> to craft compelling titles that drive clicks. And check out our <Link href="/tools/4000-watch-hours-planner" className="text-brand-500 hover:underline">4000 watch hours planner</Link> to map out your path to the Partner Program.</p>
      </div>
      <div className="text-center">
        <Link href="/s2s" className="btn btn-primary mr-2">Browse creators</Link>
        <Link href="/guides" className="btn btn-secondary">Browse Guides</Link>
      </div>
    </div>
  );
}
