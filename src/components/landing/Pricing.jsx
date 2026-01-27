import { useState } from 'react'

const Pricing = () => {
    const [isYearly, setIsYearly] = useState(true)

    return (
        <section className="py-16 md:py-24 relative overflow-hidden bg-primary">
            {/* Background Glow */}
            <div className="absolute inset-0 glow-bg opacity-30"></div>

            <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 relative z-10">
                {/* Header */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 text-white">
                        All features,
                        <br />
                        One simple plan
                    </h2>

                    {/* Toggle */}
                    <div className="inline-flex items-center gap-2 bg-gray-900 border border-gray-800 rounded-full p-1">
                        <button
                            onClick={() => setIsYearly(false)}
                            className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${!isYearly ? 'bg-gray-800 shadow-sm text-white' : 'text-gray-500 hover:text-gray-300'
                                }`}
                        >
                            Monthly
                        </button>
                        <button
                            onClick={() => setIsYearly(true)}
                            className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${isYearly ? 'bg-gray-800 shadow-sm text-white' : 'text-gray-500 hover:text-gray-300'
                                }`}
                        >
                            Yearly (Save 50%)
                        </button>
                    </div>
                </div>

                {/* Pricing Card */}
                <div className="flex justify-center">
                    <div className="card-gradient-border bg-gray-900 border border-gray-800 rounded-3xl p-8 max-w-md w-full shadow-xl relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-accent"></div>
                        <div className="flex items-center gap-2 mb-4">
                            <h3 className="text-xl font-bold text-white">Pro plan</h3>
                            <span className="bg-green-900/30 text-accent text-xs font-bold px-2 py-0.5 rounded-full border border-green-900/50">
                                Save 50%
                            </span>
                        </div>

                        <div className="flex items-baseline gap-1 mb-6">
                            <span className="text-5xl font-bold text-white">${isYearly ? '7.49' : '14.99'}</span>
                            <span className="text-gray-500">/mo</span>
                        </div>

                        {/* Features */}
                        <div className="space-y-4 mb-8">
                            <div className="flex items-start gap-3">
                                <span className="text-lg">🌐</span>
                                <span className="text-gray-300">Unlimited sites & Unlimited visitors</span>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-lg">🤖</span>
                                <span className="text-gray-300">AI Chat doubles engagement by visitors</span>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-lg">🔗</span>
                                <span className="text-gray-300">Use your own custom domain</span>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-lg">✨</span>
                                <span className="text-gray-300">No branding, fully white-label</span>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-lg">📝</span>
                                <span className="text-gray-300">Publish posts and build email list</span>
                            </div>
                        </div>

                        {/* CTA */}
                        <button className="w-full bg-accent hover:bg-accent-hover text-black font-bold py-4 rounded-full text-sm flex items-center justify-center gap-2 transition-colors">
                            Try for free
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Pricing
