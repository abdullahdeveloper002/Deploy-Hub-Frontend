import { Poppins, Red_Hat_Mono } from "next/font/google";
import { themeScript } from "@/modules/theme/lib/theme-script";
import Splash from "@/shared/components/Splash";
import "./globals.css";

// The app's fonts (see globals.css): Poppins for all text, headings included,
// and Red Hat Mono for code only: plain, rounded letters that sit comfortably
// beside Poppins.
// Poppins isn't a variable font, so each weight the app uses is listed.
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const redHatMono = Red_Hat_Mono({
  variable: "--font-red-hat-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "Learning Hub",
    template: "%s – Learning Hub",
  },
  description: "Learn HTML, CSS, JavaScript and DSA with code you can run in your browser.",
};

export default function RootLayout({ children }) {
  return (
    // suppressHydrationWarning: the theme script adds the "dark" class before React loads.
    <html
      lang="en"
      // Smooth scrolling (globals.css) is only for in-page links; page changes jump straight to the top.
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${poppins.variable} ${redHatMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        <Splash />
        {children}
      </body>
    </html>
  );
}
