import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { NotesProvider } from "./providers/NotesContext";
import { AuthProvider } from "./providers/AuthProvider";
import { CategoriesProvider } from "./providers/CategoriesContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Memento",
  description: "Capture what matters.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AuthProvider>
          <NotesProvider>
            <CategoriesProvider>{children}</CategoriesProvider>
          </NotesProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
