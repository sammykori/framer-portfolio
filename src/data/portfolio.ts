import dayjs from "dayjs"
import portfolio from "./portfolio.json"

export type ProjectMedia = {
    type: "image" | "video"
    src: string // under /public, e.g. /img/portfolio/loranj/dashboard.png
    alt: string // what the screenshot or recording shows
    poster?: string // video only: still image shown before it plays
    // video only: true = short clip that autoplays muted on a loop like a GIF;
    // otherwise it's a demo with controls that downloads only when played
    loop?: boolean
    playbackRate?: number // video only: e.g. 2 plays a long demo at double speed
}

export type FullstackProject = {
    slug: string
    name: string
    company: string
    role: string
    date: string // YYYY-MM-DD, or YYYY when the month isn't known
    image?: string // card thumbnail; falls back to the first image in media
    tools: string[]
    tagline?: string
    summary: string
    overview: string
    highlights: string[]
    link?: string
    featured?: boolean // shown full width at the top of the portfolio
    media?: ProjectMedia[]
}

const byNewest = <T extends { date: string }>(items: T[]) =>
    [...items].sort((a, b) => dayjs(b.date).diff(dayjs(a.date)))

const fullstackProjects = byNewest(portfolio.fullstack as FullstackProject[])
const featuredProject = fullstackProjects.find((project) => project.featured)
const otherProjects = fullstackProjects.filter((project) => !project.featured)

const getFullstackProject = (slug: string) =>
    fullstackProjects.find((item) => item.slug === slug)

const formatDate = (date: string) =>
    /^\d{4}$/.test(date) ? date : dayjs(date).format("MMM YYYY")

const thumbnailOf = (project: FullstackProject) =>
    project.image ?? project.media?.find((m) => m.type === "image")?.src

export {
    fullstackProjects,
    featuredProject,
    otherProjects,
    getFullstackProject,
    formatDate,
    thumbnailOf,
}
