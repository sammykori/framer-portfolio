import { Icon } from "@iconify/react"
import { experienceData } from "@/data/experience"
import Image from "next/image"

type JobProps = {
    job: (typeof experienceData)[0] // Adjust the type according to the structure of your
}

function Job({ job }: JobProps) {
    return (
        <div className="w-full border-b py-8 md:p-10 flex gap-4 md:gap-8">
            <div className="shrink-0 flex flex-col gap-2 items-center">
                <div className="rounded-full aspect-square size-10 md:size-16 bg-gray-200 flex items-center justify-center relative">
                    {job.imageUrl ? (
                        <Image
                            src={`/img/job${job.imageUrl}`}
                            alt={job.company}
                            fill
                            sizes="64px"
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
                <hr className="h-full w-0.5 bg-orange-800"></hr>
            </div>
            <div className="flex flex-col min-w-0 flex-1">
                <div className="flex flex-col gap-4 md:gap-6">
                    <h3 className="text-2xl md:text-3xl underline">
                        {job.role}
                    </h3>
                    <p className="text-xl md:text-2xl">
                        <span className="font-bold">{job.company}</span> -{" "}
                        {job.duration}
                    </p>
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
