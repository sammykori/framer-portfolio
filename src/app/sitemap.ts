import type { MetadataRoute } from "next"
import { contact } from "@/data/contact"
import { getAllPosts } from "@/lib/blog"
import { fullstackProjects, governanceWork } from "@/data/portfolio"

export default function sitemap(): MetadataRoute.Sitemap {
    const url = (path: string) => `${contact.site}${path}`
    const posts = getAllPosts()

    return [
        { url: url("/"), priority: 1 },
        { url: url("/portfolio"), priority: 0.9 },
        { url: url("/cv"), priority: 0.9 },
        { url: url("/blog"), lastModified: posts[0]?.date, priority: 0.7 },
        ...fullstackProjects.map((project) => ({
            url: url(`/portfolio/fullstack/${project.slug}`),
            priority: 0.6,
        })),
        ...governanceWork.map((item) => ({
            url: url(`/portfolio/governance/${item.slug}`),
            priority: 0.6,
        })),
        ...posts.map((post) => ({
            url: url(`/blog/${post.slug}`),
            lastModified: post.date,
            priority: 0.5,
        })),
    ]
}
