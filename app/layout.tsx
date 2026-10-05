import type { Metadata } from "next";
import "./_styles/globals.css";
import { Ubuntu } from "next/font/google";

const ubuntu = Ubuntu({
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Club Up",
  description: "Top ranked Application for club management",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className={`${ubuntu.className} text-gray-900 min-h-screen`}>
        {children}
      </body>
    </html>
  );
}
