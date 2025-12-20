import SectionWrapper from "./SectionWrapper";

export default function ClientsSection() {
  const clients = [
    "Client One",
    "Client Two",
    "Client Three",
    "Client Four",
    "Client Five",
    "Client Six",
  ];

  return (
    <SectionWrapper id="clients">
      <div className="text-center mb-16 md:mb-20">
        <h2 className="text-3xl md:text-[36px] font-semibold text-gray-900 mb-6 leading-[1.3]">
          Clients
        </h2>
        <p className="text-[18px] text-gray-600 max-w-2xl mx-auto leading-[1.75]">
          Trusted by amazing companies
        </p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 md:gap-12">
        {clients.map((client, index) => (
          <div
            key={index}
            className="flex items-center justify-center h-16 text-gray-400 font-medium"
          >
            {client}
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}

