import Link from "next/link"
import { Icon } from "@iconify/react"
import { contact } from "@/data/contact"

function NameLinks() {
    return (
        <section>
            <h1 className="text-4xl md:text-7xl font-bold">SAMUEL KORI</h1>
            <p className="mt-4 text-xl md:text-3xl text-orange-700 font-bold">
                Senior Full Stack &amp; Product Engineer
            </p>
            <p className="mt-2 text-lg md:text-2xl">{contact.location}</p>
            <div className="mt-4 flex flex-row items-center">
                <Icon icon="mdi:email-outline" className="mr-4 size-6" />
                <a
                    href={`mailto:${contact.email}`}
                    className="text-lg md:text-2xl lg:text-xl xl:text-2xl break-all"
                >
                    {contact.email}
                </a>
            </div>
            <div className="mt-4 flex flex-row items-center">
                <Icon icon="mdi:github" className="mr-4 size-6" />
                <Link href={contact.github} className="text-lg md:text-2xl ">
                    Github
                </Link>
                <Icon icon="solar:link-bold-duotone" className="ml-2" />
            </div>
            <div className="mt-4 flex flex-row items-center">
                <Icon icon="mdi:linkedin" className="mr-4 size-6" />
                <Link href={contact.linkedin} className="text-lg md:text-2xl ">
                    LinkedIn
                </Link>
                <Icon icon="solar:link-bold-duotone" className="ml-2" />
            </div>
            <div className="mt-4 flex flex-row items-center">
                <Icon icon="mdi:youtube" className="mr-4 size-6" />
                <Link href={contact.youtube} className="text-lg md:text-2xl ">
                    YouTube
                </Link>
                <Icon icon="solar:link-bold-duotone" className="ml-2" />
            </div>
        </section>
    )
}

export default NameLinks
