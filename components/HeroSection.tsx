import SectionWrapper from "./SectionWrapper";
import Button from "./Button";

export default function HeroSection() {
  return (
    <SectionWrapper id="home">
      <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
        <div>
          <h1 className="text-5xl md:text-[56px] lg:text-[64px] font-bold text-gray-900 mb-6 leading-[1.2]">
            Hi, I'm{" "}
            <span className="text-purple">Your Name</span>
          </h1>
          <p className="text-[18px] text-gray-600 mb-8 leading-[1.75]">
            A frontend engineer passionate about building beautiful, 
            user-centric digital experiences.
          </p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <Button href="#portfolio" variant="primary">
              View Work
            </Button>
            <Button href="#contact" variant="secondary">
              Get in Touch
            </Button>
          </div>
        </div>
        <div className="relative aspect-square rounded-2xl overflow-hidden shadow-lg bg-gray-200 flex items-center justify-center">
          <span className="text-gray-400">Profile Image</span>
        </div>
      </div>
    </SectionWrapper>
  );
}

