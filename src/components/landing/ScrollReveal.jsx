import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const ScrollReveal = ({ children, className = "", delay = 0 }) => {
    const ref = useRef(null)

    useEffect(() => {
        const element = ref.current

        gsap.fromTo(element,
            {
                opacity: 0,
                y: 50,
            },
            {
                opacity: 1,
                y: 0,
                duration: 1,
                ease: "power3.out",
                delay: delay,
                scrollTrigger: {
                    trigger: element,
                    start: "top 85%", // Start animation when top of element hits 85% of viewport
                    toggleActions: "play none none reverse", // Play on enter, reverse on leave
                }
            }
        )
    }, [delay])

    return (
        <div ref={ref} className={className}>
            {children}
        </div>
    )
}

export default ScrollReveal
