import { Inter, Outfit } from "next/font/google";
import { themeScript } from "@/modules/theme/lib/theme-script";
import "./globals.css";

// The app's two fonts (see globals.css): Inter for text, Outfit for headings.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "Deploy Hub",
    template: "%s – Deploy Hub",
  },
  description: "Build, deploy, and host your web projects.",
};

export default function RootLayout({ children }) {
  return (
    // suppressHydrationWarning: the theme script adds the "dark" class before React loads.
    <html
      lang="en"
      // Smooth scrolling (globals.css) is only for in-page links; page changes jump straight to the top.
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${inter.variable} ${outfit.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
