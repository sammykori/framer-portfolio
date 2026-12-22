import PortfolioHero from "@/components/portfolio/PortfolioHero"
import SectionHeading from "@/components/portfolio/SectionHeading"
import ProjectGrid from "@/components/portfolio/ProjectGrid"
import { fullstackProjects } from "@/data/portfolio"

export default function PortfolioPage() {
    return (
        <main className="flex-1 w-full bg-orange-100 font-nixie px-4 md:px-20 pb-20">
            <PortfolioHero />

            <section id="fullstack" className="scroll-mt-24 py-16 md:py-24">
                <SectionHeading
                    eyebrow="FULL STACK & PRODUCT"
                    title="Building products end to end"
                    description="Products I've designed, built and shipped end to end across startups, agencies and my own studio."
                />
                <ProjectGrid projects={fullstackProjects} />
            </section>
        </main>
    )
}
