
import { Inter, Orbitron } from "next/font/google";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import Header from "@/app/component/Header";
import Footer from "@/app/component/Footer";
// import { useEffect } from "react";

// Initialize fonts
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const orbitron = Orbitron({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-orbitron",
});

export const metadata = {
  title: "Travel Portal | Your Gateway to Adventure",
  description:
    "Discover and book amazing travel experiences, hotels, cabs, and more with our futuristic travel portal.",
  keywords: "travel, hotels, cabs, booking, adventure, vacation",
  themeColor: [{ media: "(prefers-color-scheme: dark)", color: "#0a0a1a" }],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
  },
  openGraph: {
    title: "Travel Portal | Your Gateway to Adventure",
    description:
      "Discover and book amazing travel experiences, hotels, cabs, and more with our futuristic travel portal.",
    url: "https://travel-portal.com",
    siteName: "Travel Portal",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Travel Portal | Your Gateway to Adventure",
    description:
      "Discover and book amazing travel experiences with our futuristic travel portal.",
    creator: "@travelportal",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
};

// This function runs on the client side after the component mounts

// function BootstrapClient() {
//   useEffect(() => {
//     // Import Bootstrap's JavaScript after the component mounts
//     import("bootstrap/dist/js/bootstrap.bundle.min.js");
//   }, []);
//   return null;
// }

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${orbitron.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />

        {/* Preload critical fonts */}
        {/* <link
          rel="preload"
          href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;700&family=Poppins:wght@300;400;500;600;700&display=swap"
          as="style"
          onLoad="this.onload=null;this.rel='stylesheet'"
        /> */}
        {/* <noscript>
          <link
            href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;700&family=Poppins:wght@300;400;500;600;700&display=swap"
            rel="stylesheet"
            type="text/css"
          />
        </noscript> */}
      </head>
      <body className={`${inter.className} bg-dark`}>
        <div className="d-flex flex-column min-vh-100">
          <Header />
          <main className="flex-grow-1 pt-5">{children}</main>
          <Footer />
        </div>
        {/* Bootstrap JS Bundle with Popper */}
        {/* <script
          src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"
          integrity="sha384-geWF76RCwLtnZ8qwWowPQNguL3RmwHVBC9FhGdlKrxdiJJigb/j/68SIy3Te4Bkz"
          crossOrigin="anonymous"
        /> */}
      </body>
    </html>
  );
}
