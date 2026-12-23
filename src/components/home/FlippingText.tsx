import { motion, useReducedMotion, type MotionValue } from "motion/react"

type FlippingTextProps = {
    children: React.ReactNode
    textOpacity: MotionValue<number>
    textRotate: MotionValue<number>
}

function FlippingText({
    children,
    textOpacity,
    textRotate,
}: FlippingTextProps) {
    // Scroll-driven style values aren't covered by MotionConfig, so with
    // reduced motion the 3D flip becomes a plain crossfade.
    const reduceMotion = useReducedMotion()
    return (
        <motion.span
            style={{
                opacity: textOpacity,
                rotateX: reduceMotion ? 0 : textRotate,
                transformOrigin: "top",
            }}
            className="absolute block whitespace-nowrap"
        >
            {children}
        </motion.span>
    )
}

export default FlippingText
