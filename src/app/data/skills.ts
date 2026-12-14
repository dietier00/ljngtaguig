export interface ToolItem {
  name: string;
  iconClass?: string;
  shortLabel?: string;
}

export interface SkillGroup {
  title: string;
  description: string;
  items: ToolItem[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Web Development",
    description:
      "Languages and tools I use to design, build, and ship web interfaces.",
    items: [
      { name: "HTML", iconClass: "logo_html" },
      { name: "JavaScript", iconClass: "logo_javascript" },
      { name: "TypeScript", iconClass: "logo_typescript" },
      { name: "PHP / Laravel", iconClass: "logo_php" },
      { name: "React Bits", iconClass: "logo_reactbits" },
      { name: "Lightswind UI", iconClass: "logo_lightui" },
      { name: "Framer", iconClass: "logo_framer" },
      { name: "GitHub", iconClass: "logo_github" },
    ],
  },
  {
    title: "Data Analytics",
    description:
      "Tools I use for reporting, cleaning data, and building dashboards.",
    items: [
      { name: "MS Excel", iconClass: "logo_excel" },
      { name: "Power BI", iconClass: "logo_powerbi" },
      { name: "Google Sheets", iconClass: "logo_gsheets" },
      { name: "Python", iconClass: "logo_py" },
      { name: "Google Colab", iconClass: "logo_colab" },
      { name: "SQL", shortLabel: "SQL" },
    ],
  },
];
