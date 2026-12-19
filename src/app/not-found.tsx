import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="font-serif text-3xl font-medium leading-[1.15] tracking-[-0.02em] md:text-4xl">That page is not here</h1>
      <p className="mt-3 font-sans text-base font-normal leading-[1.65] text-stone-700">The calculator or page may have moved.</p>
      <Link href="/" className="mt-6 inline-block text-primary underline">
        Back to the calculators
      </Link>
    </div>
  );
}
