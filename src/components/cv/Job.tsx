import { Icon } from "@iconify/react"
import { experienceData } from "@/data/experience"
import Image from "next/image"

type JobProps = {
    job: (typeof experienceData)[0] // Adjust the type according to the structure of your
}

function Job({ job }: JobProps) {
    return (
        <div className="w-full border-b p-10 grid grid-cols-12 ">
            <div className="h-full col-span-1 flex flex-col gap-2 items-center mr-10">
                <div className="rounded-full aspect-square size-10 md:size-16 bg-gray-200 flex items-center justify-center relative">
                    {job.imageUrl ? (
                        <Image
                            src={`/img/job${job.imageUrl}`}
                            alt={job.company}
                            fill
                            style={{
                                objectFit: "contain",
                                objectPosition: "center",
                            }}
                            className=" rounded-full"
                        />
                    ) : (
                        <Icon
                            icon="mdi:briefcase-outline"
                            className="size-5 md:size-8 text-gray-600"
                            aria-hidden
                        />
                    )}
                </div>
                <hr className="h-full w-0.5 bg-gray-200"></hr>
            </div>
            <div className="flex flex-col col-span-11">
                <div className="flex flex-col gap-6">
                    <h1 className="text-2xl md:text-3xl underline">
                        {job.role}
                    </h1>
                    <h2 className="text-xl md:text-2xl">
                        <span className="font-bold">{job.company}</span> -{" "}
                        {job.duration}
                    </h2>
                    <ul className="list-disc ml-5 text-xl md:text-2xl flex flex-col gap-4">
                        {job.responsibilities.map((element, index) => (
                            <li key={index}>{element}</li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default Job
