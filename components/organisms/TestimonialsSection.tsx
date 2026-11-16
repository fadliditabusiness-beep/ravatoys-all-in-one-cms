import SectionHeading from "@/components/atoms/SectionHeading";
import TestimonialCard from "@/components/molecules/TestimonialCard";
import RevealOnScroll from "@/components/atoms/RevealOnScroll";
import { getTestimonials } from "@/lib/data";

export default async function TestimonialsSection() {
  const testimonials = await getTestimonials();
  return (
    <section id="testimonials" className="py-section-gap px-margin-mobile md:px-margin-desktop">
      <div className="max-w-container-max mx-auto">
        <SectionHeading
          title="What Our Community Says"
          subtitle="Real stories from parents who've seen the RAVA spark."
          align="center"
          className="mb-16"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
          {testimonials.map((testimonial, i) => (
            <RevealOnScroll key={testimonial.name} delay={i * 80}>
              <TestimonialCard {...testimonial} />
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
