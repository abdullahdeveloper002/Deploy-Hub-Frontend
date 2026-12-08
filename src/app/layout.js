import { JetBrains_Mono, Playfair_Display, Poppins } from "next/font/google";
import { themeScript } from "@/modules/theme/lib/theme-script";
import "./globals.css";

// The app's fonts (see globals.css): Playfair Display for headings, Poppins for
// everything else, JetBrains Mono for code, commands and IDs.
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

// Poppins isn't a variable font, so each weight the app uses is listed.
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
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
      className={`${playfair.variable} ${poppins.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
