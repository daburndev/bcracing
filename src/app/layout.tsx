import type { Metadata } from "next";
import { Montserrat, Syncopate } from "next/font/google";
import "@/styles/globals.css";

const syncopate = Syncopate({
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-syncopate",
});

const montserrat = Montserrat({
  weight: ["400", "500"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: "B.C Racing",
  description: "Myanmar's first international professional racing team.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${syncopate.variable} ${montserrat.variable}`}>
      <body>{children}</body>
    </html>
  );
}
