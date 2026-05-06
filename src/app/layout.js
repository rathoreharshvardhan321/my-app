import { Geist, Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FloatingActions from "./components/FloatingActions";
import InstituteJsonLd from "./components/InstituteJsonLd";
import { SiteProvider } from "./components/SiteProvider";
import AuthSessionProvider from "./components/AuthSessionProvider";
import { getSiteData } from "@/lib/get-site-data";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export async function generateMetadata() {
  const { site } = await getSiteData();
  return {
    metadataBase: new URL(site.canonicalUrl),
    title: {
      default: `${site.name} — ${site.subtitle}`,
      template: `%s | ${site.name}`,
    },
    description: site.description,
    keywords: [
      "coaching Delhi",
      "Kirari",
      "Sultanpuri",
      "JEE coaching",
      "Class 11 12 science",
      "Sankalp Academy",
    ],
    openGraph: {
      title: `${site.name} — ${site.subtitle}`,
      description: site.description,
      url: site.canonicalUrl,
      siteName: site.name,
      locale: "en_IN",
      type: "website",
    },
  };
}

export default async function RootLayout({ children }) {
  const data = await getSiteData();

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${plusJakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#f8fafc] text-slate-900">
        <AuthSessionProvider>
          <SiteProvider value={data}>
            <InstituteJsonLd site={data.site} />
            <Navbar />
            <main className="flex-1">{children}</main>
            <FloatingActions />
            <Footer />
          </SiteProvider>
        </AuthSessionProvider>
      </body>
    </html>
  );
}
