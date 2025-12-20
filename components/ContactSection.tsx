import SectionWrapper from "./SectionWrapper";
import Card from "./Card";
import Button from "./Button";

export default function ContactSection() {
  return (
    <SectionWrapper id="contact">
      <div className="text-center mb-16 md:mb-20">
        <h2 className="text-3xl md:text-[36px] font-semibold text-gray-900 mb-6 leading-[1.3]">
          Get In Touch
        </h2>
        <p className="text-[18px] text-gray-600 max-w-2xl mx-auto leading-[1.75]">
          Have a project in mind? Let's talk about how we can work together.
        </p>
      </div>
      <div className="max-w-2xl mx-auto">
        <Card>
          <form className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-900 mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple focus:border-transparent"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-900 mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple focus:border-transparent"
                placeholder="your.email@example.com"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-900 mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={6}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple focus:border-transparent resize-none"
                placeholder="Tell me about your project..."
              />
            </div>
            <div>
              <Button variant="primary" className="w-full sm:w-auto">
                Send Message
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </SectionWrapper>
  );
}

