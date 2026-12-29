"use client"
import Link from "next/link"
import { slideDown, staggerParent, staggerChildX, fade } from "@/motion"
import { motion } from "motion/react"
import { Icon } from "@iconify/react"
import { useState } from "react"
import { usePathname } from "next/navigation"
import { contact } from "@/data/contact"

// One list for desktop and mobile so they can't drift apart again
const links = [
    { name: "HOME", href: "/" },
    { name: "PORTFOLIO", href: "/portfolio" },
    { name: "CV", href: "/cv" },
    { name: "BLOG", href: "/blog" },
]

const socials = [
    { name: "GitHub", href: contact.github, icon: "mdi:github" },
    { name: "LinkedIn", href: contact.linkedin, icon: "mdi:linkedin" },
]

const isActive = (pathname: string, href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href)

function NavigationMenu() {
    const [isOpen, setIsOpen] = useState(false)
    const pathname = usePathname()
    const close = () => setIsOpen(false)

    return (
        <>
            <motion.nav
                aria-label="Main"
                variants={slideDown}
                initial="hidden"
                animate="visible"
                className="flex w-full flex-row items-center justify-between px-4 md:px-20 py-4 font-nixie text-2xl bg-orange-100 z-50"
            >
                <motion.div variants={fade} initial="hidden" animate="visible">
                    <Link
                        href="/"
                        onClick={close}
                        className="text-lg md:text-2xl font-bold text-nowrap"
                    >
                        SAMMY KORI
                    </Link>
                </motion.div>
                <motion.button
                    variants={fade}
                    initial="hidden"
                    animate="visible"
                    className="lg:hidden"
                    aria-label={isOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isOpen}
                    aria-controls="mobile-menu"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <Icon
                        icon={isOpen ? "mdi:close" : "mdi:menu"}
                        className="text-3xl"
                        aria-hidden
                    />
                </motion.button>
                <motion.ul
                    variants={staggerParent}
                    initial="hidden"
                    animate="visible"
                    className="flex-row items-center gap-5 xl:gap-8 text-lg xl:text-2xl hidden lg:flex"
                >
                    {links.map((link) => {
                        const active = isActive(pathname, link.href)
                        return (
                            <motion.li key={link.name} variants={staggerChildX}>
                                <Link
                                    href={link.href}
                                    aria-current={active ? "page" : undefined}
                                    className={
                                        active
                                            ? "text-orange-700 font-bold"
                                            : ""
                                    }
                                >
                                    {link.name}
                                </Link>
                            </motion.li>
                        )
                    })}
                    {socials.map((social) => (
                        <motion.li key={social.name} variants={staggerChildX}>
                            <a
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${social.name} (opens in a new tab)`}
                            >
                                <Icon
                                    icon={social.icon}
                                    className="size-6"
                                    aria-hidden
                                />
                            </a>
                        </motion.li>
                    ))}
                </motion.ul>
            </motion.nav>
            {isOpen && (
                <motion.div
                    id="mobile-menu"
                    className="absolute inset-x-0 top-full w-full bg-orange-100 h-screen flex z-50 px-4 lg:hidden"
                >
                    <motion.ul
                        variants={staggerParent}
                        initial="hidden"
                        animate="visible"
                        className="flex-col items-start gap-8 flex justify-start text-black text-2xl font-nixie my-10"
                    >
                        {links.map((link) => {
                            const active = isActive(pathname, link.href)
                            return (
                                <motion.li
                                    key={link.name}
                                    variants={staggerChildX}
                                >
                                    <Link
                                        href={link.href}
                                        onClick={close}
                                        aria-current={
                                            active ? "page" : undefined
                                        }
                                        className={
                                            active
                                                ? "text-orange-700 font-bold"
                                                : ""
                                        }
                                    >
                                        {link.name}
                                    </Link>
                                </motion.li>
                            )
                        })}

                        <motion.li
                            variants={staggerChildX}
                            className="flex gap-6"
                        >
                            {socials.map((social) => (
                                <a
                                    key={social.name}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`${social.name} (opens in a new tab)`}
                                >
                                    <Icon
                                        icon={social.icon}
                                        className="size-8"
                                        aria-hidden
                                    />
                                </a>
                            ))}
                        </motion.li>
                    </motion.ul>
                </motion.div>
            )}
        </>
    )
}

export default NavigationMenu
