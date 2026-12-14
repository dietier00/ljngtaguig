import SectionHeading from "../ui/SectionHeading";

const experiences = [
  {
    period: "2026",
    role: "Logistics Intern",
    company: "Sanitary Care Products Asia, Inc (SCPA)",
    description:
      "Worked on logistics operations such as Proof of Delivery (POD) receiving and processing and data entry using MS Excel. Developed a system for motorpool that allows the end-user to easily track and monitor the status of vehicles in the motorpool. Proposed an automation workflow to easily dispatch and retrieve the PODs from the warehouse to the customers.",
  },
  {
    period: "2025",
    role: "Student Developer",
    company: "Academic / Personal Projects",
    description:
      "Designed and developed web applications using modern & traditional frontend and backend technologies. Built an e-Commerce web application with AI Analytics for our capstone project using PHP, MySQL, HTML, TailwindCSS & DaisyUI, and JavaScript.",
  },
];

export default function Experience() {
  return (
    <section className="border-t border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">

        <SectionHeading
          eyebrow="03 — Experience"
          title="My journey so far."
        />

        <div className="divide-y divide-zinc-200 border-y border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">

          {experiences.map((experience) => (
            <div
              key={`${experience.period}-${experience.role}`}
              className="grid gap-6 py-10 md:grid-cols-[150px_1fr]"
            >
              <span className="text-sm text-zinc-500">
                {experience.period}
              </span>

              <div>
                <h3 className="text-2xl font-semibold">
                  {experience.role}
                </h3>

                <p className="mt-1 text-sm text-zinc-500">
                  {experience.company}
                </p>

                <p className="mt-4 max-w-2xl leading-7 text-zinc-600 dark:text-zinc-400">
                  {experience.description}
                </p>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}