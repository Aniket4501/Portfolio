import SectionWrapper from "./SectionWrapper";

export default function AboutSection() {
  return (
    <SectionWrapper id="about" className="bg-gray-50">
      <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
          <div className="w-full h-full bg-gray-200 flex items-center justify-center">
            <span className="text-gray-400">About Image</span>
          </div>
        </div>
        <div>
          <h2 className="text-3xl md:text-[36px] font-semibold text-gray-900 mb-6 leading-[1.3]">
            About Me
          </h2>
          <p className="text-[18px] text-gray-600 mb-4 leading-[1.75]">
            I'm a passionate frontend engineer with a focus on creating 
            exceptional user experiences through clean, modern design and 
            robust code.
          </p>
          <p className="text-[18px] text-gray-600 leading-[1.75]">
            With years of experience in building web applications, I bring 
            together design thinking and technical expertise to deliver 
            solutions that users love.
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
}

