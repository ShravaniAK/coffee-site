import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the Greenleaf Coffee team.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <h1 className="text-4xl font-bold tracking-tight">Contact</h1>
      <p className="mt-6 text-lg leading-8 text-zinc-600">
        Questions about an order or wholesale? We would love to hear from you.
      </p>
      <dl className="mt-10 space-y-4 text-zinc-700">
        <div>
          <dt className="font-semibold">Email</dt>
          <dd>hello@example.com</dd>
        </div>
        <div>
          <dt className="font-semibold">Address</dt>
          <dd>123 Roastery Lane, Portland, OR</dd>
        </div>
      </dl>
    </div>
  );
}
