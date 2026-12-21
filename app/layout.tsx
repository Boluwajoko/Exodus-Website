import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = {
 title: "Exodus Global Faith Network | Inspiring Generations",
 description: "A teaching and discipleship ministry inspiring generations to develop a closer walk with God."
};
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="en"><body>{children}</body></html>;
}
