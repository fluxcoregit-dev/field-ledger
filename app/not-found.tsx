import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="font-heading text-4xl">That page is not here</h1>
      <p className="mt-3 text-muted-foreground">The calculator or page may have moved.</p>
      <Link href="/" className="mt-6 inline-block text-primary underline">
        Back to the calculators
      </Link>
    </div>
  );
}
