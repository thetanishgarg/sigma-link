import { Link } from 'react-router-dom'

const Footer = () => {
    return (
        <footer className="py-16 md:py-24 bg-primary border-t border-gray-900">
            <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
                {/* CTA Section */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 text-white">
                        Claim your bio link
                        <br />
                        before it's taken
                    </h2>

                    {/* Input with CTA */}
                    <div className="flex items-center gap-0 max-w-md mx-auto">
                        <div className="flex-1 flex items-center bg-gray-900 border border-gray-800 rounded-l-full px-4 py-3">
                            <span className="text-gray-500 text-sm font-medium">sigma.link/</span>
                            <input
                                type="text"
                                placeholder="name"
                                className="bg-transparent outline-none text-sm flex-1 text-white placeholder-gray-600"
                            />
                        </div>
                        <Link
                            to="/signup"
                            className="bg-accent hover:bg-accent-hover text-black font-bold px-6 py-3 rounded-r-full text-sm whitespace-nowrap transition-colors"
                        >
                            Claim my link
                        </Link>
                    </div>
                </div>

                {/* App Store Badges */}
                <div className="flex justify-center gap-4 mb-20">
                    <a href="#" className="flex items-center gap-2 bg-white text-black px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors">
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M17.5 12.5c0-1.58-.79-2.97-2-3.87l.95-1.64c.15-.26.06-.59-.2-.74-.26-.15-.59-.06-.74.2l-.96 1.65c-.82-.5-1.79-.8-2.8-.8s-1.98.3-2.8.8l-.96-1.65c-.15-.26-.48-.35-.74-.2-.26.15-.35.48-.2.74l.95 1.64c-1.21.9-2 2.29-2 3.87 0 2.76 2.24 5 5 5s5-2.24 5-5z" />
                        </svg>
                        <div className="text-left">
                            <div className="text-[8px] leading-none">GET IT ON</div>
                            <div className="text-sm font-medium leading-none">Google Play</div>
                        </div>
                    </a>
                    <a href="#" className="flex items-center gap-2 bg-white text-black px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors">
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83" />
                        </svg>
                        <div className="text-left">
                            <div className="text-[8px] leading-none">Download on the</div>
                            <div className="text-sm font-medium leading-none">App Store</div>
                        </div>
                    </a>
                </div>

                {/* Links Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-16">
                    <div className="col-span-2 lg:col-span-2">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center font-bold text-black border border-gray-200">
                                S
                            </div>
                            <span className="text-xl font-bold tracking-tight text-white"> Sigma.Link</span>
                        </div>
                        <p className="text-gray-400 text-sm mb-6 max-w-xs">
                            The only link-in-bio you'll ever need. Connect your audience to all of your content with just one link.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-bold mb-6 text-white">Platform</h3>
                        <ul className="space-y-4">
                            <li><a href="#features" className="text-gray-400 hover:text-accent transition-colors text-sm">Features</a></li>
                            <li><a href="#pricing" className="text-gray-400 hover:text-accent transition-colors text-sm">Pricing</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-accent transition-colors text-sm">Examples</a></li>
                            <li><Link to="/login" className="text-gray-400 hover:text-accent transition-colors text-sm">Login</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold mb-6 text-white">Company</h3>
                        <ul className="space-y-4">
                            <li><a href="#" className="text-gray-400 hover:text-accent transition-colors text-sm">About</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-accent transition-colors text-sm">Blog</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-accent transition-colors text-sm">Careers</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-accent transition-colors text-sm">Contact</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold mb-6 text-white">Legal</h3>
                        <ul className="space-y-4">
                            <li><a href="#" className="text-gray-400 hover:text-accent transition-colors text-sm">Privacy</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-accent transition-colors text-sm">Terms</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-accent transition-colors text-sm">Security</a></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-sm">
                        © {new Date().getFullYear()}  Sigma.Link. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
