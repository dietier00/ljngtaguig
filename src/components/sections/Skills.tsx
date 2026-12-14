import SectionHeading from "../ui/SectionHeading";
import ToolGroup from "../ui/ToolGroup";
import { skillGroups } from "@/app/data/skills";
import '@/components/ui/logo.css';

export default function Skills() {
  return (
    <section className="border-t border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">

        <SectionHeading
          eyebrow="04 — Skills"
          title="Tools and languages I work with."
          description="A quick look at the web development and data analytics tools I use most often."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {skillGroups.map((group) => (
            <ToolGroup
              key={group.title}
              title={group.title}
              description={group.description}
              items={group.items}
            />
          ))}
        </div>

      </div>
    </section>
  );
}