"use client"
import Image from "next/image"
import { useReducedMotion } from "motion/react"
import type { ProjectMedia } from "@/data/portfolio"

type ProjectMediaViewProps = {
    media?: ProjectMedia
    fallbackTitle: string
    fallbackSubtitle?: string
    sizes: string
    priority?: boolean
    className?: string
}

// One screenshot, one screen recording, or (until media is added) a styled
// title panel so a project never shows a broken image.
function ProjectMediaView({
    media,
    fallbackTitle,
    fallbackSubtitle,
    sizes,
    priority,
    className = "",
}: ProjectMediaViewProps) {
    const reduceMotion = useReducedMotion()

    if (!media) {
        return (
            <div
                className={`w-full h-full bg-orange-200 flex flex-col items-start justify-end gap-2 p-6 md:p-10 ${className}`}
            >
                <span className="text-3xl md:text-5xl font-bold">
                    {fallbackTitle}
                </span>
                {fallbackSubtitle && (
                    <span className="text-base md:text-xl text-gray-700">
                        {fallbackSubtitle}
                    </span>
                )}
            </div>
        )
    }

    if (media.type === "video") {
        // Recordings loop silently like a GIF; reduced-motion users get
        // controls and press play themselves.
        return (
            <video
                src={media.src}
                poster={media.poster}
                aria-label={media.alt}
                muted
                loop
                playsInline
                autoPlay={!reduceMotion}
                controls={!!reduceMotion}
                preload="metadata"
                className={`w-full h-full object-cover ${className}`}
            />
        )
    }

    return (
        <Image
            src={media.src}
            alt={media.alt}
            fill
            sizes={sizes}
            priority={priority}
            className={`object-cover ${className}`}
        />
    )
}

export default ProjectMediaView
