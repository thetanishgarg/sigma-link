import { Link } from 'react-router-dom'

const Navbar = () => {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-gray-800">
            <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <div className="flex items-center gap-8">
                        <Link to="/" className="flex items-center">
                            <div className="bg-white text-black text-xs font-bold px-2 py-1.5 rounded-md leading-none">
                                <div>BIO</div>
                                <div>LINK</div>
                            </div>
                        </Link>

                        {/* Nav Links */}
                        <div className="hidden md:flex items-center gap-6">
                            <Link to="/features" className="text-sm text-gray-400 hover:text-white transition-colors">
                                Features
                            </Link>
                            <a href="#faq" className="text-sm text-gray-400 hover:text-white transition-colors">
                                FAQ
                            </a>
                        </div>
                    </div>

                    {/* Auth Buttons */}
                    <div className="flex items-center gap-4">
                        <Link to="/login" className="text-sm text-gray-400 hover:text-white transition-colors">
                            Log in
                        </Link>
                        <Link
                            to="/signup"
                            className="bg-white text-black text-sm font-bold px-5 py-2 rounded-full hover:bg-gray-200 transition-colors"
                        >
                            Sign up
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
