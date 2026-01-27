import { useState } from 'react'

const faqItems = [
    {
        question: "What is Bio Link, really? How is it different from a regular 'link in bio' tool?",
        answer: "Bio Link is more than just a link-in-bio tool. It's a complete creator platform that combines your links, AI assistant, custom domains, email lists, and blog posts all in one place."
    },
    {
        question: "How does the AI assistant work?",
        answer: "The AI assistant is trained on your content and can answer questions from your visitors, guide them to the right links, and keep them engaged on your page."
    },
    {
        question: "Is Bio Link mobile-friendly?",
        answer: "Yes! Bio Link is designed mobile-first, ensuring your page looks great on any device."
    },
    {
        question: "Can I customize the look of my page?",
        answer: "Absolutely. Choose from 15+ themes or create your own custom design with colors, fonts, and layouts that match your brand."
    },
    {
        question: "Can I use a custom domain?",
        answer: "Yes, you can connect your own custom domain to your Bio Link page for a fully branded experience."
    },
    {
        question: "How do creators typically use Bio Link?",
        answer: "Creators use Bio Link to consolidate all their links, grow their email list, publish updates, and engage visitors with AI-powered chat."
    },
    {
        question: "What analytics do I get?",
        answer: "You get real-time analytics including page views, link clicks, geographic data, and engagement metrics."
    },
    {
        question: "What kind of knowledge base do I need to create?",
        answer: "Your AI assistant automatically learns from your page content, links, and any additional context you provide. No technical setup required."
    }
]

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(null)

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index)
    }
    return (
        <section id="faq" className="py-24 bg-primary overflow-hidden">
            <div className="max-w-3xl mx-auto px-4 md:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-black mb-6 text-white">
                        Frequently Asked Questions
                    </h2>
                </div>

                <div className="space-y-4">
                    {faqItems.map((faq, index) => (
                        <div
                            key={index}
                            className="border border-gray-800 rounded-2xl overflow-hidden bg-gray-900/50 hover:border-gray-700 transition-colors"
                        >
                            <button
                                className="w-full flex items-center justify-between p-6 text-left"
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                            >
                                <span className="font-bold text-lg text-white pr-8">{faq.question}</span>
                                <span className={`transform transition-transform duration-300 text-gray-400 ${openIndex === index ? 'rotate-180' : ''}`}>
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </span>
                            </button>

                            <div
                                className={`transition-all duration-300 ease-in-out overflow-hidden ${openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                                    }`}
                            >
                                <div className="p-6 pt-0 text-gray-400 leading-relaxed border-t border-gray-800/50 mt-2">
                                    {faq.answer}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default FAQ
