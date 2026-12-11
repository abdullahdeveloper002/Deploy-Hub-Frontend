import { Atom, Binary, BookOpen, Braces, CodeXml, Palette, Terminal } from "lucide-react";

const ICONS = { html: CodeXml, css: Palette, javascript: Braces, dsa: Binary, python: Terminal, react: Atom };

export default function CourseIcon({ id, className }) {
  const Icon = ICONS[id] ?? BookOpen;
  return <Icon className={className} />;
}
