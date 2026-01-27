const creators = [
    {
        id: 1,
        name: 'Jo Franco',
        handle: '@jofranco',
        followers: '2.2M followers',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
        bg: 'from-yellow-400 to-orange-400',
        hasVerified: true
    },
    {
        id: 2,
        name: 'Erick Donoghue',
        handle: '@erickd',
        followers: '1.1K followers',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
        bg: 'from-amber-600 to-amber-800',
        logo: 'AC'
    },
    {
        id: 3,
        name: 'Air Figures',
        handle: '@airfigures',
        followers: '14.2K followers',
        avatar: null,
        bg: 'from-pink-400 to-pink-500',
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=200&h=200&fit=crop',
        hasVerified: true
    },
    {
        id: 4,
        name: '18+90 Bowling',
        handle: '@1890bowling',
        followers: '11K followers',
        avatar: null,
        bg: 'from-gray-800 to-black',
        icon: '★',
        hasVerified: true
    },
    {
        id: 5,
        name: 'Leonardo D\'ingeo',
        handle: '@leonardo',
        followers: '6.5K followers',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop',
        bg: 'from-orange-500 to-red-500'
    },
    {
        id: 6,
        name: 'Lore Aquino Música',
        handle: '@loreaquino',
        followers: '2.3K followers',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
        bg: 'from-gray-700 to-gray-900'
    },
    {
        id: 7,
        name: 'Padre Paulo Rica...',
        handle: '@padrepaulo',
        followers: '2.6M followers',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
        bg: 'from-amber-100 to-amber-200',
        hasVerified: true
    }
]

const CreatorCard = ({ creator }) => {
    return (
        <div className="flex-shrink-0 w-36 md:w-40">
            <div className={`w-full aspect-[4/5] rounded-2xl bg-gradient-to-br ${creator.bg} overflow-hidden relative shadow-md`}>
                {creator.avatar ? (
                    <img
                        src={creator.avatar}
                        alt={creator.name}
                        className="w-full h-full object-cover"
                    />
                ) : creator.image ? (
                    <img
                        src={creator.image}
                        alt={creator.name}
                        className="w-full h-full object-cover"
                    />
                ) : creator.icon ? (
                    <div className="w-full h-full flex items-center justify-center text-white text-6xl">
                        {creator.icon}
                    </div>
                ) : creator.logo ? (
                    <div className="w-full h-full flex items-center justify-center">
                        <div className="text-white text-4xl font-bold">{creator.logo}</div>
                    </div>
                ) : null}
            </div>
            <div className="mt-3">
                <div className="flex items-center gap-1">
                    <span className="text-sm font-medium text-white truncate">{creator.name}</span>
                    {creator.hasVerified && (
                        <svg className="w-4 h-4 text-accent flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    )}
                </div>
                <div className="text-xs text-gray-400">{creator.followers}</div>
            </div>
        </div>
    )
}

const CreatorsCarousel = () => {
    // Duplicate creators for seamless loop
    const duplicatedCreators = [...creators, ...creators]

    return (
        <section className="py-16 md:py-20 overflow-hidden bg-primary">
            <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 mb-10">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center text-white">
                    Loved by top creators
                </h2>
            </div>

            {/* Scrolling Container */}
            <div className="relative">
                <div className="flex gap-4 md:gap-6 animate-scroll">
                    {duplicatedCreators.map((creator, index) => (
                        <CreatorCard key={`${creator.id}-${index}`} creator={creator} />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default CreatorsCarousel
