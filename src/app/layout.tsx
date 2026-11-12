import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "B.C Racing",
  description: "Myanmar's first international professional racing team.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
