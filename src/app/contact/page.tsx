import { ContactForm } from "@/components/contact-form";

export default function ContactPage() {
  return (
    <section className="py-14 sm:py-16 lg:py-20">
      <div className="section-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-600">
            Get in Touch
          </p>
          <h1 className="text-3xl text-rose-950 sm:text-4xl">
            Queries, feedback, and complaints
          </h1>
          <p className="text-sm text-rose-900/80 sm:text-base">
            Fill in the form and your message will be delivered to{" "}
            <strong>rstrittik93@gmail.com</strong>.
          </p>
          <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-900/85">
            <p className="font-semibold text-rose-950">Support email</p>
            <p className="mt-1">rstrittik93@gmail.com</p>
            <p className="mt-4 font-semibold text-rose-950">Response window</p>
            <p className="mt-1">Typically within 24-48 hours</p>
          </div>
        </div>

        <div className="rounded-3xl border border-rose-200 bg-white p-6 shadow-sm sm:p-8">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
