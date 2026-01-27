import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const AIAssistant = () => {
    const [view, setView] = useState('app')
    const sectionRef = useRef(null)
    const contentRef = useRef(null)

    useEffect(() => {
        const section = sectionRef.current
        const content = contentRef.current

        // Pop-up animation
        gsap.fromTo(content,
            {
                scale: 0.8,
                opacity: 0,
                y: 100
            },
            {
                scale: 1,
                opacity: 1,
                y: 0,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: section,
                    start: "top 85%", // Start when top of section hits 85% of viewport
                    end: "top top",
                    toggleActions: "play none none reverse"
                }
            }
        )
    }, [])

    const ProfileContent = () => (
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            {/* Profile */}
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden mb-3 ring-2 ring-white/20">
                <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=160&h=160&fit=crop"
                    alt="Jordan Paul"
                    className="w-full h-full object-cover"
                />
            </div>
            <div className="text-white font-semibold flex items-center justify-center gap-1 mb-1">
                Jordan Paul
                <span className="text-blue-400 text-sm">✓</span>
            </div>
            <div className="text-gray-400 text-xs mb-4">Curated bits from life and work.</div>

            {/* Social Icons */}
            <div className="flex justify-center gap-2 mb-6">
                <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-white text-xs">𝕏</div>
                <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-white text-xs">📷</div>
                <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-white text-xs">♪</div>
                <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-white text-xs">🎵</div>
            </div>

            {/* Links */}
            <div className="w-full max-w-xs space-y-2 mx-auto">
                <div className="bg-white/10 hover:bg-white/20 transition-colors rounded-lg px-4 py-2.5 text-center text-white text-sm cursor-pointer">
                    Follow me on Instagram
                </div>
                <div className="bg-white/10 hover:bg-white/20 transition-colors rounded-lg px-4 py-2.5 text-center text-white text-sm cursor-pointer">
                    Subscribe on Youtube
                </div>
                <div className="bg-white/10 hover:bg-white/20 transition-colors rounded-lg px-4 py-2.5 text-center text-white text-sm cursor-pointer">
                    Shop My Merch
                </div>
            </div>
        </div>
    )

    const ChatSection = () => (
        <div className="border-t border-white/10 p-4">
            {/* Suggested Questions */}
            <div className="mb-3 space-y-1">
                <div className="text-[10px] text-purple-400 bg-purple-500/10 rounded px-2 py-1 inline-block">
                    What is Jordan's latest music project?
                </div>
                <div className="text-[10px] text-purple-400 bg-purple-500/10 rounded px-2 py-1 inline-block ml-2">
                    How can I support his foundation?
                </div>
                <div className="text-[10px] text-purple-400 bg-purple-500/10 rounded px-2 py-1 inline-block">
                    Where can I find his music videos?
                </div>
            </div>

            {/* Input */}
            <div className="flex items-center gap-2 bg-white/5 rounded-full px-4 py-2">
                <input
                    type="text"
                    placeholder="Ask me anything"
                    className="flex-1 bg-transparent text-white text-sm outline-none placeholder-gray-500"
                />
                <button className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white hover:bg-blue-600 transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                </button>
            </div>
        </div>
    )

    return (
        <section
            ref={sectionRef}
            className="min-h-screen flex items-center justify-center py-20 relative overflow-hidden bg-primary"
        >
            {/* Background Glow */}
            <div className="absolute inset-0 glow-bg opacity-30"></div>

            <div ref={contentRef} className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 relative z-10 w-full">
                {/* Header - from original AIAssistant */}
                <div className="text-center mb-12">
                    <span className="inline-block px-4 py-1.5 text-sm font-medium text-gray-400 bg-gray-900 rounded-full border border-gray-800 mb-6">
                        AI assistant
                    </span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-white">
                        Engage every visitor.
                        <br />
                        With AI, you can
                    </h2>
                    <p className="text-gray-400 text-lg max-w-xl mx-auto mb-8">
                        Your AI assistant is trained on your content to guide your visitors,
                        <br />
                        answer questions, and keep them engaged.
                    </p>
                    <button className="bg-white text-black font-bold px-8 py-3 rounded-full text-sm hover:bg-gray-200 transition-colors">
                        Get started for free
                    </button>
                </div>

                {/* Toggle Buttons */}
                <div className="flex justify-center gap-2 mb-12">
                    <button
                        onClick={() => setView('app')}
                        className={`px-6 py-2 text-sm font-medium rounded-full transition-all duration-300 ${view === 'app'
                            ? 'bg-gray-800 text-white shadow-lg scale-105 border border-gray-700'
                            : 'bg-transparent text-gray-500 hover:text-gray-300 hover:bg-gray-900/50'
                            }`}
                    >
                        App
                    </button>
                    <button
                        onClick={() => setView('website')}
                        className={`px-6 py-2 text-sm font-medium rounded-full transition-all duration-300 ${view === 'website'
                            ? 'bg-gray-800 text-white shadow-lg scale-105 border border-gray-700'
                            : 'bg-transparent text-gray-500 hover:text-gray-300 hover:bg-gray-900/50'
                            }`}
                    >
                        Website
                    </button>
                </div>

                {/* Mockups Container */}
                <div className="relative min-h-[600px] flex items-center justify-center">

                    {/* Phone Mockup */}
                    <div
                        className={`transition-all duration-500 absolute ${view === 'app'
                            ? 'opacity-100 translate-y-0 scale-100 z-10'
                            : 'opacity-0 translate-y-10 scale-95 z-0 pointer-events-none'
                            }`}
                    >
                        <div className="relative w-[300px] h-[600px] bg-gray-900 rounded-[3rem] p-2 shadow-2xl border-4 border-gray-800">
                            {/* Dynamic Island / Notch */}
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-black rounded-b-2xl z-20"></div>

                            <div className="w-full h-full bg-gray-900 rounded-[2.5rem] overflow-hidden flex flex-col relative">
                                {/* Status Bar */}
                                <div className="h-12 w-full flex justify-between items-center px-6 pt-2 text-white text-[10px] font-medium z-10">
                                    <span>9:41</span>
                                    <div className="flex gap-1.5">
                                        <div className="w-4 h-2.5 bg-white rounded-[2px]"></div>
                                    </div>
                                </div>

                                <ProfileContent />

                                {/* Chat Overlay for Phone */}
                                <div className="mt-auto relative z-10 bg-gray-900/80 backdrop-blur-md">
                                    <ChatSection />
                                </div>

                                {/* Background Gradient/Mesh */}
                                <div className="absolute inset-0 bg-gradient-to-b from-gray-800/20 to-gray-900 z-0 pointer-events-none"></div>
                            </div>
                        </div>
                    </div>

                    {/* Laptop Mockup */}
                    <div
                        className={`transition-all duration-500 absolute w-full max-w-4xl flex justify-center ${view === 'website'
                            ? 'opacity-100 translate-y-0 scale-100 z-10'
                            : 'opacity-0 translate-y-10 scale-95 z-0 pointer-events-none'
                            }`}
                    >
                        <div className="w-full">
                            {/* Laptop Screen */}
                            <div className="bg-gray-800 rounded-t-xl p-4 pt-6 shadow-2xl">
                                {/* Browser Bar */}
                                <div className="flex items-center gap-2 mb-4">
                                    <div className="flex gap-1.5">
                                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                    </div>
                                    <div className="flex-1 bg-gray-700/50 rounded-md h-6 mx-4 flex items-center justify-center text-[10px] text-gray-400">
                                        sigma.link/jordan
                                    </div>
                                </div>

                                {/* Screen Content */}
                                <div className="bg-gray-900 rounded-lg overflow-hidden aspect-[16/10] relative">
                                    <div className="h-full flex flex-col relative z-10">
                                        <ProfileContent />
                                        <div className="mt-auto w-full max-w-2xl mx-auto">
                                            <ChatSection />
                                        </div>
                                    </div>

                                    {/* Background Gradient/Mesh */}
                                    <div className="absolute inset-0 bg-gradient-to-b from-gray-800/20 to-gray-900 z-0 pointer-events-none"></div>
                                </div>
                            </div>

                            {/* Laptop Base */}
                            <div className="bg-gray-700 h-4 rounded-b-lg mx-auto w-[102%] -ml-[1%] shadow-lg"></div>
                            <div className="bg-gray-600 h-2 rounded-b-xl mx-auto w-[40%]"></div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default AIAssistant
