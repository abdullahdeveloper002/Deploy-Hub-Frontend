import { Binary, BookOpen, Braces, CodeXml, Palette } from "lucide-react";

const ICONS = { html: CodeXml, css: Palette, javascript: Braces, dsa: Binary };

export default function CourseIcon({ id, className }) {
  const Icon = ICONS[id] ?? BookOpen;
  return <Icon className={className} />;
}
