import Link from "next/link";

const features = [
  {
    title: "Ethically sourced",
    body: "We buy directly from farmers and pay well above fair-trade prices.",
  },
  {
    title: "Roasted weekly",
    body: "Every bag is roasted in small batches and shipped within 48 hours.",
  },
  {
    title: "Free delivery",
    body: "Free shipping on all subscriptions, with no minimum order.",
  },
];

export default function Home() {
  return (
    <>
      <section className="bg-zinc-50">
        <div className="mx-auto max-w-5xl px-6 py-24 text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Fresh coffee, delivered to your door
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-600">
            Small-batch beans from farms we know by name, roasted fresh every week.
          </p>
          <Link
            href="/contact"
            className="mt-10 inline-block rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white hover:bg-zinc-700"
          >
            Get in touch
          </Link>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-8 px-6 py-20 sm:grid-cols-3">
        {features.map((feature) => (
          <div key={feature.title} className="rounded-2xl border border-zinc-200 p-6">
            <h2 className="text-lg font-semibold">{feature.title}</h2>
            <p className="mt-2 text-zinc-600">{feature.body}</p>
          </div>
        ))}
      </section>
    </>
  );
}
