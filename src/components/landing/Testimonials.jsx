import React from 'react'

const testimonials = [
    {
        id: 1,
        name: 'Amiel Cetraro',
        location: 'Peru',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop',
        title: 'Freedom like no other',
        text: "It's true that this platform isn't the only of its kind, but it without a doubt is the one that lets you do the most whilst asking the least from you.",
        initials: 'AC',
        color: 'bg-pink-200 text-pink-700'
    },
    {
        id: 2,
        name: 'Tiago Baciotti Moreira',
        location: 'Brazil',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop',
        title: 'Awesome service, fair price, very fast',
        text: "I'm Brazilian and I haven't found an equivalent, stable service with the same resources in my country. It's very simple to use and allows me to have multiple accounts. I'm using it for example for my personal account and my wife's. I can add social networks, links and customize the page the way I want.",
        initials: 'TM',
        color: 'bg-green-200 text-green-700'
    },
    {
        id: 3,
        name: 'Tim',
        location: 'United States',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop',
        title: 'I use Bio Link for two of my website.',
        text: "I use Bio Link for two of my website. The interface is easy to use and I can update links as needed from my phone.",
        initials: 'TI',
        color: 'bg-blue-200 text-blue-700'
    },
    {
        id: 4,
        name: 'Metta Zetty',
        location: 'United States',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop',
        title: 'Great Bio Page Tool',
        text: "Highly customizable and easy-to-use with many great features. What sold me is the \"story\" feature which allows you to add descriptive text to select links.",
        initials: 'MZ',
        color: 'bg-purple-200 text-purple-700'
    },
    {
        id: 5,
        name: 'Brandon VZ',
        location: 'Panama',
        avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=80&h=80&fit=crop',
        title: "You won't regret it.",
        text: "This is the best Bio Link currently available in the market. The team behind truly understand what they're doing; they consistently listen to the community and build around our needs.",
        initials: 'BV',
        color: 'bg-yellow-200 text-yellow-700'
    }
]

const Testimonials = () => {
    return (
        <section className="py-24 bg-primary overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
                <div className="text-center mb-16">
                    <div className="inline-block px-4 py-1.5 rounded-full border border-gray-800 bg-gray-900/50 backdrop-blur-sm text-sm font-medium text-gray-300 mb-6">
                        Testimonials
                    </div>
                    <h2 className="text-4xl md:text-6xl font-black mb-6 text-white tracking-tight">
                        See what people
                        <br />
                        are saying
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
                    {/* Column 1 */}
                    <div className="space-y-6">
                        <TestimonialCard testimonial={testimonials[0]} />
                        <TestimonialCard testimonial={testimonials[3]} />
                    </div>

                    {/* Column 2 */}
                    <div className="space-y-6">
                        <TestimonialCard testimonial={testimonials[1]} />
                    </div>

                    {/* Column 3 */}
                    <div className="space-y-6">
                        <TestimonialCard testimonial={testimonials[2]} />
                        <TestimonialCard testimonial={testimonials[4]} />
                    </div>
                </div>

                {/* Bottom Banner */}
                <div className="flex flex-col items-center justify-center gap-4">
                    <div className="bg-gray-900/80 border border-gray-800 rounded-full px-2 py-2 pr-6 flex items-center gap-4 backdrop-blur-md">
                        <div className="flex -space-x-3">
                            {testimonials.map((t) => (
                                <div key={t.id} className="w-10 h-10 rounded-full border-2 border-black overflow-hidden bg-gray-800">
                                    <img src={t.avatar} alt={t.name} className="w-full h-full object-cover" />
                                </div>
                            ))}
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="text-sm font-medium text-white">+1.5 million users enjoy Bio Link</span>
                            <a href="#" className="bg-white text-black text-xs font-bold px-3 py-1.5 rounded-full hover:bg-gray-200 transition-colors flex items-center gap-1">
                                View more
                                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </a>
                        </div>
                    </div>
                    <p className="text-gray-500 text-sm">
                        Super easy setup and great design
                    </p>
                </div>
            </div>
        </section>
    )
}

const TestimonialCard = ({ testimonial }) => (
    <div className="bg-gray-900 border border-gray-800 p-8 rounded-3xl hover:border-accent/30 transition-all duration-300 shadow-lg group">
        <div className="flex items-center gap-4 mb-6">
            <div className={`w-12 h-12 rounded-full overflow-hidden shrink-0 ${testimonial.color} flex items-center justify-center text-sm font-bold`}>
                {testimonial.avatar ? (
                    <img src={testimonial.avatar} alt={testimonial.name} className="w-full h-full object-cover" />
                ) : (
                    testimonial.initials
                )}
            </div>
            <div>
                <h4 className="font-bold text-base text-white">{testimonial.name}</h4>
                <p className="text-xs text-gray-500">{testimonial.location}</p>
            </div>
        </div>
        <h3 className="font-bold text-lg mb-3 text-gray-100 group-hover:text-accent transition-colors">{testimonial.title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
            "{testimonial.text}"
        </p>
    </div>
)

export default Testimonials
