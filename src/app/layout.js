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
  title: "FitTrainer Pro - Professional Personal Training Services",
  description: "Transform your life with personalized fitness training. Professional, certified, and dedicated to helping you achieve your fitness goals. Book your free consultation today.",
  keywords: "personal trainer, fitness coach, weight loss, strength training, nutrition coaching, fitness transformation",
  authors: [{ name: "FitTrainer Pro" }],
  creator: "FitTrainer Pro",
  publisher: "FitTrainer Pro",
  openGraph: {
    title: "FitTrainer Pro - Professional Personal Training Services",
    description: "Transform your life with personalized fitness training. Professional, certified, and dedicated to helping you achieve your fitness goals.",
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
