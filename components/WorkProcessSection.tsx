import SectionWrapper from "./SectionWrapper";
import Card from "./Card";

export default function WorkProcessSection() {
  const steps = [
    {
      number: "01",
      title: "Discovery",
      description: "Understanding your goals and requirements to create the perfect solution.",
    },
    {
      number: "02",
      title: "Design",
      description: "Creating beautiful, user-friendly designs that align with your brand.",
    },
    {
      number: "03",
      title: "Development",
      description: "Building robust, scalable solutions using modern technologies.",
    },
    {
      number: "04",
      title: "Launch",
      description: "Deploying and optimizing for the best possible user experience.",
    },
  ];

  return (
    <SectionWrapper id="process">
      <div className="text-center mb-16 md:mb-20">
        <h2 className="text-3xl md:text-[36px] font-semibold text-gray-900 mb-6 leading-[1.3]">
          My Work Process
        </h2>
        <p className="text-[18px] text-gray-600 max-w-2xl mx-auto leading-[1.75]">
          A systematic approach to delivering exceptional results
        </p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
        {steps.map((step) => (
          <Card key={step.number}>
            <div className="text-purple text-3xl font-bold mb-4">
              {step.number}
            </div>
            <h3 className="text-[20px] font-semibold text-gray-900 mb-3 leading-[1.3]">
              {step.title}
            </h3>
            <p className="text-[16px] text-gray-600 leading-[1.75]">
              {step.description}
            </p>
          </Card>
        ))}
      </div>
    </SectionWrapper>
  );
}

