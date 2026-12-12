import { GLOSSARY, GLOSSARY_PATTERN, termFor } from "@/content/glossary";
import Term from "@/modules/learn/components/Term";
import Code from "@/shared/components/ui/code";

// The words of a piece of text, with the listed hard words (the first time each
// shows up) as tappable terms.
function Words({ text, seen }) {
  return text.split(GLOSSARY_PATTERN).map((part, i) => {
    if (i % 2 === 0) return part;
    const term = termFor(part);
    if (!term || seen.has(term)) return part;
    seen.add(term);
    return <Term key={i} text={part} meaning={GLOSSARY[term]} />;
  });
}

// Lesson text with `code` words shown as code. `plain`: without the grey chip and
// without the word meanings, for text that is already inside a box, like a quiz answer.
// `seen` is shared by the pieces of one lesson, so a word is marked only once there.
export default function Rich({ text, plain = false, seen = new Set() }) {
  return text.split("`").map((part, i) => {
    if (i % 2 === 0) return plain ? part : <Words key={i} text={part} seen={seen} />;
    if (plain) return <code key={i}>{part}</code>;
    return <Code key={i}>{part}</Code>;
  });
}
