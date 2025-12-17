import { Inter, Plus_Jakarta_Sans, JetBrains_Mono, Instrument_Serif, Sacramento} from "next/font/google";
import "./globals.css";
import Navbar from "@/component/layout/navbar";

import { Analytics } from "@vercel/analytics/react";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
})

const sacramento = Sacramento({
  variable: "--font-signature",
  weight: "400",
  subsets: ["latin"],
});



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetBrainsMono.variable} ${instrumentSerif.variable} ${sacramento.variable} ${plusJakartaSans.variable} antialiased`}>
      <body
        className="font-sans antialiased bg-blue-700 text-neutral-900"
      >
        <Navbar />
        <main>{children}</main>


        <Analytics />
      </body>
    </html>
  );
}
