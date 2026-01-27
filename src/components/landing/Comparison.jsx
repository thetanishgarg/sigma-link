const comparisonItems = [
    {
        icon: '📱',
        name: 'Mobile-first Link-in-bio page',
        description: 'Replaces Sigma.Link, Beacons',
        price: '$15'
    },
    {
        icon: '🤖',
        name: 'Smart AI Assistant',
        description: 'Replaces ManyChat, ChatGPT widgets',
        price: '$20'
    },
    {
        icon: '🔗',
        name: 'Custom domain support',
        description: 'Replaces Carrd, Webflow',
        price: '$14'
    },
    {
        icon: '📊',
        name: 'Built-in analytics & SEO',
        description: 'Replaces Google Analytics, Bitly',
        price: '$10'
    },
    {
        icon: '✉️',
        name: 'Email list & newsletter builder',
        description: 'Replaces Mailchimp, ActiveCampaign',
        price: '$15'
    },
    {
        icon: '📝',
        name: 'Publish blog posts/updates',
        description: 'Replaces Substack, Blogger',
        others: true // Assuming competitors also offer this
    }
]

const Comparison = () => {
    return (
        <section className="py-24 bg-primary border-t border-gray-900">
            <div className="max-w-4xl mx-auto px-4 md:px-8 lg:px-16">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-black mb-6 text-white">
                        Compare with others
                    </h2>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-gray-800">
                                <th className="py-4 px-6 text-left text-gray-500 font-medium w-1/3">Features</th>
                                <th className="py-4 px-6 text-center w-1/3">
                                    <span className="text-xl font-bold text-white">Biolink</span>
                                </th>
                                <th className="py-4 px-6 text-center text-gray-500 font-medium w-1/3">Others</th>
                            </tr>
                        </thead>
                        <tbody>
                            {comparisonItems.map((feature, index) => (
                                <tr key={index} className="border-b border-gray-800 last:border-0 hover:bg-gray-900/30 transition-colors">
                                    <td className="py-6 px-6 text-gray-300 font-medium">
                                        {feature.name}
                                    </td>
                                    <td className="py-6 px-6 text-center">
                                        <div className="flex justify-center">
                                            <div className="w-8 h-8 rounded-full bg-accent text-black flex items-center justify-center">
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                                </svg>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-6 px-6 text-center">
                                        <div className="flex justify-center">
                                            {feature.others ? (
                                                <div className="w-8 h-8 rounded-full bg-gray-800 text-gray-400 flex items-center justify-center">
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                                    </svg>
                                                </div>
                                            ) : (
                                                <div className="w-8 h-8 rounded-full bg-red-900/20 text-red-500 flex items-center justify-center">
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                                                    </svg>
                                                </div>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="mt-12 text-center">
                    <button className="bg-accent hover:bg-accent-hover text-black font-bold px-10 py-4 rounded-full text-base transition-colors shadow-[0_0_20px_rgba(34,197,94,0.3)] hover:shadow-[0_0_30px_rgba(34,197,94,0.5)]">
                        Get Started Framework
                    </button>
                </div>
            </div>
        </section>
    )
}

export default Comparison
