import {
  Barlow_Condensed,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata = {
  title: "POWERHOUSE GYM — Chitaipur, Varanasi | Strength, Cardio & Personal Training",
  description:
    "Spacious, well-equipped unisex gym in Chitaipur Chauraha, Varanasi (4.6★ across 101 Google reviews). Offering strength training, powerlifting, cardio, fat loss, weight gain & diet consultation.",
  keywords: [
    "Powerhouse Gym Varanasi",
    "Gym in Chitaipur Varanasi",
    "Best gym near Gyandeep Academy Chitaipur",
    "Unisex gym Varanasi 221106",
    "Strength and cardio gym Varanasi",
  ],
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0b",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased selection:bg-crimson selection:text-chalk">
        {children}
      </body>
    </html>
  );
}
