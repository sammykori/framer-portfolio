import NavigationMenu from '@/components/sections/NavigationMenu'
import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: { absolute: 'Blog | Sammy Kori', template: '%s | Sammy Kori' },
    description:
        'Sammy Kori writes about AI governance, responsible AI and building software.',
}

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="flex flex-col min-h-screen bg-orange-100">
            <div className="sticky z-50 top-0 flex overflow-hidden flex-col w-full ">
                <NavigationMenu />
            </div>
            {children}
        </div>
    )
}
