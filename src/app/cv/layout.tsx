import NavigationMenu from "@/components/sections/NavigationMenu"
import type { Metadata } from "next"

export const metadata: Metadata = {
    title: { absolute: "CV | Sammy Kori", template: "%s | Sammy Kori" },
    description:
        "CV of Sammy Kori, senior full stack and product engineer in London: experience, skills and education.",
}

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="flex flex-col min-h-screen bg-white">
            <div className="sticky top-0 z-50 flex overflow-hidden flex-col w-full ">
                <NavigationMenu />
            </div>
            {children}
        </div>
    )
}
