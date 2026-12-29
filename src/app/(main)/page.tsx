"use client"
import {
    motion,
    transform,
    useReducedMotion,
    useMotionValue,
    useScroll,
    useTransform,
} from "motion/react"
import { staggerParent, staggerChildX, slideUp } from "@/motion"
import { useEffect, useRef } from "react"
import FlippingText from "@/components/home/FlippingText"
import Image from "next/image"
import Link from "next/link"
import { contact } from "@/data/contact"

export default function Home() {
    const reduceMotion = useReducedMotion()
    const containerRef = useRef(null)
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    })
    const text1p1Opacity = useTransform(scrollYProgress, [0, 0.04], [1, 0])
    const text1p2Opacity = useTransform(scrollYProgress, [0, 0.04], [0, 1])
    const text1p1Rotate = useTransform(scrollYProgress, [0, 0.04], [0, 90])
    const text1p2Rotate = useTransform(scrollYProgress, [0, 0.04], [90, 0])

    const text2p1Opacity = useTransform(scrollYProgress, [0.03, 0.08], [1, 0])
    const text2p2Opacity = useTransform(scrollYProgress, [0.03, 0.08], [0, 1])
    const text2p1Rotate = useTransform(scrollYProgress, [0.03, 0.08], [0, 90])
    const text2p2Rotate = useTransform(scrollYProgress, [0.03, 0.08], [90, 0])

    const text3p1Opacity = useTransform(scrollYProgress, [0.07, 0.12], [1, 0])
    const text3p2Opacity = useTransform(scrollYProgress, [0.07, 0.12], [0, 1])
    const text3p1Rotate = useTransform(scrollYProgress, [0.07, 0.12], [0, 90])
    const text3p2Rotate = useTransform(scrollYProgress, [0.07, 0.12], [90, 0])

    const text4p1Opacity = useTransform(scrollYProgress, [0.11, 0.16], [1, 0])
    const text4p2Opacity = useTransform(scrollYProgress, [0.11, 0.16], [0, 1])
    const text4p1Rotate = useTransform(scrollYProgress, [0.11, 0.16], [0, 90])
    const text4p2Rotate = useTransform(scrollYProgress, [0.11, 0.16], [90, 0])

    const text1d1Opacity = useTransform(scrollYProgress, [0.3, 0.34], [1, 0])
    const text1d2Opacity = useTransform(scrollYProgress, [0.3, 0.34], [0, 1])
    const text1d1Rotate = useTransform(scrollYProgress, [0.3, 0.34], [0, 90])
    const text1d2Rotate = useTransform(scrollYProgress, [0.3, 0.34], [90, 0])

    const text2d1Opacity = useTransform(scrollYProgress, [0.33, 0.38], [1, 0])
    const text2d2Opacity = useTransform(scrollYProgress, [0.33, 0.38], [0, 1])
    const text2d1Rotate = useTransform(scrollYProgress, [0.33, 0.38], [0, 90])
    const text2d2Rotate = useTransform(scrollYProgress, [0.33, 0.38], [90, 0])

    const text3d1Opacity = useTransform(scrollYProgress, [0.37, 0.42], [1, 0])
    const text3d2Opacity = useTransform(scrollYProgress, [0.37, 0.42], [0, 1])
    const text3d1Rotate = useTransform(scrollYProgress, [0.37, 0.42], [0, 90])
    const text3d2Rotate = useTransform(scrollYProgress, [0.37, 0.42], [90, 0])

    const text4d1Opacity = useTransform(scrollYProgress, [0.41, 0.46], [1, 0])
    const text4d2Opacity = useTransform(scrollYProgress, [0.41, 0.46], [0, 1])
    const text4d1Rotate = useTransform(scrollYProgress, [0.41, 0.46], [0, 90])
    const text4d2Rotate = useTransform(scrollYProgress, [0.41, 0.46], [90, 0])

    const text5p1Opacity = useTransform(scrollYProgress, [0.12, 0.17], [1, 0])
    const text5p1Rotate = useTransform(scrollYProgress, [0.12, 0.17], [0, 90])

    const text6p1Opacity = useTransform(scrollYProgress, [0.5, 1], [0, 1])
    const text6p1Rotate = useTransform(scrollYProgress, [0.96, 1], [0, 90])

    const imageOpacity = useTransform(scrollYProgress, [0.05, 0.16], [0, 1])
    const imageRotate = useTransform(scrollYProgress, [0.12, 0.17], [0, 90])

    // How far the strip must travel so its right edge meets the viewport's
    // right edge. Measured rather than hardcoded so it works at any width.
    const trackRef = useRef<HTMLElement>(null)
    const scrollDistance = useMotionValue(0)
    useEffect(() => {
        const track = trackRef.current
        if (!track) return
        const measure = () =>
            scrollDistance.set(
                Math.max(0, track.scrollWidth - window.innerWidth)
            )
        measure()
        const observer = new ResizeObserver(measure)
        observer.observe(track)
        window.addEventListener("resize", measure)
        return () => {
            observer.disconnect()
            window.removeEventListener("resize", measure)
        }
    }, [scrollDistance])

    const contentX = useTransform(
        [scrollYProgress, scrollDistance],
        ([progress, distance]: number[]) =>
            transform(
                progress,
                [0, 0.18, 0.3, 0.47],
                [0, 0, -distance, -distance]
            )
    )

    return (
        <div className="relative overflow-x-clip">
            <main
                ref={containerRef}
                className="relative h-[300vh] bg-orange-100 font-nixie"
            >
                <h1 className="sr-only">
                    Sammy Kori, senior full stack and product engineer in London
                </h1>
                <motion.section
                    ref={trackRef}
                    style={{ x: contentX }}
                    className="sticky top-28 h-[calc(100svh-112px)] w-max flex px-(--pad) [--pad:1rem] [--text:80vw] [--photo:100vw] md:[--pad:5rem] md:[--text:60vw] md:[--photo:calc(80vw_-_10rem)]"
                >
                    <div className="w-(--text) shrink-0 flex flex-col justify-start xl:justify-between items-start relative z-10">
                        <motion.ul
                            variants={staggerParent}
                            initial="hidden"
                            animate="visible"
                            className="text-[calc(var(--text)/12.5)] leading-[1.2] xl:text-8xl xl:leading-30 2xl:text-9xl 2xl:leading-40"
                        >
                            <motion.li
                                variants={staggerChildX}
                                className="h-[1.8em] xl:h-40 relative"
                            >
                                <FlippingText
                                    textOpacity={text1p1Opacity}
                                    textRotate={text1p1Rotate}
                                >
                                    SIMPLICITY
                                </FlippingText>
                                <FlippingText
                                    textOpacity={text1p2Opacity}
                                    textRotate={text1p2Rotate}
                                >
                                    I&apos;m{" "}
                                    <span className="text-orange-600 font-bold">
                                        Sammy Kori
                                    </span>
                                    ,
                                </FlippingText>
                            </motion.li>

                            <motion.li
                                variants={staggerChildX}
                                className="h-[1.8em] xl:h-40 relative"
                            >
                                <FlippingText
                                    textOpacity={text2p1Opacity}
                                    textRotate={text2p1Rotate}
                                >
                                    IS THE
                                </FlippingText>
                                <FlippingText
                                    textOpacity={text2p2Opacity}
                                    textRotate={text2p2Rotate}
                                >
                                    a front end leaning
                                </FlippingText>
                            </motion.li>
                            <motion.li
                                variants={staggerChildX}
                                className="h-[1.8em] xl:h-40 relative"
                            >
                                <FlippingText
                                    textOpacity={text3p1Opacity}
                                    textRotate={text3p1Rotate}
                                >
                                    ULTIMATE
                                </FlippingText>
                                <FlippingText
                                    textOpacity={text3p2Opacity}
                                    textRotate={text3p2Rotate}
                                >
                                    full-stack developer
                                </FlippingText>
                            </motion.li>
                            <motion.li
                                variants={staggerChildX}
                                className="h-[1.8em] xl:h-40 relative"
                            >
                                <FlippingText
                                    textOpacity={text4p1Opacity}
                                    textRotate={text4p1Rotate}
                                >
                                    SOPHISTICATION
                                </FlippingText>
                                <FlippingText
                                    textOpacity={text4p2Opacity}
                                    textRotate={text4p2Rotate}
                                >
                                    &amp; product engineer
                                </FlippingText>
                            </motion.li>
                        </motion.ul>
                        <motion.div
                            variants={slideUp}
                            initial="hidden"
                            animate="visible"
                            className="self-end mt-[1em] xl:mt-0 xl:absolute xl:bottom-10 xl:right-10"
                        >
                            <motion.p
                                style={{
                                    opacity: text5p1Opacity,
                                    rotateX: reduceMotion ? 0 : text5p1Rotate,
                                    transformOrigin: "top",
                                }}
                                className="text-base md:text-2xl xl:text-4xl whitespace-nowrap"
                            >
                                - LEONARDO DA VINCI
                            </motion.p>
                        </motion.div>
                    </div>
                    {/*
                      Half the face shows at each end of the scroll when the
                      photo's centre sits at 100vw and the track is 200vw wide.
                      Track = pad + text + photo + text + pad, so the photo's
                      side margins are 100vw - pad - text - photo/2 (negative
                      where the photo overlaps the text panels). --pad, --text
                      and --photo are set per breakpoint on the track above.
                    */}
                    <motion.div className="relative h-full w-(--photo) mx-[calc(100vw_-_var(--pad)_-_var(--text)_-_var(--photo)_/_2)] shrink-0">
                        <Image
                            src="/img/main_img.png"
                            alt="Portrait of Sammy Kori"
                            fill
                            // The hero's main image: preload it at high priority.
                            // Lazy loading misses it at some widths because the
                            // track is translated sideways.
                            preload
                            fetchPriority="high"
                            sizes="(min-width: 768px) 80vw, 100vw"
                            style={{
                                objectFit: "contain",
                                objectPosition: "bottom",
                            }}
                            className="object-contain"
                        />
                    </motion.div>
                    <div className="w-(--text) shrink-0 flex flex-col justify-start items-start relative z-10">
                        <motion.ul
                            variants={staggerParent}
                            initial="hidden"
                            animate="visible"
                            className="w-full flex flex-col text-[calc(var(--text)/12.5)] leading-[1.2] xl:text-8xl xl:leading-30 2xl:text-9xl 2xl:leading-40"
                        >
                            <motion.li
                                variants={staggerChildX}
                                className="h-[1.8em] xl:h-40 relative flex justify-end"
                            >
                                <FlippingText
                                    textOpacity={text1d1Opacity}
                                    textRotate={text1d1Rotate}
                                >
                                    I turn messy problems
                                </FlippingText>
                                <FlippingText
                                    textOpacity={text1d2Opacity}
                                    textRotate={text1d2Rotate}
                                >
                                    On the fun side,
                                </FlippingText>
                            </motion.li>

                            <motion.li
                                variants={staggerChildX}
                                className="h-[1.8em] xl:h-40 relative flex justify-end"
                            >
                                <FlippingText
                                    textOpacity={text2d1Opacity}
                                    textRotate={text2d1Rotate}
                                >
                                    into products people
                                </FlippingText>
                                <FlippingText
                                    textOpacity={text2d2Opacity}
                                    textRotate={text2d2Rotate}
                                >
                                    I play 7-A-SIDE
                                </FlippingText>
                            </motion.li>
                            <motion.li
                                variants={staggerChildX}
                                className="h-[1.8em] xl:h-40 relative flex justify-end"
                            >
                                <FlippingText
                                    textOpacity={text3d1Opacity}
                                    textRotate={text3d1Rotate}
                                >
                                    use, with AI that&apos;s
                                </FlippingText>
                                <FlippingText
                                    textOpacity={text3d2Opacity}
                                    textRotate={text3d2Rotate}
                                >
                                    football{" "}
                                    <span className="inline-block cursor-pointer hover:animate-bounce">
                                        ⚽️
                                    </span>{" "}
                                    and
                                </FlippingText>
                            </motion.li>
                            <motion.li
                                variants={staggerChildX}
                                className="h-[1.8em] xl:h-40 relative flex justify-end"
                            >
                                <FlippingText
                                    textOpacity={text4d1Opacity}
                                    textRotate={text4d1Rotate}
                                >
                                    safe and accountable.
                                </FlippingText>
                                <FlippingText
                                    textOpacity={text4d2Opacity}
                                    textRotate={text4d2Rotate}
                                >
                                    8 ball pool{" "}
                                    <span className="inline-block cursor-pointer hover:animate-spin">
                                        🎱
                                    </span>
                                    .
                                </FlippingText>
                            </motion.li>
                        </motion.ul>
                    </div>
                </motion.section>
                {/* Pinned to the bottom of the scroll area and at least a screen tall;
                    grows upward when the text needs more room (phones), so
                    it never spills past the page onto the white layout. */}
                <motion.section className="absolute bottom-0 min-h-screen w-[100vw] bg-linear-to-b from-transparent from-10% via-orange-100 to-orange-200">
                    <motion.ul
                        variants={staggerParent}
                        initial="hidden"
                        animate="visible"
                        className="w-full md:w-5/6 lg:w-2/3 ml-auto flex flex-col text-base md:text-xl lg:text-2xl py-20 md:py-40 text-left px-4 md:px-20 gap-4"
                    >
                        <motion.li
                            variants={staggerChildX}
                            className="relative flex justify-end"
                        >
                            <motion.p
                                style={{
                                    opacity: text6p1Opacity,
                                }}
                            >
                                Previously at{" "}
                                <Link
                                    href="https://earthstormmedia.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="underline underline-offset-4 font-bold text-orange-700 font-bold"
                                >
                                    Earthstorm Media
                                </Link>{" "}
                                building Shopify storefronts, CMS features, and
                                media tools for UK businesses.
                            </motion.p>
                        </motion.li>
                        <motion.li
                            variants={staggerChildX}
                            className="relative flex justify-end"
                        >
                            <motion.p
                                style={{
                                    opacity: text6p1Opacity,
                                }}
                            >
                                Now I focus on my product studio,{" "}
                                <Link
                                    href="https://webbedglobal.co.uk"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="underline underline-offset-4 font-bold text-orange-700 font-bold"
                                >
                                    Webbed Global
                                </Link>
                                , building{" "}
                                <Link
                                    href="https://borderless.webbedglobal.co.uk"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="underline underline-offset-4 font-bold text-orange-700 font-bold"
                                >
                                    Borderless
                                </Link>
                                , an AI-powered immigration guidance app and{" "}
                                <Link
                                    href="https://loranj.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="underline underline-offset-4 font-bold text-orange-700 font-bold"
                                >
                                    Loranj
                                </Link>
                                , a promotions tech as a service for UK brands
                                and promotions & marketing agencies.
                            </motion.p>
                        </motion.li>
                        <motion.li
                            variants={staggerChildX}
                            className="relative flex justify-end"
                        >
                            <motion.p
                                style={{
                                    opacity: text6p1Opacity,
                                }}
                            >
                                In between, I{" "}
                                <Link
                                    href="/blog"
                                    className="underline underline-offset-4 font-bold text-orange-700 font-bold"
                                >
                                    write
                                </Link>{" "}
                                , I create{" "}
                                <Link
                                    href="https://www.youtube.com/@samandraypodcast"
                                    className="underline underline-offset-4 font-bold text-orange-700 font-bold"
                                >
                                    content
                                </Link>{" "}
                                about immigration, tech , building products, the
                                tools I pick up along the way, and how AI
                                governance is changing what responsible
                                engineering looks like.
                            </motion.p>
                        </motion.li>
                        <motion.li
                            variants={staggerChildX}
                            className="relative flex flex-col gap-2 justify-end"
                        >
                            <motion.h2
                                style={{
                                    opacity: text6p1Opacity,
                                }}
                                className="text-2xl md:text-4xl font-bold"
                            >
                                Let&apos;s connect
                            </motion.h2>

                            <motion.p
                                style={{
                                    opacity: text6p1Opacity,
                                }}
                            >
                                Let&apos;s build something thoughtful together.
                                Find me on{" "}
                                <Link
                                    href={contact.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="underline underline-offset-4 font-bold text-orange-700 font-bold"
                                >
                                    LinkedIn
                                </Link>
                                , see what I&apos;m shipping on{" "}
                                <Link
                                    href={contact.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="underline underline-offset-4 font-bold text-orange-700 font-bold"
                                >
                                    GitHub
                                </Link>
                                , or just{" "}
                                <Link
                                    href={`mailto:${contact.email}`}
                                    className="underline underline-offset-4 font-bold text-orange-700 font-bold"
                                >
                                    say hello
                                </Link>{" "}
                                by email.
                            </motion.p>
                        </motion.li>
                    </motion.ul>
                </motion.section>
            </main>
        </div>
    )
}
