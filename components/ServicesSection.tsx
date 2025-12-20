import SectionWrapper from "./SectionWrapper";
import Card from "./Card";

export default function ServicesSection() {
  const services = [
    {
      title: "Web Development",
      description: "Building modern, responsive websites and web applications using the latest technologies.",
    },
    {
      title: "UI/UX Design",
      description: "Creating intuitive and beautiful user interfaces that enhance user experience.",
    },
    {
      title: "Frontend Engineering",
      description: "Developing robust frontend solutions with clean, maintainable code.",
    },
  ];

  return (
    <SectionWrapper id="services" className="bg-gray-50">
      <div className="text-center mb-16 md:mb-20">
        <h2 className="text-3xl md:text-[36px] font-semibold text-gray-900 mb-6 leading-[1.3]">
          Services
        </h2>
        <p className="text-[18px] text-gray-600 max-w-2xl mx-auto leading-[1.75]">
          What I can help you with
        </p>
      </div>
      <div className="grid md:grid-cols-3 gap-6 md:gap-8">
        {services.map((service, index) => (
          <Card key={index}>
            <h3 className="text-[20px] font-semibold text-gray-900 mb-4 leading-[1.3]">
              {service.title}
            </h3>
            <p className="text-[16px] text-gray-600 leading-[1.75]">
              {service.description}
            </p>
          </Card>
        ))}
      </div>
    </SectionWrapper>
  );
}

