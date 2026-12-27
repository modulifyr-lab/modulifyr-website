import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-background text-on-background py-24">
      <div className="container-custom flex flex-col items-center gap-5 text-center">
        <h1 className="text-3xl font-bold sm:text-4xl">We could not find that page</h1>
        <p className="text-on-surface-variant">The link may be old or mistyped.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/" className="bg-cta text-on-cta rounded-full px-7 py-3 font-semibold">
            Go to the home page
          </Link>
          <Link
            href="/services"
            className="border-cta text-cta rounded-full border px-7 py-3 font-semibold"
          >
            See our services
          </Link>
        </div>
      </div>
    </section>
  );
}
