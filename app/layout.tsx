import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Arpit Sharma | AI & Machine Learning Engineer",

  description:
    "Portfolio of Arpit Sharma showcasing Artificial Intelligence, Machine Learning, Deep Learning, Computer Vision, NLP, Research, and Software Engineering projects.",

  keywords: [
    "Arpit Sharma",
    "AI Engineer",
    "Machine Learning",
    "Deep Learning",
    "Computer Vision",
    "NLP",
    "Python",
    "TensorFlow",
    "PyTorch",
    "Next.js",
    "Portfolio",
  ],

  authors: [
    {
      name: "Arpit Sharma",
    },
  ],

  creator: "Arpit Sharma",

  openGraph: {
    title: "Arpit Sharma Portfolio",

    description:
      "AI • ML • Deep Learning • Computer Vision",

    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}