// Every piece of a lesson starts its text on the same line: boxes (code, tables,
// the editor, the quiz) pad by INSET, and plain text uses TEXT, which is the
// same plus an unseen border as wide as a box's.
export const INSET = "px-4 sm:px-6";
export const TEXT = `border-x border-x-transparent ${INSET}`;
