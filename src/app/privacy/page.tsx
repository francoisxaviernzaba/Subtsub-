import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — Sub2Sub",
  description: "Privacy policy for the SUB2SUB free creator and video discovery directory.",
};

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Privacy Policy</h1>
      <p className="text-sm text-ink-500">Last updated: September 4, 2026</p>
      <div className="card p-6 space-y-4 text-sm text-ink-500 leading-relaxed">
        <p>Sub2Sub respects your privacy and is committed to protecting your personal data.</p>
        <h2 className="text-lg font-semibold text-ink-900">1. Information We Collect</h2>
        <p>We collect: (a) Account information (email, name, profile picture); (b) YouTube channel information used to verify ownership of creator listings; (c) Usage data needed to operate listings and prevent abuse; and (d) historical transaction records from earlier versions of the service.</p>
        <h2 className="text-lg font-semibold text-ink-900">2. How We Use Your Information</h2>
        <p>We use your information to provide and improve the directory, manage listings, send notifications, prevent fraud and abuse, and analyze platform usage. We do not process new payments or track views and subscriptions as reward tasks.</p>
        <h2 className="text-lg font-semibold text-ink-900">3. Data Sharing</h2>
        <p>We do not sell your personal data. We may share data with service providers that operate the site and with legal authorities when required by law. We no longer use a payment processor for new transactions.</p>
        <h2 className="text-lg font-semibold text-ink-900">4. YouTube Data</h2>
        <p>We use YouTube channel information to verify ownership when creators publish listings. We do not verify subscriptions or watch time as engagement tasks.</p>
        <h2 className="text-lg font-semibold text-ink-900">5. Cookies</h2>
        <p>We use essential cookies for authentication and session management. We do not use tracking cookies for advertising.</p>
        <h2 className="text-lg font-semibold text-ink-900">6. Data Security</h2>
        <p>We implement industry-standard security measures to protect your data. However, no method of transmission over the Internet is 100% secure.</p>
        <h2 className="text-lg font-semibold text-ink-900">7. Your Rights</h2>
        <p>You can request access to, correction of, or deletion of your personal data by contacting us. You can also delete your account at any time.</p>
        <h2 className="text-lg font-semibold text-ink-900">8. Contact</h2>
        <p>For privacy concerns, contact us at privacy@sub2sub.com.</p>
      </div>
    </div>
  );
}
