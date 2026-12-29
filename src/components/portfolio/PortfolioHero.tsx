"use client"
import Link from "next/link"
import { motion } from "motion/react"
import { staggerParent, staggerChildFadeUp } from "@/motion"

const stats = [
    { value: "5+", label: "years shipping web and mobile products" },
    { value: "200+", label: "clients on a platform I modernised" },
    { value: "20+", label: "client sites running on a CMS I built" },
]

function PortfolioHero() {
    return (
        <motion.header
            variants={staggerParent}
            initial="hidden"
            animate="visible"
            className="w-full flex flex-col items-center gap-6 md:gap-10 py-16 md:py-28 text-center"
        >
            <motion.p
                variants={staggerChildFadeUp}
                className="text-sm md:text-lg tracking-widest text-orange-600 font-bold"
            >
                SENIOR FULL STACK &amp; PRODUCT ENGINEER
            </motion.p>
            <motion.h1
                variants={staggerChildFadeUp}
                className="w-full lg:w-3/4 text-3xl md:text-6xl 2xl:text-7xl font-bold leading-tight"
            >
                I turn messy problems into products people{" "}
                <span className="text-orange-700 font-bold">actually use</span>.
            </motion.h1>
            <motion.p
                variants={staggerChildFadeUp}
                className="w-full lg:w-2/3 text-lg md:text-2xl text-gray-700"
            >
                From race-safe promotion engines and AI assistants on Amazon
                Bedrock to design systems and CMS tooling, I own products end to
                end: data models, APIs, interfaces and deployments. I care about
                what&apos;s worth building as much as how to build it, and
                I&apos;m increasingly interested in how AI gets shipped safely
                and accountably.
            </motion.p>
            <motion.div
                variants={staggerChildFadeUp}
                className="flex flex-col sm:flex-row gap-4 pt-2"
            >
                <a
                    href="#fullstack"
                    className="border border-black bg-black text-orange-100 px-6 py-3 hover:bg-orange-700 hover:border-orange-700 transition-colors"
                >
                    FULL STACK PROJECTS
                </a>
                <Link
                    href="/cv"
                    className="border border-black px-6 py-3 hover:bg-black hover:text-orange-100 transition-colors"
                >
                    VIEW CV
                </Link>
            </motion.div>
            <motion.ul
                variants={staggerParent}
                className="w-full grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-10 pt-10 md:pt-16"
            >
                {stats.map((stat) => (
                    <motion.li
                        key={stat.label}
                        variants={staggerChildFadeUp}
                        className="flex flex-col items-center gap-2 border-t border-orange-600 pt-6"
                    >
                        <span className="text-4xl md:text-6xl">
                            {stat.value}
                        </span>
                        <span className="text-gray-700">{stat.label}</span>
                    </motion.li>
                ))}
            </motion.ul>
        </motion.header>
    )
}

export default PortfolioHero
