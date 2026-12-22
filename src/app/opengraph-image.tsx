import { ImageResponse } from "next/og"

// Default social preview (LinkedIn, Slack, X). Pages with their own image,
// like blog posts, override it.
export const alt = "Sammy Kori: senior full stack and product engineer, London"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpengraphImage() {
    return new ImageResponse(
        <div
            style={{
                width: "100%",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                padding: 80,
                background: "#ffedd4",
                color: "#1c1917",
            }}
        >
            <div style={{ display: "flex", fontSize: 32, color: "#c2410c" }}>
                sammykori.com
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
                <div style={{ fontSize: 96, fontWeight: 700 }}>Sammy Kori</div>
                <div style={{ fontSize: 44, marginTop: 16 }}>
                    Senior full stack &amp; product engineer
                </div>
                <div style={{ fontSize: 32, marginTop: 24, color: "#57534e" }}>
                    Turning messy problems into secure products people use, with
                    AI that&apos;s safe and accountable.
                </div>
            </div>
            <div style={{ display: "flex", fontSize: 28, color: "#57534e" }}>
                London, UK
            </div>
        </div>,
        size
    )
}
