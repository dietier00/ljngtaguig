import SectionHeading from "../ui/SectionHeading";

const categories = [
  {
    title: "System Projects",
    subtitle: "Motorpool & e-commerce solutions",
    description:
      "Operational systems, inventory workflows, admin dashboards, and business-facing tools I plan to showcase here.",
    status: "Standby for previewing",
  },
  {
    title: "Data Analytics",
    subtitle: "Business problem solving with real-case scenarios",
    description:
      "Case studies focused on data analysis, KPIs, trends, and actionable insights that solve actual business challenges.",
    status: "In Development",
  },
  {
    title: "Framer & Web Design",
    subtitle: "Product and marketing design work",
    description:
      "Landing pages, product mockups, and interface concepts designed with polished UX and modern visual storytelling.",
    status: "In Development",
  },
];

export default function Projects() {
  return (
    <section className="border-t border-zinc-200 dark:border-zinc-800" id="projects">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <SectionHeading
          eyebrow="02 — Projects"
          title="Project work in progress."
          description="This portfolio section is currently being prepared for my systems projects, data analytics case studies, and Framer design work."
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {categories.map((project) => (
            <article
              key={project.title}
              className="group flex min-h-[22rem] flex-col justify-between rounded-2xl border border-zinc-200 bg-white/70 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:border-zinc-600"
            >
              <div>
                <span className="inline-flex rounded-full border border-amber-300 bg-amber-100 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-amber-700 dark:border-amber-700/40 dark:bg-amber-500/10 dark:text-amber-300">
                  {project.status}
                </span>

                <p className="mt-6 text-xs uppercase tracking-[0.25em] text-zinc-500">
                  {project.subtitle}
                </p>

                <h3
                  className="mt-3 text-3xl font-bold text-zinc-900 dark:text-white"
                  style={{ fontFamily: "astra" }}
                >
                  {project.title}
                </h3>

                <p className="mt-4 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                  {project.description}
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-zinc-200 pt-4 text-xs uppercase tracking-[0.2em] text-zinc-500 dark:border-zinc-800">
              
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}