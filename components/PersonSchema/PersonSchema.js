export default function PersonSchema() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Sharad Ghimire",
    url: "https://sharad-ghimire.com.np",
    jobTitle: "IT Specialist & Full Stack Developer",
    description:
      "Sharad Ghimire is an IT Specialist and Full Stack Developer specializing in React, Next.js, Node.js, TypeScript, and PostgreSQL.",
    sameAs: [
      "https://github.com/Sharad10-10",
      "https://www.linkedin.com/in/sharad-ghimire-14a0362ab/",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(person).replace(/</g, "\\u003c"),
      }}
    />
  );
}
