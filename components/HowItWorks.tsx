import { SectionHeading } from "@/components/SectionHeading";
import { howItWorks } from "@/content/site";

export function HowItWorks() {
  return (
    <section aria-labelledby="how-it-works" className="px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="how-it-works"
          eyebrow="Custom orders"
          title="How it works"
          description="From your idea to a finished outfit in four simple steps."
        />
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {howItWorks.map((step, index) => (
            <li key={step.title} className="rounded-xl border border-navy-900/10 bg-white p-6">
              <span className="inline-flex size-10 items-center justify-center rounded-full bg-navy-900 font-serif text-lg font-bold text-gold-400">
                {index + 1}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-navy-900">{step.title}</h3>
              <p className="mt-2 text-ink/80">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
