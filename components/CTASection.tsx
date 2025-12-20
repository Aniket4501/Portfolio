import Button from "./Button";

export default function CTASection() {
  return (
    <section className="bg-gray-900 py-24 md:py-30">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-[36px] font-semibold text-white mb-6 leading-[1.3]">
          Let's Discuss Your Project
        </h2>
        <p className="text-[18px] text-gray-300 mb-8 max-w-2xl mx-auto leading-[1.75]">
          Ready to bring your ideas to life? Get in touch and let's create 
          something amazing together.
        </p>
        <Button href="#contact" variant="primary" className="bg-purple hover:bg-purple-600 text-white">
          Get Started
        </Button>
      </div>
    </section>
  );
}

