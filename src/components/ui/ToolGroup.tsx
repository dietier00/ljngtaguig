import { cn } from "@/lib/utils";
import type { ToolItem } from "@/app/data/skills";

interface ToolGroupProps {
  title: string;
  description: string;
  items: ToolItem[];
  className?: string;
}

function ToolMark({ item }: { item: ToolItem }) {
  if (item.iconClass) {
    return (
      <span
        className={cn(
          "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/80",
          item.iconClass
        )}
        aria-hidden
      />
    );
  }

  return (
    <span className="flex h-10 min-w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 px-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-zinc-700 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300">
      {item.shortLabel ?? item.name}
    </span>
  );
}

export default function ToolGroup({
  title,
  description,
  items,
  className,
}: ToolGroupProps) {
  return (
    <article
      className={cn(
        "rounded-3xl border border-zinc-200 bg-white/70 p-6 shadow-sm backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1 dark:border-zinc-800 dark:bg-zinc-950/60",
        className
      )}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-2xl font-semibold text-zinc-950 dark:text-white">
            {title}
          </h3>
          <p className="mt-2 max-w-xl text-sm leading-6 text-zinc-600 dark:text-zinc-400">
            {description}
          </p>
        </div>
      </div>

      <ul className="mt-6 flex flex-wrap gap-3">
        {items.map((item) => (
          <li key={item.name}>
            <span className="grid grid-cols-[auto_1fr] items-center gap-3 rounded-xl border border-zinc-200 bg-white/70 px-3 py-2 text-sm font-medium text-zinc-950 shadow-sm transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-white dark:hover:bg-zinc-800">
              <ToolMark item={item} />
              <span>{item.name}</span>
            </span>
          </li>
        ))}
      </ul>
    </article>
  );
}