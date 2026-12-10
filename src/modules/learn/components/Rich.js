import Code from "@/shared/components/ui/code";

// Lesson text with `code` words shown as code.
export default function Rich({ text }) {
  return text.split("`").map((part, i) =>
    i % 2 ? (
      <Code key={i} wrap>
        {part}
      </Code>
    ) : (
      part
    ),
  );
}
