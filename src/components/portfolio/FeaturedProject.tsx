"use client"
import Link from "next/link"
import { motion } from "motion/react"
import { Icon } from "@iconify/react"
import { staggerParent, staggerChildFadeUp } from "@/motion"
import type { FullstackProject } from "@/data/portfolio"
import ProjectMediaView from "./ProjectMediaView"
import Tag from "./Tag"

type FeaturedProjectProps = {
    project: FullstackProject
}

function FeaturedProject({ project }: FeaturedProjectProps) {
    const caseStudy = `/portfolio/fullstack/${project.slug}`

    return (
        <motion.article
            variants={staggerParent}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="w-full grid grid-cols-1 lg:grid-cols-1 gap-8 lg:gap-14 border border-orange-600 p-2 lg:p-3"
        >
            <motion.div
                variants={staggerChildFadeUp}
                className="lg:col-span-3 relative aspect-video bg-orange-200 overflow-hidden"
            >
                <ProjectMediaView
                    media={project.media?.[0]}
                    fallbackTitle={project.name}
                    fallbackSubtitle={project.tagline}
                    sizes="(min-width: 1024px) 60vw, 100vw"
                    priority
                />
            </motion.div>

            <div className="lg:col-span-2 flex flex-col gap-5 p-4 lg:p-6 lg:pl-0">
                <motion.span
                    variants={staggerChildFadeUp}
                    className="text-sm tracking-widest text-orange-700 font-bold"
                >
                    FEATURED PROJECT · {project.role.toUpperCase()}
                </motion.span>
                <motion.h3
                    variants={staggerChildFadeUp}
                    className="text-4xl md:text-6xl font-bold"
                >
                    {project.name}
                </motion.h3>
                <motion.p
                    variants={staggerChildFadeUp}
                    className="text-lg md:text-xl text-gray-800"
                >
                    {project.summary}
                </motion.p>
                <motion.ul
                    variants={staggerChildFadeUp}
                    className="flex flex-col gap-3"
                >
                    {project.highlights.slice(0, 3).map((highlight) => (
                        <li key={highlight} className="flex gap-3 items-start">
                            <Icon
                                icon="mdi:arrow-right"
                                className="text-orange-700 font-bold mt-1 shrink-0"
                                aria-hidden
                            />
                            <span>{highlight}</span>
                        </li>
                    ))}
                </motion.ul>
                <motion.div
                    variants={staggerChildFadeUp}
                    className="flex flex-wrap gap-2"
                >
                    {project.tools.map((tool) => (
                        <Tag key={tool}>{tool}</Tag>
                    ))}
                </motion.div>
                <motion.div
                    variants={staggerChildFadeUp}
                    className="flex flex-col sm:flex-row gap-4 pt-2"
                >
                    <Link
                        href={caseStudy}
                        className="inline-flex items-center justify-center gap-2 border border-black bg-black text-orange-100 px-6 py-3 hover:bg-orange-700 hover:border-orange-700 transition-colors"
                    >
                        READ THE CASE STUDY
                    </Link>
                    {project.link && (
                        <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 border border-black px-6 py-3 hover:bg-black hover:text-orange-100 transition-colors"
                        >
                            VISIT {project.name.toUpperCase()}
                            <Icon icon="mdi:arrow-top-right" aria-hidden />
                        </a>
                    )}
                </motion.div>
            </div>
        </motion.article>
    )
}

export default FeaturedProject
