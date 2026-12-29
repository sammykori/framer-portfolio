"use client"
import Skills from "@/components/cv/Skills"
import NameLinks from "@/components/cv/NameLinks"
import Summary from "@/components/cv/Summary"
import Experience from "@/components/cv/Experience"
import Education from "@/components/cv/Education"
import Interests from "@/components/cv/Interests"
import Awards from "@/components/cv/Awards"

export default function Home() {
    return (
        <div className="flex-1 grow items-center justify-center bg-orange-100 font-nixie">
            {/* Two columns only from lg; below that the sections stack */}
            <main className="h-full grid grid-cols-1 lg:grid-cols-5 lg:gap-20 w-full px-4 md:px-10 lg:px-20 pb-20">
                <div className="lg:col-span-2">
                    <NameLinks />
                    <Skills />
                    <Education />
                    <Awards />
                    <Interests />
                </div>
                <div className="lg:col-span-3">
                    <Summary />
                    <Experience />
                </div>
            </main>
        </div>
    )
}
