import SectionWrapper from "./SectionWrapper";
import Card from "./Card";

export default function TestimonialSection() {
  const testimonials = [
    {
      quote: "Working with this team was an absolute pleasure. The attention to detail and dedication to quality is unmatched.",
      author: "John Smith",
      role: "CEO, Company Name",
    },
    {
      quote: "The project exceeded our expectations. The design is beautiful and the implementation is flawless.",
      author: "Jane Doe",
      role: "Founder, Startup Inc",
    },
  ];

  return (
    <SectionWrapper id="testimonials" className="bg-gray-50">
      <div className="text-center mb-16 md:mb-20">
        <h2 className="text-3xl md:text-[36px] font-semibold text-gray-900 mb-6 leading-[1.3]">
          Testimonials
        </h2>
        <p className="text-[18px] text-gray-600 max-w-2xl mx-auto leading-[1.75]">
          What clients say about working with me
        </p>
      </div>
      <div className="grid md:grid-cols-2 gap-6 md:gap-8">
        {testimonials.map((testimonial, index) => (
          <Card key={index}>
            <p className="text-[18px] text-gray-600 mb-6 leading-[1.75]">
              "{testimonial.quote}"
            </p>
            <div>
              <div className="font-semibold text-gray-900">
                {testimonial.author}
              </div>
              <div className="text-sm text-gray-600">
                {testimonial.role}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </SectionWrapper>
  );
}

