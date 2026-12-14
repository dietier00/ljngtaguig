import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SectionHeading from "@/components/ui/SectionHeading";

const projectCategories = [
  {
    title: "System Projects",
    detail: "Motorpool and e-commerce systems",
    blurb:
      "This section will contain operational systems, admin dashboards, and product flows built to support real business processes.",
  },
  {
    title: "Data Analytics",
    detail: "Real case scenarios and business problem solving",
    blurb:
      "I will upload data-driven projects here that address real business challenges through dashboards, analysis, and actionable insights.",
  },
  {
    title: "Framer & Web Design",
    detail: "Creative interface and product design work",
    blurb:
      "This area will showcase polished web design and interface work created using Framer and modern product design principles.",
  },
];

export default function ProjectPage() {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-950 dark:bg-black dark:text-white">
      <Navbar />

      <main className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-28">
        <SectionHeading
          eyebrow="Projects"
          title="Portfolio in development."
          description="I’m currently preparing a collection of systems work, data analytics case studies, and Framer-based design projects."
        />

        <div className="mt-12 rounded-3xl border border-zinc-200 bg-white/80 p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950/60 md:p-8">
          <div className="inline-flex rounded-full border border-amber-300 bg-amber-100 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.22em] text-amber-700 dark:border-amber-700/40 dark:bg-amber-500/10 dark:text-amber-300">
            In development
          </div>

          <p className="mt-6 max-w-2xl text-base leading-7 text-zinc-600 dark:text-zinc-300">
            Nothing is uploaded yet, but this page is ready for future work across system development, business analytics, and web design.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projectCategories.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950"
            >
              <span className="text-[10px] uppercase tracking-[0.25em] text-zinc-500">
                {item.detail}
              </span>

              <h2
                className="mt-4 text-2xl font-bold text-zinc-900 dark:text-white"
                style={{ fontFamily: "astra" }}
              >
                {item.title}
              </h2>

              <p className="mt-4 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                {item.blurb}
              </p>

              <div className="mt-6 inline-flex rounded-full border border-zinc-200 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-zinc-500 dark:border-zinc-700">
                Coming soon
              </div>
            </article>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}