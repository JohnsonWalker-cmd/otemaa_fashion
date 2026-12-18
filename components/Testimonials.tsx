import { SectionHeading } from "@/components/SectionHeading";
import { testimonials } from "@/content/site";

export function Testimonials() {
  return (
    <section aria-labelledby="testimonials" className="bg-navy-900 px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="testimonials"
          eyebrow="Happy customers"
          title="What our customers say"
          tone="dark"
        />
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <li key={testimonial.name}>
              <figure className="h-full rounded-xl border border-gold-400/30 bg-navy-800 p-6">
                <blockquote className="text-lg text-cream">“{testimonial.quote}”</blockquote>
                <figcaption className="mt-4">
                  <span className="font-semibold text-gold-400">{testimonial.name}</span>
                  <span className="block text-sm text-cream/75">{testimonial.detail}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
