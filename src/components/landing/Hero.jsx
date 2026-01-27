import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

const Hero = () => {
    const navigate = useNavigate()
    const cardRef = useRef(null)
    const containerRef = useRef(null)

    const handleMouseMove = (e) => {
        if (!cardRef.current || !containerRef.current) return

        const rect = containerRef.current.getBoundingClientRect()
        const x = (e.clientX - rect.left - rect.width / 2) / 25
        const y = (e.clientY - rect.top - rect.height / 2) / 25

        cardRef.current.style.transform = `
      perspective(1000px)
      rotateY(${x}deg)
      rotateX(${-y}deg)
      translateX(${x * 0.5}px)
      translateY(${y * 0.5}px)
    `
    }

    const handleMouseLeave = () => {
        if (!cardRef.current) return
        cardRef.current.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) translateX(0) translateY(0)'
    }

    const handleSignup = () => {
        navigate('/signup')
    }

    return (
        <section className="pt-24 pb-16 md:pt-32 md:pb-24 px-4 md:px-8 lg:px-16 overflow-hidden bg-primary">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
                    {/* Left Content */}
                    <div className="flex-1 max-w-xl">
                        <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold leading-tight mb-6 text-white tracking-tight">
                            Your link-in-bio,
                            <br />
                            <span className="text-gray-400">now with a brain</span>
                        </h1>

                        <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                            Join 3M+ creators and brands using  Sigma.Link.
                            <br />
                            Add your links, share posts, send emails, and let AI
                            <br />
                            greet and guide your visitors.
                        </p>

                        {/* Input with CTA */}
                        <div className="flex items-center gap-0 max-w-md">
                            <div className="flex-1 flex items-center bg-gray-900 border border-gray-800 rounded-l-full px-4 py-4">
                                <span className="text-gray-500 text-sm font-medium">sigma.link/</span>
                                <input
                                    type="text"
                                    placeholder="name"
                                    className="bg-transparent outline-none text-sm flex-1 text-white placeholder-gray-600 ml-1"
                                />
                            </div>
                            <button
                                onClick={handleSignup}
                                className="bg-accent hover:bg-accent-hover text-black font-bold px-8 py-4 rounded-r-full text-sm whitespace-nowrap transition-all"
                            >
                                Start 7-Days Free
                            </button>
                        </div>
                    </div>

                    {/* Right Content - Floating Card */}
                    <div
                        ref={containerRef}
                        className="flex-1 flex justify-center items-center"
                        onMouseMove={handleMouseMove}
                        onMouseLeave={handleMouseLeave}
                    >
                        <div
                            ref={cardRef}
                            className="parallax-card relative"
                            style={{ transformStyle: 'preserve-3d' }}
                        >
                            {/* Main Card */}
                            <div className="relative w-72 md:w-80 bg-primary-light border border-gray-800 rounded-3xl p-4 shadow-2xl">
                                {/* Profile Section */}
                                <div className="bg-gray-900 rounded-2xl p-4 mb-3 border border-gray-800">
                                    <div className="flex items-center gap-3 mb-3">
                                        <div className="w-12 h-12 rounded-full bg-gray-700 overflow-hidden ring-2 ring-accent">
                                            <img
                                                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"
                                                alt="Creator"
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <div>
                                            <div className="text-white text-sm font-bold flex items-center gap-1">
                                                Jordan
                                                <div className="w-3 h-3 bg-blue-500 rounded-full flex items-center justify-center text-[8px] text-white">✓</div>
                                            </div>
                                            <div className="text-gray-400 text-xs">@jordan</div>
                                        </div>
                                    </div>
                                    <div className="text-gray-300 text-xs">
                                        Curated bits from life and work.
                                    </div>
                                </div>

                                {/* Links */}
                                <div className="space-y-2">
                                    <div className="bg-gray-900 hover:bg-gray-800 border border-gray-800 rounded-xl px-4 py-3 text-center text-sm font-medium text-white transition-colors cursor-pointer">
                                        Free AI newsletter
                                    </div>
                                    <div className="bg-gray-900 hover:bg-gray-800 border border-gray-800 rounded-xl px-4 py-3 text-center text-sm font-medium text-white transition-colors cursor-pointer">
                                        Get my templates
                                    </div>
                                    <div className="bg-gray-900 hover:bg-gray-800 border border-gray-800 rounded-xl px-4 py-3 text-center text-sm font-medium text-white transition-colors cursor-pointer">
                                        Discord community
                                    </div>
                                    <div className="bg-accent hover:bg-accent-hover rounded-xl px-4 py-3 text-center text-sm font-bold text-black transition-colors cursor-pointer">
                                        Support my work
                                    </div>
                                </div>

                                {/* Bottom Input */}
                                <div className="mt-4 bg-gray-900 border border-gray-800 rounded-xl px-4 py-3">
                                    <div className="text-gray-500 text-xs">Ask me anything...</div>
                                </div>
                            </div>

                            {/* Floating Elements */}
                            <div className="absolute -top-4 -right-4 w-12 h-12 bg-gray-800 border border-gray-700 rounded-2xl flex items-center justify-center text-xl shadow-xl" style={{ transform: 'translateZ(30px)' }}>
                                🚀
                            </div>
                            <div className="absolute top-20 -right-8 w-10 h-10 bg-accent rounded-full flex items-center justify-center text-sm shadow-lg shadow-accent/20" style={{ transform: 'translateZ(20px)' }}>
                                ✨
                            </div>

                            {/* Background Card */}
                            <div className="absolute -bottom-6 -left-6 w-48 h-32 bg-gray-900 border border-gray-800 rounded-2xl shadow-xl p-3 -z-10" style={{ transform: 'translateZ(-20px)' }}>
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-full overflow-hidden bg-gray-800">
                                        <img
                                            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&h=50&fit=crop"
                                            alt=""
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div className="text-xs text-gray-300 font-medium">Photos & Videos</div>
                                </div>
                                <div className="mt-3 grid grid-cols-3 gap-2">
                                    <div className="aspect-square bg-gray-800 rounded-md overflow-hidden">
                                        <img
                                            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=60&h=60&fit=crop"
                                            alt=""
                                            className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity"
                                        />
                                    </div>
                                    <div className="aspect-square bg-gray-800 rounded-md overflow-hidden">
                                        <img
                                            src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=60&h=60&fit=crop"
                                            alt=""
                                            className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity"
                                        />
                                    </div>
                                    <div className="aspect-square bg-gray-800 rounded-md overflow-hidden">
                                        <img
                                            src="https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=60&h=60&fit=crop"
                                            alt=""
                                            className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero
