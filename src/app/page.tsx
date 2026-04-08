import Link from "next/link";
import { ProgramsSection } from "@/components/programs-section";

const stats = [
  { label: "Clients", value: "500+" },
  { label: "Session Hours", value: "1200+" },
  { label: "Guided Videos", value: "90+" },
];

const benefits = [
  {
    title: "Eliminate Wrinkles",
    points: [
      "Boost collagen and elastin naturally",
      "Reduce signs of ageing without invasive procedures",
    ],
  },
  {
    title: "Improve Circulation",
    points: [
      "Activate lymphatic drainage for a depuffed face",
      "Increase blood flow and oxygenation",
    ],
  },
  {
    title: "Reduce Stress",
    points: [
      "Stimulate acupressure points and release tension",
      "Support deeper breathing and better sleep",
    ],
  },
];

const testimonials = [
  {
    name: "Debby",
    country: "UK",
    feedback:
      "Face yoga with Ankita feels natural and effective. The routines are simple to follow and I can already see improved tone and symmetry.",
  },
  {
    name: "Prachi",
    country: "India",
    feedback:
      "Loved the one-on-one guidance. Ankita explained every movement clearly and helped me build a routine that actually fits my day.",
  },
  {
    name: "Anju",
    country: "UK",
    feedback:
      "My facial stiffness has reduced and my expression feels more alive now. The techniques are practical and easy to continue daily.",
  },
];

const signatureRituals = [
  {
    title: "Morning Lift Ritual",
    detail: "7-minute de-puff + contour flow to start your day fresh.",
  },
  {
    title: "Jawline Release",
    detail: "Targeted massage and stretch drills for jaw tension relief.",
  },
  {
    title: "Evening Glow Reset",
    detail: "Calming breathwork and facial acupressure before sleep.",
  },
];

const transformationPath = [
  "Choose your face yoga program",
  "Get guided routines and support",
  "Track visible progress week by week",
];

