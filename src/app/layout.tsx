import type { Metadata } from "next";
import { Josefin_Sans } from "next/font/google";
import { ThemeProvider } from "./context/ThemeContext";
import "./globals.scss";

const josefin = Josefin_Sans({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Team Todo — CI/CD Project",
  description: "A collaborative task app — University CI/CD assignment",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={josefin.className}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
