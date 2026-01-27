import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const ThemeShowcase = () => {
    const sectionRef = useRef(null)
    const trackRef = useRef(null)
    const cardsRef = useRef([])

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const track = trackRef.current
            const cards = cardsRef.current

            // Calculate total scroll distance with perfect centering logic
            // We need to scroll far enough that even the LAST card can reach the CENTER of the screen.
            const scrollAmount = track.scrollWidth - window.innerWidth;

            // Main Timeline
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top top",
                    end: "+=3000", // Controls the speed of the scroll
                    pin: true,
                    scrub: 1,
                    anticipatePin: 1
                }
            })

            // 1. Initial Pop-up Animation (Staggered)
            tl.from(cards, {
                y: 100,
                opacity: 0,
                duration: 0.5,
                stagger: 0.1,
                ease: "power2.out"
            })

            // 2. Horizontal Scroll with Zoom Effect
            const horizontalScroll = gsap.to(track, {
                x: -scrollAmount,
                ease: "none",
                duration: 3,
                onUpdate: () => {
                    // Calculate center position
                    const center = window.innerWidth / 2;

                    cards.forEach((card) => {
                        if (!card) return;
                        const rect = card.getBoundingClientRect();
                        const cardCenter = rect.left + rect.width / 2;
                        const distance = Math.abs(center - cardCenter);

                        // Tighter zoom effect to prevent clipping
                        let scale = 1;
                        if (distance < 300) {
                            scale = 1 + (1 - distance / 300) * 0.15;
                        }

                        // Apply scale
                        gsap.set(card, { scale: scale, zIndex: Math.round(scale * 100) });
                    });
                }
            })

            tl.add(horizontalScroll, "<")

        }, sectionRef)

        return () => ctx.revert()
    }, [])

    // Data
    const retroPhones = [
        {
            name: 'Anna Leung',
            verified: true,
            handle: '@annaleung · Curated',
            avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop',
            bg: 'bg-cyan-400',
            buttons: [
                { text: 'Follow me on Instagram', color: 'bg-yellow-300 text-gray-900' },
                { text: 'Join My Newsletter', color: 'bg-yellow-300 text-gray-900' },
                { text: 'Buy Me a Coffee', color: 'bg-yellow-300 text-gray-900' },
                { text: 'Shop My Merch', color: 'bg-yellow-300 text-gray-900' },
                { text: 'New video is out!', color: 'bg-yellow-300 text-gray-900' }
            ]
        },
        {
            name: 'Cristofer Schleifer',
            verified: true,
            handle: 'Helping you save better, feel stronger...',
            avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop',
            bg: 'bg-amber-50',
            buttons: [
                { text: 'YouTube (Workouts)', color: 'bg-gray-800 text-white' },
                { text: 'Instagram', color: 'bg-gray-800 text-white' },
                { text: 'Free eBook', color: 'bg-gray-800 text-white' },
                { text: 'Class Booking (Calendly)', color: 'bg-gray-800 text-white' }
            ]
        },
        {
            name: 'Juno Rivers',
            verified: true,
            handle: '♥ 5 hearts, ♥ 2 links',
            avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop',
            bg: 'bg-emerald-800',
            bgImage: 'https://images.unsplash.com/photo-1512389142860-9c449e58a814?w=200&h=400&fit=crop',
            buttons: [
                { text: 'Spotify', color: 'bg-green-500 text-white', icon: '🎵' },
                { text: 'Apple Music', color: 'bg-red-500 text-white', icon: '🎵' },
                { text: 'YouTube', color: 'bg-red-600 text-white', icon: '▶' },
                { text: 'Bandcamp', color: 'bg-orange-500 text-white', icon: '🎵' },
                { text: 'Join My Newsletter', color: 'bg-white/20 text-white' }
            ]
        },
        {
            name: 'Mikaela Torres',
            verified: true,
            handle: 'All my projects in one cozy spot.',
            avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop',
            bg: 'bg-amber-50',
            bgImage: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=200&h=400&fit=crop',
            buttons: [
                { text: 'Follow me on Instagram', color: 'bg-white/80 text-gray-800' },
                { text: 'Join My Newsletter', color: 'bg-white/80 text-gray-800' },
                { text: 'Buy Me a Coffee', color: 'bg-white/80 text-gray-800' },
                { text: 'Shop My Merch', color: 'bg-white/80 text-gray-800' },
                { text: 'New video is out!', color: 'bg-white/80 text-gray-800' }
            ]
        }
    ]

    const basicPhones = [
        {
            name: 'Mikaela Torres',
            verified: true,
            handle: 'All my projects in one cozy spot.',
            avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop',
            bg: 'bg-white',
            buttons: [
                { text: 'Follow me on Instagram', color: 'bg-gray-100 text-gray-800' },
                { text: 'Join My Newsletter', color: 'bg-gray-100 text-gray-800' },
                { text: 'Buy Me a Coffee', color: 'bg-gray-100 text-gray-800' },
                { text: 'Shop My Merch', color: 'bg-gray-100 text-gray-800' },
                { text: 'New video is out!', color: 'bg-gray-100 text-gray-800' }
            ]
        },
        {
            name: 'SketchByNova',
            verified: false,
            handle: '✦ Artist & Creator',
            avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=80&h=80&fit=crop',
            bg: 'bg-pink-200',
            pattern: true,
            buttons: [
                { text: 'Follow me on Instagram', color: 'bg-white/70 text-gray-800' },
                { text: 'Etsy Shop', color: 'bg-white/70 text-gray-800' },
                { text: 'ArtStation', color: 'bg-white/70 text-gray-800' },
                { text: 'Buy Me a Coffee', color: 'bg-white/70 text-gray-800' },
                { text: 'NFT Gallery', color: 'bg-white/70 text-gray-800' }
            ]
        },
        {
            name: 'GlendyRays',
            verified: false,
            handle: '☆ Content Creator',
            avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=80&h=80&fit=crop',
            bg: 'bg-pink-400',
            stars: true,
            buttons: [
                { text: 'Follow me on TikTok', color: 'bg-white/80 text-gray-800' },
                { text: 'Follow me on Instagram', color: 'bg-white/80 text-gray-800' },
                { text: 'Buy Me a Coffee', color: 'bg-white/80 text-gray-800' },
                { text: 'YouTube Shorts', color: 'bg-blue-500 text-white' },
                { text: 'Booking (for collabs)', color: 'bg-white/80 text-gray-800' }
            ]
        }
    ]

    const PhoneCard = ({ phone, index, isRetro = true, globalIndex }) => (
        <div
            ref={el => cardsRef.current[globalIndex] = el}
            className="flex-shrink-0"
            style={{
                width: 'clamp(180px, 16vw, 220px)',
                height: 'clamp(360px, 50vh, 440px)',
            }}
        >
            {/* Premium iPhone Frame */}
            <div className="bg-black rounded-[2.5rem] p-2.5 shadow-2xl h-full relative ring-1 ring-white/10">
                {/* Dynamic Island */}
                <div className="absolute top-3 left-1/2 -translate-x-1/2 w-20 h-5 bg-black rounded-full z-30 flex items-center justify-between px-4">
                    <div className="w-1 h-1 rounded-full bg-white/10"></div>
                    <div className="w-3.5 h-1 rounded-full bg-white/10"></div>
                </div>

                <div className={`${phone.bg} rounded-[2.1rem] overflow-hidden h-full relative border-[2px] border-white/5`}>
                    {phone.bgImage && (
                        <div className="absolute inset-0 opacity-50">
                            <img src={phone.bgImage} alt="" className="w-full h-full object-cover" />
                        </div>
                    )}
                    {phone.pattern && (
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.2)_1px,transparent_1px)] bg-[length:24px_24px]"></div>
                    )}
                    {phone.stars && (
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.5)_2px,transparent_2px),radial-gradient(circle_at_70%_60%,rgba(255,255,255,0.5)_2px,transparent_2px),radial-gradient(circle_at_40%_80%,rgba(255,255,255,0.5)_2px,transparent_2px)] bg-[length:40px_40px]"></div>
                    )}

                    <div className="p-8 pt-16 h-full flex flex-col items-center relative z-20 text-center">
                        {/* Profile Section */}
                        <div className="w-20 h-20 rounded-full overflow-hidden bg-white mb-4 shadow-xl border-2 border-white/50">
                            <img src={phone.avatar} alt={phone.name} className="w-full h-full object-cover" />
                        </div>
                        <div className={`mb-8 ${phone.bg.includes('emerald') || phone.bg.includes('pink-400') ? 'text-white' : 'text-gray-900'}`}>
                            <div className="text-xl font-bold flex items-center justify-center gap-1">
                                {phone.name}
                                {phone.verified && <span className="text-blue-500 text-sm">✓</span>}
                            </div>
                            <p className="text-xs opacity-70 mt-1">{phone.handle}</p>
                        </div>

                        {/* Social Bar */}
                        <div className="flex gap-4 mb-8">
                            {[1, 2, 3, 4].map(i => (
                                <div key={i} className={`w-8 h-8 rounded-full ${phone.bg.includes('emerald') ? 'bg-white/15' : 'bg-black/5'}`}></div>
                            ))}
                        </div>

                        {/* Action Buttons */}
                        <div className="w-full space-y-3 px-2">
                            {phone.buttons.map((btn, i) => (
                                <div key={i} className={`${btn.color} rounded-2xl px-4 py-3 text-[11px] font-bold shadow-sm backdrop-blur-sm`}>
                                    {btn.icon && <span className="mr-2">{btn.icon}</span>}
                                    {btn.text}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )

    return (
        <section
            ref={sectionRef}
            className="h-screen relative bg-primary overflow-hidden flex flex-col justify-center border-t border-gray-900"
        >
            <div className="container mx-auto px-4 h-full flex flex-col justify-between py-8">
                {/* Header */}
                <div className="text-center flex-shrink-0">
                    <span className="inline-block px-4 py-1.5 text-sm font-medium text-gray-400 bg-gray-900 rounded-full mb-4 border border-gray-800">
                        Customise your page
                    </span>
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 text-white">
                        Create your custom AI
                        <br />
                        site in minutes
                    </h2>
                    <p className="text-gray-400 text-base max-w-xl mx-auto mb-4">
                        Choose from 15+ trending themes or create your own,
                        <br />
                        add your links, and go live in seconds.
                    </p>
                    <button className="bg-accent hover:bg-accent-hover text-black font-bold px-6 py-2.5 rounded-full text-sm transition-colors">
                        Get started for free
                    </button>
                </div>

                {/* Phone Track Container */}
                <div className="flex-1 flex items-center pointer-events-none overflow-visible">
                    <div
                        ref={trackRef}
                        className="flex items-center gap-12 pl-[50vw] pr-[50vw] overflow-visible" // Added deep right padding
                    >
                        {/* RETRO Phones */}
                        {retroPhones.map((phone, index) => (
                            <PhoneCard
                                key={`retro-${index}`}
                                phone={phone}
                                index={index}
                                isRetro={true}
                                globalIndex={index}
                            />
                        ))}

                        {/* BASIC Phones */}
                        {basicPhones.map((phone, index) => (
                            <PhoneCard
                                key={`basic-${index}`}
                                phone={phone}
                                index={index}
                                isRetro={false}
                                globalIndex={retroPhones.length + index}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ThemeShowcase
