"use client"
import Image from "next/image"
import { useEffect, useRef } from "react"
import { useReducedMotion } from "motion/react"
import type { ProjectMedia } from "@/data/portfolio"

type ProjectMediaViewProps = {
    media?: ProjectMedia
    fallbackTitle: string
    fallbackSubtitle?: string
    sizes: string
    priority?: boolean
    // Cards: show the first frame and play only while hovered, so a grid of
    // videos doesn't download them all up front
    hoverToPlay?: boolean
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
    hoverToPlay = false,
    className = "",
}: ProjectMediaViewProps) {
    const reduceMotion = useReducedMotion()
    const videoRef = useRef<HTMLVideoElement>(null)
    const playbackRate = media?.type === "video" ? (media.playbackRate ?? 1) : 1

    // There's no HTML attribute for speed; it's set on the element. Setting
    // defaultPlaybackRate too stops a reload or replay resetting it to 1x.
    const applyPlaybackRate = (video: HTMLVideoElement | null) => {
        if (!video) return
        video.defaultPlaybackRate = playbackRate
        video.playbackRate = playbackRate
    }
    useEffect(() => applyPlaybackRate(videoRef.current))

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
        // Short clips loop silently like a GIF (reduced-motion users get
        // controls instead). Longer demos wait for a click so visitors don't
        // download a big file they never watch.
        if (hoverToPlay) {
            return (
                <video
                    ref={videoRef}
                    onLoadedMetadata={(event) =>
                        applyPlaybackRate(event.currentTarget)
                    }
                    src={media.poster ? media.src : `${media.src}#t=0.1`}
                    poster={media.poster}
                    aria-label={media.alt}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    onMouseEnter={(event) => {
                        if (!reduceMotion) event.currentTarget.play()
                    }}
                    onMouseLeave={(event) => event.currentTarget.pause()}
                    className={`w-full h-full object-cover object-top ${className}`}
                />
            )
        }

        const autoplay = media.loop && !reduceMotion
        return (
            <video
                ref={videoRef}
                onLoadedMetadata={(event) =>
                    applyPlaybackRate(event.currentTarget)
                }
                // #t=0.1 makes Safari show the first frame when there's no poster
                src={media.poster ? media.src : `${media.src}#t=0.1`}
                poster={media.poster}
                aria-label={media.alt}
                muted={media.loop}
                loop={media.loop}
                playsInline
                autoPlay={autoplay}
                controls={!autoplay}
                preload="metadata"
                className={`w-full h-full ${
                    autoplay
                        ? "object-cover object-top"
                        : "object-contain bg-black"
                } ${className}`}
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
