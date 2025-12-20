import SectionWrapper from "./SectionWrapper";
import Card from "./Card";
import Button from "./Button";

export default function BlogSection() {
  const posts = [
    {
      title: "Getting Started with Next.js",
      excerpt: "Learn the basics of building modern web applications with Next.js.",
      date: "March 15, 2024",
    },
    {
      title: "Design Principles for Modern UIs",
      excerpt: "Key principles to create beautiful and functional user interfaces.",
      date: "February 28, 2024",
    },
    {
      title: "Tailwind CSS Best Practices",
      excerpt: "Tips and tricks for using Tailwind CSS effectively in your projects.",
      date: "February 10, 2024",
    },
  ];

  return (
    <SectionWrapper id="blog">
      <div className="text-center mb-16 md:mb-20">
        <h2 className="text-3xl md:text-[36px] font-semibold text-gray-900 mb-6 leading-[1.3]">
          Blog
        </h2>
        <p className="text-[18px] text-gray-600 max-w-2xl mx-auto leading-[1.75]">
          Thoughts, tutorials, and insights
        </p>
      </div>
      <div className="grid md:grid-cols-3 gap-6 md:gap-8 mb-12">
        {posts.map((post, index) => (
          <Card key={index}>
            <div className="text-sm text-gray-500 mb-3">{post.date}</div>
            <h3 className="text-[20px] font-semibold text-gray-900 mb-3 leading-[1.3]">
              {post.title}
            </h3>
            <p className="text-[16px] text-gray-600 leading-[1.75]">
              {post.excerpt}
            </p>
          </Card>
        ))}
      </div>
      <div className="text-center">
        <Button variant="secondary">View All Posts</Button>
      </div>
    </SectionWrapper>
  );
}

