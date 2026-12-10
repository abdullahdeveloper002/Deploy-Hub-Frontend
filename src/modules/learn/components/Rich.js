import Code from "@/shared/components/ui/code";

// Lesson text with `code` words shown as code. `plain`: without the grey chip,
// for text that is already inside a box, like a quiz answer.
export default function Rich({ text, plain = false }) {
  return text.split("`").map((part, i) => {
    if (i % 2 === 0) return part;
    if (plain) return <code key={i}>{part}</code>;
    return (
      <Code key={i} wrap>
        {part}
      </Code>
    );
  });
}
