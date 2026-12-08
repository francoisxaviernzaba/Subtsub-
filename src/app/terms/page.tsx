import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service — Sub2Sub",
  description: "Terms of service for the SUB2SUB free creator and video discovery directory.",
};

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Terms of Service</h1>
      <p className="text-sm text-ink-500">Last updated: September 4, 2026</p>
      <div className="card p-6 space-y-4 text-sm text-ink-500 leading-relaxed">
        <p>Welcome to Sub2Sub. By using our platform, you agree to these terms of service.</p>
        <h2 className="text-lg font-semibold text-ink-900">1. Acceptance of Terms</h2>
        <p>By accessing or using Sub2Sub, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our platform.</p>
        <h2 className="text-lg font-semibold text-ink-900">2. Eligibility</h2>
        <p>You must be at least 13 years old to use Sub2Sub. By using our platform, you represent and warrant that you meet this age requirement.</p>
        <h2 className="text-lg font-semibold text-ink-900">3. User Conduct</h2>
        <p>You agree not to: (a) use the platform for any illegal purpose; (b) attempt to gain unauthorized access to the platform; (c) interfere with or disrupt the platform; (d) submit misleading, unlawful, or third-party content you do not own; or (e) use listings to solicit, coordinate, or exchange engagement.</p>
        <h2 className="text-lg font-semibold text-ink-900">4. Free Listings and Engagement</h2>
        <p>Creating and browsing listings is free. Listings are provided for discovery only and do not guarantee views, subscribers, likes, watch time, or any other result. SUB2SUB does not sell or reward engagement. You are responsible for ensuring that any content you list complies with YouTube&apos;s terms and applicable law.</p>
        <h2 className="text-lg font-semibold text-ink-900">5. YouTube API Usage</h2>
        <p>Sub2Sub uses the YouTube Data API v3. We are not affiliated with YouTube or Google. Your use of YouTube&apos;s services is subject to YouTube&apos;s Terms of Service.</p>
        <h2 className="text-lg font-semibold text-ink-900">6. Historical Transactions</h2>
        <p>SUB2SUB no longer accepts new payments or issues engagement rewards. Existing records from earlier versions are retained for historical and operational purposes. Contact support for questions about a previous transaction.</p>
        <h2 className="text-lg font-semibold text-ink-900">7. Limitation of Liability</h2>
        <p>Sub2Sub is provided &quot;as is&quot; without warranties of any kind. We are not liable for any damages arising from your use of the platform.</p>
        <h2 className="text-lg font-semibold text-ink-900">8. Changes to Terms</h2>
        <p>We reserve the right to modify these terms at any time. Continued use of the platform after changes constitutes acceptance of the new terms.</p>
      </div>
    </div>
  );
}
