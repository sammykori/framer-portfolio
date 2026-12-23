"use client"
import { MotionConfig } from "motion/react"

// Honour the OS "reduce motion" setting site-wide: motion skips transform
// and layout animations for those users and keeps opacity fades.
function MotionProvider({ children }: { children: React.ReactNode }) {
    return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}

export default MotionProvider
