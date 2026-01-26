export interface MarqueeProps {
    children: React.ReactNode;
    direction?: "left" | "right";
    pauseOnHover?: boolean;
    className?: string;
}