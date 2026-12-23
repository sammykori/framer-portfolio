function Summary() {
    return (
        <section className="w-full flex flex-col mt-20">
            <h2 className="text-right text-2xl md:text-4xl float-right font-bold">
                SUMMARY
            </h2>

            <div className="text-xl md:text-2xl flex flex-col gap-6 mt-4">
                <p>
                    I&apos;m a{" "}
                    <span className="font-bold">
                        senior full stack and product engineer
                    </span>{" "}
                    and a builder at heart. I&apos;m happiest taking a messy
                    problem and turning it into a product people use, and
                    I&apos;ve done that in startups, agencies and my own company
                    across Ghana and the UK.
                </p>
                <p>
                    Over five years I&apos;ve shipped secure web and mobile
                    platforms in <span className="font-bold">TypeScript</span>,{" "}
                    <span className="font-bold">React</span> and{" "}
                    <span className="font-bold">Node.js</span>, from race-safe
                    promotion engines to a CMS behind 20+ client sites. I lead
                    development teams, set technical standards and work closely
                    with stakeholders to decide what&apos;s worth building, not
                    just how to build it.
                </p>
                <p>
                    Lately I&apos;ve been focused on AI: building assistants on{" "}
                    <span className="font-bold">Amazon Bedrock</span> with RAG
                    and guardrails, and following{" "}
                    <span className="font-bold">AI governance</span> closely,
                    because shipping AI responsibly is becoming part of the
                    engineering job. I bring a security-first mindset from my
                    MSc in Cyber Security and First-Class BSc in Computer
                    Science.
                </p>
            </div>
        </section>
    )
}

export default Summary
