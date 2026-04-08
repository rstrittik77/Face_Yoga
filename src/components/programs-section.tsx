import Link from "next/link";
import { programs } from "@/lib/products";

export function ProgramsSection() {
  return (
    <section id="programs" className="py-14 sm:py-16 lg:py-20">
      <div className="section-shell space-y-7">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-600">
            Glow Programs
          </p>
          <h2 className="mt-2 text-3xl text-rose-950 sm:text-4xl">
            Choose your transformation plan
          </h2>
          <p className="mx-auto mt-2 max-w-3xl text-sm text-rose-900/80 sm:text-base">
            Click Buy Now to continue to a secure details page and then proceed
            to Razorpay checkout.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {programs.map((program) => (
            <article
              key={program.id}
              className="flex h-full flex-col rounded-2xl border border-rose-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <h3 className="text-2xl font-semibold text-rose-900">
                {program.name}
              </h3>
              <p className="mt-3 flex-1 text-sm text-rose-900/80">
                {program.description}
              </p>
              <p className="mt-4 text-xl font-bold text-rose-950">
                {program.priceDisplay}
              </p>
              <Link
                href={`/checkout/${program.id}`}
                className="mt-4 inline-flex items-center justify-center rounded-full bg-rose-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-800"
              >
                Buy Now
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
