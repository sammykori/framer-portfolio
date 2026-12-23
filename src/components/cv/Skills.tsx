import { skillGroups, certifications } from "@/data/experience"

function Skills() {
    return (
        <section className="w-full flex flex-col mt-20">
            <h2 className="text-right text-2xl md:text-4xl float-right font-bold">
                SKILLS &amp; EXPERTISE
            </h2>
            <dl className="flex flex-col gap-6 mt-6 text-xl md:text-2xl">
                {skillGroups.map((group) => (
                    <div key={group.name}>
                        <dt className="font-bold">{group.name}</dt>
                        <dd>{group.skills}</dd>
                    </div>
                ))}
            </dl>
            <h3 className="text-2xl md:text-3xl font-bold mt-10">
                Certifications
            </h3>
            <ul className="list-disc list-inside text-xl md:text-2xl mt-4 flex flex-col gap-2">
                {certifications.map((certification) => (
                    <li key={certification}>{certification}</li>
                ))}
            </ul>
        </section>
    )
}

export default Skills
