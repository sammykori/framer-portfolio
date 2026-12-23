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
    "Sammy Kori is a senior full stack and product engineer in London who turns messy problems into secure web and mobile products in TypeScript, React and Node.js, with a growing focus on AI and AI governance."

export const metadata: Metadata = {
    metadataBase: new URL(contact.site),
    title: {
        default: "Sammy Kori | Senior Full Stack & Product Engineer, London",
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
