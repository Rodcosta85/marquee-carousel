// tipificação das props do componente do carrossel em si
import type { MarqueeProps } from "../types/typings";

const Marquee: React.FC<MarqueeProps> = ({
    // children nesse caso é o array de logos que passamos no <Marquee></Marquee>
    children,
    direction = "left",
    pauseOnHover = false,
    className = "",
}) => {
    return (
        <div className={`overflow-hidden flex w-full ${className}`}>
            <div
            // direction define a direção da animação, usando um booleano para reverter ou não ela dependendo do valor de "direction" dentro da desestruturação das props
            // mesma situação para o hover, porém nesse caso usamos "animation-play-state" (que é uma propriedade de CSS para animações) para definir se pausamos ou não o carrossel no hover 
                className={`flex min-w-full shrink-0 items-center justify-around gap-4 
                    ${direction === "left" ? "animate-marquee" : "animate-marquee-reverse"}
                    ${pauseOnHover ? "hover:[animation-play-state:paused]" : ""}
                `}
            >
                {/* children é passado para podermos reusar esse carrossel para outras coisas, inves de somente os logos */}
                {children}
            </div>

            {/* carrossel precisa ser x2 para que não hajam espaços em branco no final. Se houver somente um, o carrossel fica em branco após o último item */}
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