import SectionWrapper from "./SectionWrapper";
import Card from "./Card";

export default function PortfolioSection() {
  const projects = [
    {
      title: "Project One",
      description: "A modern web application built with React and Node.js.",
      category: "Web App",
    },
    {
      title: "Project Two",
      description: "A beautiful landing page with smooth animations.",
      category: "Landing Page",
    },
    {
      title: "Project Three",
      description: "An e-commerce platform with advanced features.",
      category: "E-commerce",
    },
    {
      title: "Project Four",
      description: "A dashboard for analytics and data visualization.",
      category: "Dashboard",
    },
    {
      title: "Project Five",
      description: "A mobile-first responsive website design.",
      category: "Website",
    },
    {
      title: "Project Six",
      description: "A portfolio website with modern design principles.",
      category: "Portfolio",
    },
  ];

  return (
    <SectionWrapper id="portfolio">
      <div className="text-center mb-16 md:mb-20">
        <h2 className="text-3xl md:text-[36px] font-semibold text-gray-900 mb-6 leading-[1.3]">
          Portfolio
        </h2>
        <p className="text-[18px] text-gray-600 max-w-2xl mx-auto leading-[1.75]">
          A selection of my recent work and projects
        </p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {projects.map((project, index) => (
          <Card key={index}>
            <div className="aspect-video bg-gray-200 rounded-xl mb-4 flex items-center justify-center">
              <span className="text-gray-400">Project Image</span>
            </div>
            <div className="text-sm text-purple font-medium mb-2">
              {project.category}
            </div>
            <h3 className="text-[20px] font-semibold text-gray-900 mb-3 leading-[1.3]">
              {project.title}
            </h3>
            <p className="text-[16px] text-gray-600 leading-[1.75]">
              {project.description}
            </p>
          </Card>
        ))}
      </div>
    </SectionWrapper>
  );
}

