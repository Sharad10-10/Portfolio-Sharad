
import React from "react";

const ExperienceSection = () => {
  const experiences = [
    {
      role: "Technical Support Customer Expert I",
      company: "Teleperformance Canada, Calgary, Alberta",
      period: "March 2026 – November 2026",
      description:
        "Provided first-level technical support for Apple, Windows, and Android devices. Diagnosed hardware and software issues, troubleshot connectivity and device configuration problems, and assisted with account recovery using the company's internal support tools and Active Directory. Documented resolutions and escalated complex technical cases when necessary."
    },
    {
      role: "Full Stack Developer Intern",
      company: "Edureka, USA (Remote)",
      period: "September 2024 – February 2025",
      description:
        "Worked on full-stack web development projects using React and Node.js, gaining practical experience in API development, database integration, application development, and version control.",
    },
    {
      role: "Full Stack Developer",
      company: "Freelance",
      period: "2022 – Present",
      description:
        "Developed websites and web applications for different clients. Translated client requirements into functional web solutions while independently managing development, testing, and deployment.",
    },
    {
      role: "Website Support / IT Support",
      company: "Jyoti Punj Secondary School, Nepal",
      period: "2020 – 2022",
      description:
        "Supported website and IT operations while contributing to the development and maintenance of a Learning Management System serving more than 2,000 users. Implemented CI/CD pipelines and improved system performance.",
    },
  ];

  return (
    <section
      id="experienceSection"
      aria-labelledby="experience-heading"
      className="flex flex-col items-center justify-center flex-wrap pt-40 px-2"
    >
      <div className="text-center flex flex-col gap-2">
        <h2
          id="experience-heading"
          className="text-4xl font-medium"
        >
          Professional Experience
        </h2>

        <p className="text-medium text-[#707786]">
          My professional journey in IT support and full-stack development.
        </p>
      </div>

      <div className="mt-12 w-full flex justify-center">
        <div className="max-w-240 w-full bg-[#F7FAFE] rounded-xl">
          <div className="flex items-center p-2 px-6 border-b border-gray-700/10">
            <div className="flex gap-2">
              <div className="h-3 w-3 bg-[#F04242] rounded-full"></div>
              <div className="h-3 w-3 bg-[#FBBD23] rounded-full"></div>
              <div className="h-3 w-3 bg-[#26D968] rounded-full"></div>
            </div>

            <div className="text-center text-[#6A7280] flex-1">
              ~/resume.pdf
            </div>
          </div>

          <div className="flex justify-center flex-col px-12 py-4">
            {experiences.map((experience, index) => (
              <article
                key={`${experience.company}-${experience.role}`}
                className={`relative pl-8 pb-8 ${
                  index !== experiences.length - 1
                    ? "border-l-2 border-black/10"
                    : ""
                }`}
              >
                <div className="absolute left-0 top-0 -translate-x-1/2 w-4 h-4 rounded-full bg-[#0980FF] border-4 border-[#E9EAED]" />

                <div className="flex flex-col gap-2">
                  <div className="flex gap-2 flex-wrap">
                    <h3 className="text-xl font-medium">
                      {experience.role}
                    </h3>

                    <p className="text-lg font-medium text-[#0980FF]">
                      <span>@</span> {experience.company}
                    </p>
                  </div>

                  <p className="text-[#707786] font-light text-md">
                    {experience.period}
                  </p>

                  <p className="text-[#707786]">
                    {experience.description}
                  </p>
                </div>
              </article>
            ))}

            <div className="border border-black/10" />

            <div className="mt-8 mb-4">
              <a
                href="/Sharad_Ghimire_Resume.pdf"
                download
                className="block bg-[#E9EAED] rounded-xl w-full py-3 text-center cursor-pointer hover:scale-105 transition-all duration-300"
              >
                📄 Download full resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
