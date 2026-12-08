import { Metadata } from "next";
import { FAQSchema } from "@/components/schema";

export const metadata: Metadata = {
  title: "Frequently Asked Questions · SUB2SUB",
  description: "Answers about free creator and YouTube video listings, voluntary discovery, and account safety on SUB2SUB.",
};

const faqs = [
  {
    question: "What is SUB2SUB?",
    answer: "SUB2SUB is a free directory where creators can list YouTube channels and videos, and visitors can discover public content.",
  },
  {
    question: "Are listings or promotions paid?",
    answer: "No. Creating and browsing listings is free. Coin balances, coin purchases, paid campaigns, and engagement rewards are no longer offered.",
  },
  {
    question: "How do I list a video or channel?",
    answer: "Sign in, connect your YouTube channel, and use My Listings. Channel ownership is checked before a channel or video can be listed.",
  },
  {
    question: "Does a listing guarantee views or subscribers?",
    answer: "No. Listings are for discovery only. Visitors choose whether to open or interact with content; SUB2SUB does not buy, sell, or guarantee views, subscribers, likes, or watch time.",
  },
  {
    question: "Can I pay someone or earn rewards for engagement?",
    answer: "No. The directory does not support paid engagement, watch/subscribe tasks, or rewards for interacting with listings. Do not list content that asks visitors to exchange engagement.",
  },
  {
    question: "What about purchases from an older version?",
    answer: "New purchases are disabled. If you have a question about a transaction from an earlier version, contact support@sub2sub.com with the transaction details.",
  },
  {
    question: "How do I remove a listing?",
    answer: "Open My Listings and pause a listing to hide it, or remove it when you no longer want it shown.",
  },
  {
    question: "How do I contact support?",
    answer: "Use the Support page after signing in or email support@sub2sub.com.",
  },
];

export default function FAQPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Frequently Asked Questions</h1>
        <p className="text-sm text-ink-500">Everything you need to know about SUB2SUB and growing your YouTube channel.</p>
      </div>
      <div className="space-y-3">
        {faqs.map((faq, i) => (
          <div key={i} className="card p-5">
            <h3 className="font-semibold text-base mb-2">{faq.question}</h3>
            <p className="text-sm text-ink-500 leading-relaxed">{faq.answer}</p>
          </div>
        ))}
      </div>
      <FAQSchema faqs={faqs} />
    </div>
  );
}
