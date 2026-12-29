import NavigationMenu from "@/components/sections/NavigationMenu"
import type { Metadata } from "next"

export const metadata: Metadata = {
    title: { absolute: "Blog | Sammy Kori", template: "%s | Sammy Kori" },
    description:
        "Sammy Kori writes about AI governance, responsible AI and building software.",
}

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="flex flex-col min-h-screen bg-orange-100">
            {/* No overflow-hidden here: it clips the mobile menu panel */}
            <header className="sticky top-0 left-0 z-50 w-full">
                <NavigationMenu />
            </header>
            {children}
        </div>
    )
}
