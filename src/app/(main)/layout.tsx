import NavigationMenu from "@/components/sections/NavigationMenu"

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="flex flex-col min-h-screen bg-orange-100">
            <header className="sticky top-0 left-0 z-50 w-full bg-orange-100">
                <NavigationMenu />
            </header>

            <main className="flex-1 w-full">{children}</main>
        </div>
    )
}