export default function Home() {
  return (
    <div className="flex flex-col">
      <section className="relative overflow-hidden border-b border-rose-100 bg-gradient-to-br from-rose-100 via-white to-orange-50">
        <div className="section-shell grid gap-10 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-24">
          <div className="space-y-6">
            <p className="inline-flex rounded-full bg-rose-200/60 px-4 py-1 text-sm font-semibold tracking-wide text-rose-900">
              GET SET GLOW
            </p>
            <h1 className="text-4xl font-semibold text-rose-950 sm:text-5xl lg:text-6xl">
              Be your best beautiful with Ankita Tyagi
            </h1>
            <p className="max-w-2xl text-base text-rose-900/80 sm:text-lg">
              Ankita combines face yoga, breathwork, massage techniques, and
              lifestyle guidance so you can achieve healthy, lifted skin and a
              naturally radiant look.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#programs"
                className="rounded-full bg-rose-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-rose-800"
              >
                Explore Programs
              </a>
              <Link
                href="/contact"
                className="rounded-full border border-rose-300 bg-white px-6 py-3 text-sm font-semibold text-rose-900 transition hover:border-rose-500"
              >
                Contact Us
              </Link>
            </div>
          </div>

          <aside className="relative overflow-hidden rounded-3xl border border-rose-200 bg-white/95 p-6 shadow-lg sm:p-8">
            <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-rose-200/50 blur-2xl" />
            <div className="absolute -bottom-10 left-2 h-24 w-24 rounded-full bg-orange-100/70 blur-2xl" />
            <h2 className="text-2xl font-semibold text-rose-950 sm:text-3xl">
              Ankita’s Glow Story
            </h2>
            <p className="mt-4 text-sm text-rose-900/80 sm:text-base">
              Ankita has dedicated years to yoga, mindful movement, and natural
              wellness. As a certified face yoga coach, she now helps women
              reduce facial tension, improve skin vitality, and feel confident
              without depending on invasive treatments.
            </p>
            <div className="mt-6 grid grid-cols-3 gap-3">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-rose-50 p-3 text-center"
                >
                  <p className="text-lg font-bold text-rose-900 sm:text-xl">
                    {stat.value}
                  </p>
                  <p className="text-xs uppercase tracking-wide text-rose-700">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-5 grid gap-2 sm:grid-cols-2">
              <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-3">
                <p className="text-xs font-semibold uppercase tracking-widest text-rose-600">
                  Natural Method
                </p>
                <p className="mt-1 text-sm text-rose-900/80">
                  No invasive treatments, only mindful face training.
                </p>
              </div>
              <div className="rounded-2xl border border-rose-200 bg-orange-50/70 p-3">
                <p className="text-xs font-semibold uppercase tracking-widest text-rose-600">
                  Global Clients
                </p>
                <p className="mt-1 text-sm text-rose-900/80">
                  Personalized coaching for India + international learners.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section id="about" className="py-14 sm:py-16 lg:py-20">
        <div className="section-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-600">
              Why Face Yoga @ Ankita Tyagi?
            </p>
            <h2 className="text-3xl text-rose-950 sm:text-4xl">
              A holistic path to natural anti-ageing and wellbeing
            </h2>
            <p className="text-sm text-rose-900/80 sm:text-base">
              Ankita’s approach goes beyond facial exercises. Each routine is
              designed to improve muscle tone, stimulate circulation, and
              support inner calm through breath awareness and mindful self-care.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {benefits.map((benefit) => (
              <article
                key={benefit.title}
                className="rounded-2xl border border-rose-200 bg-white p-6 shadow-sm"
              >
                <h3 className="text-xl font-semibold text-rose-900">
                  {benefit.title}
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-rose-900/80">
                  {benefit.points.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span aria-hidden className="mt-1 text-rose-600">
                        •
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-6 sm:pb-8 lg:pb-10">
        <div className="section-shell">
          <div className="grid gap-4 md:grid-cols-3">
            {signatureRituals.map((ritual) => (
              <article
                key={ritual.title}
                className="rounded-3xl border border-rose-200 bg-gradient-to-br from-white to-rose-50 p-6 shadow-sm"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-600">
                  Signature Ritual
                </p>
                <h3 className="mt-2 text-xl text-rose-950">{ritual.title}</h3>
                <p className="mt-2 text-sm text-rose-900/80">{ritual.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="testimonials"
        className="border-y border-rose-100 bg-rose-50/60 py-14 sm:py-16 lg:py-20"
      >
        <div className="section-shell space-y-8">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-600">
              Happy Faces
            </p>
            <h2 className="mt-2 text-3xl text-rose-950 sm:text-4xl">
              What clients say about Ankita
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <article
                key={`${testimonial.name}-${testimonial.country}`}
                className="rounded-2xl border border-rose-200 bg-white p-6 shadow-sm"
              >
                <p className="text-sm text-rose-900/85">{testimonial.feedback}</p>
                <p className="mt-4 text-base font-semibold text-rose-900">
                  {testimonial.name}
                </p>
                <p className="text-xs uppercase tracking-wider text-rose-600">
                  {testimonial.country}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ProgramsSection />

      <section className="py-12 sm:py-14 lg:py-16">
        <div className="section-shell">
          <div className="rounded-3xl border border-rose-200 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-600">
              Your Transformation Path
            </p>
            <div className="mt-5 grid gap-3 md:grid-cols-3">
              {transformationPath.map((item, index) => (
                <div
                  key={item}
                  className="rounded-2xl border border-rose-200 bg-rose-50/60 p-4"
                >
                  <p className="text-xs font-bold text-rose-700">
                    Step {index + 1}
                  </p>
                  <p className="mt-1 text-sm text-rose-900/85">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-14 sm:py-16 lg:py-20">
        <div className="section-shell">
          <div className="rounded-3xl border border-rose-200 bg-gradient-to-r from-rose-100 to-orange-50 p-8 text-center sm:p-12">
            <h2 className="text-3xl text-rose-950 sm:text-4xl">
              Let us support your glow journey
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-rose-900/80 sm:text-base">
              Have questions, feedback, or complaints? Send us a message and it
              will be delivered directly to our support email.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex rounded-full bg-rose-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-rose-800"
            >
              Open Contact Form
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
