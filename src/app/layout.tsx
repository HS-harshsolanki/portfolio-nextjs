import type { Metadata } from "next";
import { Inter, Lora, Lato } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["200", "300", "400", "500"],
});

// Landing page voice: Lora (serif, headlines and statements) + Lato (labels).
// The rest of the site keeps Inter.
const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const lato = Lato({
  subsets: ["latin"],
  variable: "--font-lato",
  display: "swap",
  weight: ["300", "400", "700", "900"],
});

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Harsh Solanki",
  jobTitle: "Design Lead",
  address: { "@type": "PostalAddress", addressLocality: "Pune", addressCountry: "IN" },
  email: "harsh.solanki17@gmail.com",
  sameAs: ["https://www.linkedin.com/in/harshsolanki-hs/"],
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Nielsen Norman Group" },
    { "@type": "CollegeOrUniversity", name: "Birla Institute of Technology" },
    { "@type": "CollegeOrUniversity", name: "Uttranchal Institute of Technology" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://harsh-solanki.com"
  ),
  title: "Harsh Solanki — Lead Product Designer",
  description:
    "13 years of design leadership across enterprise fleet management, payments, and compliance platforms. Open to Principal & Design Leadership roles.",
  openGraph: {
    title: "Harsh Solanki — Lead Product Designer",
    description:
      "13 years of design leadership across enterprise fleet management, payments, and compliance platforms.",
    siteName: "Harsh Solanki",
    locale: "en_GB",
    type: "website",
    images: [{ url: "/og", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Harsh Solanki — Lead Product Designer",
    description:
      "13 years of design leadership across enterprise fleet management, payments, and compliance platforms.",
    images: ["/og"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${lora.variable} ${lato.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </head>
      <body className="antialiased">
        <a href="#main-content" className="skip-nav">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
