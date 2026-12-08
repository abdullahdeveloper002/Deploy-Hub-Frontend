// The frameworks the builder recognizes (keep in step with
// backend/src/modules/deploy/builder.js). Their logos: <FrameworkIcon />.
// `pkg` is the package.json dependency that identifies it, `output` the folder
// published after the build, `spa` whether unknown page paths get index.html.
export const FRAMEWORKS = [
  { name: "Next.js", pkg: "next", output: "out" },
  { name: "Vite", pkg: "vite", output: "dist", spa: true },
  { name: "Astro", pkg: "astro", output: "dist" },
  { name: "Create React App", pkg: "react-scripts", output: "build", spa: true },
  { name: "Vue CLI", pkg: "@vue/cli-service", output: "dist", spa: true },
  { name: "Gatsby", pkg: "gatsby", output: "public" },
  { name: "Eleventy", pkg: "@11ty/eleventy", output: "_site" },
  { name: "Parcel", pkg: "parcel", output: "dist", spa: true },
  { name: "Static HTML", pkg: null, output: "." }, // served as it is
];
