import type { Metadata } from "next"
import { Geist, Geist_Mono, Nixie_One } from "next/font/google"
import "./globals.css"
import { contact } from "@/data/contact"
import MotionProvider from "@/components/MotionProvider"

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
})

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
})
const nixie = Nixie_One({
    variable: "--font-nixie-one",
    subsets: ["latin"],
    weight: ["400"],
})

const description =
    "Sammy Kori is a London-based full stack developer building secure, AI-powered products in TypeScript, React and Node.js, and helping organisations govern AI so it's fair, transparent and accountable."

export const metadata: Metadata = {
    metadataBase: new URL(contact.site),
    title: {
        default: "Sammy Kori | Full Stack Developer & AI Governance, London",
        template: "%s | Sammy Kori",
    },
    description,
    authors: [{ name: contact.name, url: contact.site }],
    openGraph: {
        type: "website",
        siteName: contact.name,
        locale: "en_GB",
        url: "/",
        description,
    },
    twitter: { card: "summary_large_image" },
}

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html lang="en">
            <body
                className={`${geistSans.variable} ${geistMono.variable} ${nixie.variable} antialiased`}
            >
                <MotionProvider>{children}</MotionProvider>
            </body>
        </html>
    )
}
