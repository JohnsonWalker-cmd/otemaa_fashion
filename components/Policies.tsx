import { SectionHeading } from "@/components/SectionHeading";
import { policies } from "@/content/site";

export function Policies() {
  return (
    <section aria-labelledby="policies" className="px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="policies"
          eyebrow="Good to know"
          title="Our policies"
          description="Please read these before placing an order."
        />
        <dl className="mt-10 grid gap-6 sm:grid-cols-2">
          {policies.map((policy) => (
            <div key={policy.title} className="rounded-xl border border-navy-900/10 bg-white p-6">
              <dt className="text-lg font-semibold text-navy-900">{policy.title}</dt>
              <dd className="mt-2 text-ink/80">{policy.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
