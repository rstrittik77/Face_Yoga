import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckoutForm } from "@/components/checkout-form";
import { getProgramById } from "@/lib/products";

type CheckoutPageProps = {
  params: Promise<{
    programId: string;
  }>;
};

export default async function CheckoutPage({ params }: CheckoutPageProps) {
  const { programId } = await params;
  const program = getProgramById(programId);

  if (!program) {
    notFound();
  }

  return (
    <section className="py-12 sm:py-14 lg:py-16">
      <div className="section-shell space-y-5">
        <Link
          href="/#programs"
          className="inline-flex items-center rounded-full border border-rose-200 bg-white px-4 py-1.5 text-xs font-semibold tracking-wide text-rose-800 transition hover:border-rose-400"
        >
          ← Back to Programs
        </Link>
        <CheckoutForm program={program} />
      </div>
    </section>
  );
}
