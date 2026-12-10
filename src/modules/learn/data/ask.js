// One quiz question. `answer` is the position of the right option (0 = first);
// `why` is shown once the learner has picked.
export const ask = (question, options, answer, why) => ({ question, options, answer, why });
