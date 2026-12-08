// The frameworks the builder recognizes and the folder it publishes after the
// build (keep in step with backend/src/modules/deploy/builder.js).
// `mark` is the short text in the circle: we don't use other companies' logos.
export const FRAMEWORKS = [
  { name: "Next.js", mark: "Nx", output: "out/" },
  { name: "Vite", mark: "Vi", output: "dist/" },
  { name: "Astro", mark: "As", output: "dist/" },
  { name: "Create React App", mark: "Re", output: "build/" },
  { name: "Vue CLI", mark: "Vu", output: "dist/" },
  { name: "Gatsby", mark: "Ga", output: "public/" },
  { name: "Eleventy", mark: "11", output: "_site/" },
  { name: "Parcel", mark: "Pa", output: "dist/" },
  { name: "Static HTML", mark: "<>", output: null }, // served as it is
];
