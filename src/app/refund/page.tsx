import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund Policy — Sub2Sub",
  description: "Information about payments from earlier versions of SUB2SUB.",
};

export default function RefundPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Past Transactions</h1>
      <p className="text-sm text-ink-500">Last updated: September 4, 2026</p>
      <div className="card p-6 space-y-4 text-sm text-ink-500 leading-relaxed">
        <p>SUB2SUB no longer accepts payments or sells coins. If you have a question about a transaction made through an earlier version of the service, contact support with the date and available transaction reference.</p>
        <h2 className="text-lg font-semibold text-ink-900">Contact Support</h2>
        <p>Email <a href="mailto:support@sub2sub.com" className="text-brand-600 hover:underline">support@sub2sub.com</a> for help with a historical transaction.</p>
      </div>
    </div>
  );
}
