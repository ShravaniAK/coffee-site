import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "The story behind Greenleaf Coffee.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <h1 className="text-4xl font-bold tracking-tight">About us</h1>
      <p className="mt-6 text-lg leading-8 text-zinc-600">
        Greenleaf Coffee started in 2019 as a tiny roaster in a garage. Today we work with
        twelve partner farms across Colombia, Ethiopia and Guatemala, and we still roast
        every batch by hand.
      </p>
      <p className="mt-4 text-lg leading-8 text-zinc-600">
        We believe great coffee should be good for everyone involved, from the people who
        grow it to the people who drink it.
      </p>
    </div>
  );
}
