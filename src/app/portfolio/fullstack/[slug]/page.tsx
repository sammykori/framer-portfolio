import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import DetailView from '@/components/portfolio/DetailView'
import ProjectMediaView from '@/components/portfolio/ProjectMediaView'
import {
    formatDate,
    fullstackProjects,
    getFullstackProject,
} from '@/data/portfolio'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
    return fullstackProjects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const project = getFullstackProject((await params).slug)
    return project
        ? { title: project.name, description: project.summary }
        : { title: 'Not found' }
}

export default async function FullstackDetailPage({ params }: Props) {
    const project = getFullstackProject((await params).slug)
    if (!project) notFound()

    // Screenshots and recordings first; older projects only have a card image
    const gallery = project.media?.length
        ? project.media
        : project.image
          ? [{ type: 'image' as const, src: project.image, alt: project.name }]
          : []

    return (
        <main className="flex-1 w-full bg-orange-100 font-nixie px-4 md:px-20 pb-20">
            <DetailView
                eyebrow={
                    project.featured ? 'FEATURED PROJECT' : 'FULL STACK PROJECT'
                }
                title={project.name}
                summary={project.summary}
                meta={[
                    { label: 'COMPANY', value: project.company },
                    { label: 'ROLE', value: project.role },
                    { label: 'DATE', value: formatDate(project.date) },
                ]}
                media={
                    <div className="flex flex-col gap-4">
                        {(gallery.length ? gallery : [undefined]).map(
                            (item, index) => (
                                <div
                                    key={item?.src ?? 'fallback'}
                                    className="w-full aspect-video border border-orange-600 p-2"
                                >
                                    <div className="w-full h-full bg-orange-200 relative overflow-hidden">
                                        <ProjectMediaView
                                            media={item}
                                            fallbackTitle={project.name}
                                            fallbackSubtitle={project.tagline}
                                            sizes="(min-width: 896px) 896px, 100vw"
                                            priority={index === 0}
                                        />
                                    </div>
                                </div>
                            )
                        )}
                    </div>
                }
                tags={project.tools.map((label) => ({ label }))}
                overview={project.overview}
                listTitle="Highlights"
                list={project.highlights}
                link={project.link}
            />
        </main>
    )
}
