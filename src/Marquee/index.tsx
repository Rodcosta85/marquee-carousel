import type { MarqueeProps } from "../types/typings";

const Marquee: React.FC<MarqueeProps> = ({
    children,
    direction = "left",
    pauseOnHover = false,
    className = "",
}) => {
    return (
        <div className={`overflow-hidden flex w-full ${className}`}>
            <div
                className={`flex min-w-full shrink-0 items-center justify-around gap-4 
                    ${direction === "left" ? "animate-marquee" : "animate-marquee-reverse"}
                    ${pauseOnHover ? "hover:[animation-play-state:paused]" : ""}
                `}
            >
                {children}
            </div>

            {/* Duplicate for seamless looping */}
            <div
                aria-hidden="true"
                className={`flex min-w-full shrink-0 items-center justify-around gap-4 
                    ${direction === "left" ? "animate-marquee" : "animate-marquee-reverse"}
                    ${pauseOnHover ? "hover:[animation-play-state:paused]" : ""}
                `}
            >
                {children}
            </div>
        </div>
    )
}

export default Marquee;