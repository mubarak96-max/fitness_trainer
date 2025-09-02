import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import Header from "../components/ui/Header";
import Footer from "../components/ui/Footer";
import WhatsAppContact from "../components/ui/WhatsAppContact";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: 'swap',
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: "--font-poppins",
  display: 'swap',
});

export const metadata = {
  title: "FitTrainer Pro - Professional Personal Fitness Trainer Services",
  description: "Transform your life with a dedicated personal fitness trainer. Professional, certified personal fitness trainer committed to helping you achieve your fitness goals. Book your free consultation today.",
  keywords: "personal fitness trainer, personal trainer, fitness coach, weight loss, strength training, nutrition coaching, fitness transformation, Dubai personal fitness trainer",
  authors: [{ name: "FitTrainer Pro" }],
  creator: "FitTrainer Pro",
  publisher: "FitTrainer Pro",
  openGraph: {
    title: "FitTrainer Pro - Professional Personal Fitness Trainer Services",
    description: "Transform your life with a dedicated personal fitness trainer. Professional, certified personal fitness trainer committed to helping you achieve your fitness goals.",
    url: "https://fittrainerpro.com",
    siteName: "FitTrainer Pro",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "FitTrainer Pro - Personal Training Services",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "FitTrainer Pro - Professional Personal Training Services",
    description: "Transform your life with personalized fitness training. Professional, certified, and dedicated to helping you achieve your fitness goals.",
    images: ["/images/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="font-body antialiased">
        {/* JSON-LD LocalBusiness schema for SEO */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          "name": "FitTrainer Pro",
          "alternateName": "Personal Fitness Trainer",
          "url": "https://fittrainerpro.com",
          "logo": "https://fittrainerpro.com/images/og-image.jpg",
          "image": ["https://fittrainerpro.com/images/og-image.jpg"],
          "description": "Professional personal fitness trainer offering one-on-one training, nutrition coaching, and transformation programs.",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Dubai",
            "addressCountry": "AE"
          },
          "telephone": "+971501234567",
          "priceRange": "$$",
          "sameAs": [
            "https://www.instagram.com/fittrainerpro",
            "https://www.facebook.com/fittrainerpro"
          ]
        }) }} />
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <WhatsAppContact />
      </body>
    </html>
  );
}
