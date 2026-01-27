const FeaturesGrid = () => {
    return (
        <section id="features" className="py-24 bg-primary overflow-hidden">
            <div className="max-w-[1400px] mx-auto px-4 md:px-8">
                {/* Header */}
                <div className="text-center mb-16">
                    <span className="inline-block px-4 py-1.5 text-xs font-bold text-gray-400 border border-gray-800 rounded-full mb-8 uppercase tracking-widest bg-gray-900">
                        Features
                    </span>
                    <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white leading-tight">
                        Next level features,
                        <br />
                        unmatched value
                    </h2>
                </div>

                {/* The Grid Container - 3x2x3 style inspired by image */}
                <div className="space-y-6">

                    {/* Row 1: 3 Columns */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                        {/* 1. Custom Domain */}
                        <div className="bg-primary-light border border-gray-800 rounded-[2.5rem] p-8 overflow-hidden group hover:border-accent/30 transition-colors">
                            <h3 className="text-xl font-bold mb-8 leading-tight text-white">
                                Use the domain name of<br />your choice
                            </h3>
                            <div className="relative mt-4 scale-90 origin-top">
                                <div className="bg-gray-900 rounded-3xl shadow-xl p-6 border border-gray-800">
                                    <div className="h-4 w-full bg-gray-800 rounded-full flex items-center px-4 mb-6">
                                        <span className="text-[10px] font-bold text-accent">yourdomain.com</span>
                                    </div>
                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="w-14 h-14 rounded-full overflow-hidden bg-gray-700 border-2 border-gray-600 shadow-md">
                                            <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop" alt="" className="w-full h-full object-cover" />
                                        </div>
                                        <div>
                                            <p className="font-bold text-sm text-white">Ema</p>
                                            <p className="text-xs text-gray-400">Video creator!</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-2 mb-6">
                                        <div className="w-6 h-6 rounded-full bg-gray-800 border border-gray-700"></div>
                                        <div className="w-6 h-6 rounded-full bg-gray-800 border border-gray-700"></div>
                                        <div className="w-6 h-6 rounded-full bg-gray-800 border border-gray-700"></div>
                                        <div className="w-6 h-6 rounded-full bg-gray-800 border border-gray-700"></div>
                                    </div>
                                    <div className="bg-gray-800 rounded-xl py-3 px-4 text-[10px] font-bold text-center text-gray-300">
                                        Follow me on Instagram
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* 2. Theme Designer */}
                        <div className="bg-primary-light border border-gray-800 rounded-[2.5rem] p-8 overflow-hidden group hover:border-accent/30 transition-colors">
                            <h3 className="text-xl font-bold mb-8 leading-tight text-center text-white">
                                Everything you need for a<br />complete site
                            </h3>
                            <div className="flex justify-center mt-4">
                                <div className="bg-gray-900 rounded-3xl shadow-xl py-10 px-8 w-full max-w-[200px] flex flex-col items-center relative border border-gray-800">
                                    <p className="text-xl font-black uppercase tracking-tighter mb-1 text-white">Custom</p>
                                    <p className="text-xl font-black uppercase tracking-tighter mb-4 text-accent">theme</p>
                                    <p className="text-xl font-black uppercase tracking-tighter mb-8 text-white">designer</p>
                                    <div className="flex gap-4 text-xl">
                                        <span className="opacity-40 grayscale">📷</span>
                                        <span className="opacity-40 font-serif text-white">A</span>
                                        <span className="text-accent">✒️</span>
                                        <span className="opacity-40 grayscale">🖼️</span>
                                    </div>
                                    {/* Floating dots like in image */}
                                    <div className="flex gap-1.5 mt-10">
                                        {[1, 2, 3, 4, 5].map(i => (
                                            <div key={i} className={`w-1.5 h-1.5 rounded-full ${i === 3 ? 'bg-gray-400' : 'bg-gray-800'}`}></div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* 3. Real-time Stats */}
                        <div className="bg-primary-light border border-gray-800 rounded-[2.5rem] p-8 overflow-hidden group hover:border-accent/30 transition-colors">
                            <h3 className="text-xl font-bold mb-8 leading-tight text-white">
                                Real time stats, track your<br />site's performance
                            </h3>
                            <div className="grid grid-cols-2 gap-4 mt-4">
                                {/* Floating widgets style */}
                                <div className="bg-gray-900 rounded-2xl p-4 shadow-lg border border-gray-800 col-span-2">
                                    <div className="flex items-center gap-4 mb-2">
                                        <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-xl">🌎</div>
                                        <div>
                                            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">New York, USA</p>
                                            <p className="text-2xl font-black text-white">3.4k</p>
                                            <p className="text-[10px] text-gray-500 font-bold">Views</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="bg-gray-900 rounded-2xl p-4 shadow-lg border border-gray-800 flex flex-col items-center justify-center">
                                    <span className="text-2xl mb-1">🎧</span>
                                    <p className="text-xl font-black text-white">753</p>
                                    <p className="text-[10px] text-gray-500 font-bold">Plays</p>
                                </div>
                                <div className="bg-gray-900 rounded-2xl p-4 shadow-lg border border-gray-800">
                                    <div className="flex justify-between items-end">
                                        <div className="flex flex-col">
                                            <span className="text-xl mb-1">🏰</span>
                                            <p className="text-xl font-black line-clamp-1 text-white">112</p>
                                            <p className="text-[10px] text-gray-500 font-bold">Clicks</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="bg-gray-900 rounded-2xl p-4 shadow-lg border border-gray-800 col-span-2 flex items-center justify-between">
                                    <div>
                                        <p className="text-2xl font-black text-white">254</p>
                                        <p className="text-[10px] text-gray-500 font-bold">New Subscribers</p>
                                    </div>
                                    <div className="flex items-end gap-1 h-8">
                                        {[0.4, 0.7, 0.5, 0.9, 0.6].map((h, i) => (
                                            <div key={i} className="w-1.5 bg-accent rounded-full" style={{ height: `${h * 100}%` }}></div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* Row 2: 2 Columns (Mixed widths) */}
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-6">

                        {/* 4. Embed Content - Wide (2/5) */}
                        <div className="bg-primary-light border border-gray-800 rounded-[3.5rem] p-10 overflow-hidden group md:col-span-2 hover:border-accent/30 transition-colors">
                            <h3 className="text-2xl font-bold mb-10 leading-tight text-white">
                                Embed your favorite apps and<br />content
                            </h3>
                            <div className="relative h-64 scale-110 origin-top-left">
                                {/* App icons and media floating items */}
                                <div className="absolute top-0 left-0 w-16 h-16 bg-black border border-gray-700 rounded-2xl shadow-xl flex items-center justify-center text-3xl text-white">♪</div>
                                <div className="absolute top-0 left-20 w-16 h-16 bg-[#1DB954] rounded-2xl shadow-xl flex items-center justify-center text-3xl text-white">🎵</div>
                                <div className="absolute top-0 right-0 w-16 h-16 bg-gray-900 border-gray-700 rounded-2xl border-4 shadow-xl overflow-hidden flex items-center justify-center">☁️</div>

                                <div className="absolute top-20 left-0 w-full h-40 bg-gray-900 rounded-3xl shadow-2xl p-4 flex gap-4 border border-gray-800">
                                    <div className="flex-1 rounded-2xl overflow-hidden relative group-hover:scale-105 transition-transform">
                                        <img src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&h=300&fit=crop" alt="" className="w-full h-full object-cover opacity-80" />
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center pl-1 shadow-lg text-white">▶</div>
                                        </div>
                                    </div>
                                    <div className="w-1/3 space-y-2">
                                        <div className="h-3 w-3/4 bg-gray-800 rounded-full"></div>
                                        <div className="h-3 w-1/2 bg-gray-800 rounded-full"></div>
                                        <div className="h-3 w-full bg-gray-800 rounded-full"></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* 5. Create Many Websites - Wider (3/5) */}
                        <div className="bg-primary-light border border-gray-800 rounded-[3.5rem] p-10 overflow-hidden group md:col-span-3 hover:border-accent/30 transition-colors">
                            <h3 className="text-2xl font-bold mb-10 text-center text-white">
                                Create as many websites as you want
                            </h3>
                            <div className="flex items-center justify-center gap-6 perspective-1000">
                                {/* Stack of iPhones in perspective */}
                                <div className="w-40 h-80 bg-black rounded-[2.5rem] p-2 flex-shrink-0 shadow-2xl rotate-[-10deg] translate-y-8 hover:translate-y-4 transition-all opacity-60 border border-gray-800 hover:opacity-100 hover:z-10 bg-gray-900">
                                    <div className="h-full w-full bg-gray-900 rounded-[2rem] border-2 border-white/10 flex flex-col items-center p-4 pt-8 overflow-hidden">
                                        <div className="w-12 h-12 rounded-full bg-gray-700 shadow-lg mb-3 overflow-hidden border border-gray-600">
                                            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" alt="" className="w-full h-full object-cover" />
                                        </div>
                                        <p className="font-black text-[10px] mb-1 uppercase tracking-tighter text-white">Anna L.</p>
                                        <p className="text-[8px] text-gray-400 mb-4 font-bold text-center leading-tight">Art & Design Portfolio</p>
                                        <div className="w-full space-y-1.5 px-1">
                                            {[1, 2, 3].map(i => (
                                                <div key={i} className="h-6 w-full bg-gray-800 rounded-lg shadow-sm ring-1 ring-white/5"></div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="w-48 h-96 bg-black rounded-[3rem] p-2 flex-shrink-0 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] z-20 relative ring-1 ring-gray-700 group-hover:scale-105 transition-all">
                                    <div className="absolute top-3 left-1/2 -translate-x-1/2 w-16 h-4 bg-black rounded-full z-30"></div>
                                    <div className="h-full w-full bg-gray-900 border-4 border-gray-800 rounded-[2.5rem] flex flex-col items-center p-6 pt-10">
                                        <div className="w-16 h-16 rounded-full bg-gray-700 shadow-lg mb-4 overflow-hidden border-2 border-gray-600">
                                            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop" alt="" className="w-full h-full object-cover" />
                                        </div>
                                        <p className="font-black text-sm mb-1 uppercase tracking-tighter text-white">Nick Chan</p>
                                        <p className="text-[10px] text-gray-400 mb-6 font-bold">Always building, sometimes sharing.</p>
                                        <div className="w-full space-y-2">
                                            {[1, 2, 3, 4].map(i => (
                                                <div key={i} className="h-8 w-full bg-gray-800 rounded-xl shadow-sm ring-1 ring-white/5"></div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="w-40 h-80 bg-black rounded-[2.5rem] p-2 flex-shrink-0 shadow-2xl rotate-[10deg] translate-y-8 hover:translate-y-4 transition-all opacity-60 border border-gray-800 hover:opacity-100 hover:z-10 bg-gray-900">
                                    <div className="h-full w-full bg-gray-900 rounded-[2rem] border-2 border-white/10 flex flex-col items-center p-4 pt-8 overflow-hidden">
                                        <div className="w-12 h-12 rounded-full bg-gray-700 shadow-lg mb-3 overflow-hidden border border-gray-600">
                                            <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop" alt="" className="w-full h-full object-cover" />
                                        </div>
                                        <p className="font-black text-[10px] mb-1 uppercase tracking-tighter text-white">Sarah J.</p>
                                        <p className="text-[8px] text-gray-400 mb-4 font-bold text-center leading-tight">Digital Creator & Vlogger</p>
                                        <div className="w-full space-y-1.5 px-1">
                                            {[1, 2, 3].map(i => (
                                                <div key={i} className="h-6 w-full bg-gray-800 rounded-lg shadow-sm ring-1 ring-white/5"></div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* Row 3: 3 Columns */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                        {/* 6. Email List */}
                        <div className="bg-primary-light border border-gray-800 rounded-[2.5rem] p-8 overflow-hidden group hover:border-accent/30 transition-colors">
                            <h3 className="text-xl font-bold mb-8 leading-tight text-white">
                                Build an email list of<br />subscribers
                            </h3>
                            <div className="relative mt-8">
                                <div className="bg-gray-900 rounded-3xl shadow-xl p-8 border border-gray-800 group-hover:-translate-y-2 transition-transform">
                                    <div className="flex items-center gap-4 mb-4">
                                        <span className="text-3xl">📫</span>
                                        <p className="font-black text-sm uppercase text-white">Subscribe Ema</p>
                                    </div>
                                    <div className="bg-gray-800 rounded-xl p-4 mb-4 text-xs font-bold text-gray-400">
                                        you@email.com
                                    </div>
                                    <button className="w-full bg-accent text-black rounded-xl py-3 text-xs font-black uppercase hover:bg-accent-hover transition-colors">Subscribe</button>
                                    {/* Float count like image */}
                                    <div className="absolute -right-4 top-0 bg-gray-800 rounded-2xl shadow-xl px-4 py-2 border border-gray-700 group-hover:scale-110 transition-all">
                                        <p className="text-2xl font-black text-white">354</p>
                                        <p className="text-[8px] font-bold text-gray-500 uppercase tracking-widest text-center mt-[-4px]">Subscribers</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* 7. Publish Posts */}
                        <div className="bg-primary-light border border-gray-800 rounded-[2.5rem] p-8 overflow-hidden group hover:border-accent/30 transition-colors">
                            <h3 className="text-xl font-bold mb-8 leading-tight text-white">
                                Publish posts and alert your<br />subscribers
                            </h3>
                            <div className="bg-gray-900 rounded-3xl shadow-xl p-1 relative border border-gray-800 group-hover:scale-[1.02] transition-transform">
                                <div className="bg-gray-800 rounded-[2rem] p-6 h-full border-4 border-gray-900">
                                    <span className="inline-block bg-accent/20 text-accent text-[10px] font-black uppercase px-3 py-1 rounded-full mb-4">New post</span>
                                    <h4 className="text-lg font-black tracking-tight mb-2 text-white">July monthly update!</h4>
                                    <p className="text-[10px] text-gray-400 font-bold leading-relaxed mb-6">
                                        Hey there, gamers and adventurers alike! Have you ever heard the buzz around "Early Access"? If you're a passionate gamer, you're probably familiar...
                                    </p>
                                    <div className="flex justify-end">
                                        <div className="w-10 h-10 bg-gray-700 rounded-full shadow-lg flex items-center justify-center text-xl grayscale opacity-70">👁️‍🗨️</div>
                                    </div>
                                </div>
                                {/* Count tag */}
                                <div className="absolute -right-2 bottom-8 bg-gray-800 rounded-xl shadow-xl px-3 py-1.5 border border-gray-700">
                                    <p className="font-black text-sm text-white">259</p>
                                    <p className="text-[8px] font-bold text-gray-500">Views</p>
                                </div>
                            </div>
                        </div>

                        {/* 8. QR Code */}
                        <div className="bg-primary-light border border-gray-800 rounded-[2.5rem] p-8 overflow-hidden group flex flex-col hover:border-accent/30 transition-colors">
                            <h3 className="text-xl font-bold mb-8 leading-tight text-white">
                                Share your QR code<br />anywhere
                            </h3>
                            <div className="flex-1 flex items-center justify-center relative py-4">
                                {/* The Colorful QR Code from image */}
                                <div className="w-48 h-48 bg-white p-4 rounded-[2.5rem] shadow-2xl relative ring-1 ring-black/5 group-hover:rotate-6 transition-transform">
                                    <div className="w-full h-full bg-gradient-to-br from-pink-500 via-yellow-400 to-accent rounded-3xl p-1">
                                        <div className="w-full h-full bg-white rounded-[1.25rem] flex items-center justify-center p-2 relative overflow-hidden">
                                            <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=biolink&color=ff006e" alt="QR" className="w-full h-full opacity-80" />
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <div className="w-10 h-10 bg-white rounded-full shadow-xl flex items-center justify-center border-2 border-pink-100">
                                                    <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=40&h=40&fit=crop" alt="" className="w-8 h-8 rounded-full" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-black text-white text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest min-w-[100px] text-center">
                                        QR CODE
                                    </div>
                                </div>
                                {/* Stats Bubble like image */}
                                <div className="absolute top-0 right-0 bg-gray-800 rounded-2xl shadow-xl px-3 py-2 border border-gray-700 scale-90">
                                    <p className="text-xl font-black text-white">13.2k</p>
                                    <p className="text-[8px] font-bold text-gray-500 uppercase tracking-widest mt-[-2px]">Clicks</p>
                                </div>
                            </div>
                        </div>

                    </div>

                </div>
            </div>
        </section>
    )
}

export default FeaturesGrid
