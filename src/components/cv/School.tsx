import { Icon } from "@iconify/react"
import { educationData } from "@/data/experience"
import Image from "next/image"

type EducationProps = {
    education: (typeof educationData)[0] // Adjust the type according to the structure of your
}

function School({ education }: EducationProps) {
    return (
        <div className="w-full border-b py-8 md:p-10 flex gap-4 md:gap-8">
            <div className="shrink-0 flex flex-col gap-2 items-center">
                <div className="rounded-full aspect-square size-10 bg-gray-200 flex items-center justify-center relative">
                    <Image
                        src={`/img/school${education.image}`}
                        alt={education.institution}
                        fill
                        sizes="40px"
                        style={{
                            objectFit: "contain",
                            objectPosition: "center",
                        }}
                        className="object-cover rounded-full"
                    />
                    {/* <Icon icon="mdi:briefcase" className="size-4 " /> */}
                </div>
                <hr className="h-full w-0.5 bg-orange-800"></hr>
            </div>
            <div className="flex flex-col min-w-0 flex-1">
                <div className="flex flex-col gap-4 md:gap-6">
                    <h3 className="text-2xl md:text-3xl underline">
                        {education.institution}
                    </h3>

                    <p className="text-xl">
                        {education.degree}{" "}
                        <span className="italic text-lg">
                            {education.duration}
                        </span>
                    </p>
                </div>
            </div>
        </div>
    )
}

export default School
