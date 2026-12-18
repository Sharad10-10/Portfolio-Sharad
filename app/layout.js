
import "./globals.css";
import { Outfit } from "next/font/google";
import PersonSchema from "../components/PersonSchema/PersonSchema.js";

const outfit = Outfit({ subsets: ["latin"] });

export const metadata = {
  metadataBase: new URL("https://sharad-ghimire.com.np"),

  title: {
    default: "Sharad Ghimire | IT Specialist & Full Stack Developer",
    template: "%s | Sharad Ghimire",
  },

  description:
    "Explore the portfolio of Sharad Ghimire, an IT Specialist and Full Stack Developer specializing in React, Next.js, Node.js, TypeScript, and PostgreSQL.",

  applicationName: "Sharad Ghimire Portfolio",

  authors: [{ name: "Sharad Ghimire" }],
  creator: "Sharad Ghimire",
  publisher: "Sharad Ghimire",

  keywords: [
    "Sharad Ghimire",
    "Sharad Ghimire portfolio",
    "IT Specialist",
    "Full Stack Developer",
    "Next.js Developer",
    "React Developer",
    "Node.js Developer",
    "Web Developer",
    "Software Developer",
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Sharad Ghimire | IT Specialist & Full Stack Developer",
    description:
      "Personal portfolio of Sharad Ghimire, showcasing IT support experience, full-stack development skills, and projects.",
    url: "https://sharad-ghimire.com.np",
    siteName: "Sharad Ghimire",
    type: "website",
    locale: "en_CA",
  },

  twitter: {
    card: "summary_large_image",
    title: "Sharad Ghimire | IT Specialist & Full Stack Developer",
    description:
      "Explore my portfolio, technical skills, professional experience, and development projects.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={outfit.className}>
      <PersonSchema />
        {children}
      </body>
    </html>
  );
}

