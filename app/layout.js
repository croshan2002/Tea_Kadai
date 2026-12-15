import { Poppins, Kalam, Noto_Sans_Tamil } from "next/font/google";
import "./globals.css";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-poppins" });
const kalam = Kalam({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-kalam" });
const tamil = Noto_Sans_Tamil({ subsets: ["tamil"], weight: ["400", "600"], variable: "--font-tamil" });

export const metadata = {
  title: "Tea Kadai — Tea, Coffee & Snacks",
  description: "Tea Kadai — your neighbourhood tea stall. Hot tea from ₹10, filter coffee ₹15, fresh snacks ₹20. Full menu and price list.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${poppins.variable} ${kalam.variable} ${tamil.variable}`}>
      <body>{children}</body>
    </html>
  );
}
