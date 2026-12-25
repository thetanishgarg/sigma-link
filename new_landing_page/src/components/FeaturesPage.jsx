import React from 'react'

const FeaturesPage = () => {
  return (
    <div className="pt-24 pb-12 bg-black min-h-screen">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mb-16 text-center">
        <h1 className="text-5xl md:text-7xl font-black text-white mb-2 tracking-tight">
          Why Bio Link
        </h1>
      </div>

      {/* Bento Grid */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-4 grid-rows-auto gap-4 md:gap-6 mb-24">
        
        {/* Row 1 */}
        {/* 1. Delightfully simple stats - Large Card */}
        <div className="md:col-span-2 row-span-1 bg-[#0f0f12] rounded-[2.5rem] p-8 relative overflow-hidden group border border-gray-800">
           <h3 className="text-2xl font-bold text-white mb-1">Delightfully</h3>
           <h3 className="text-2xl font-bold text-white mb-6">simple <span className="text-blue-400">stats</span></h3>
           <div className="mt-4 space-y-3">
              {[
                { name: 'AC Milan Mobile App', views: '31.9k' },
                { name: 'Spotify', views: '24.3k' },
                { name: 'Apple Podcast', views: '18.1k' }
              ].map((item, i) => (
                <div key={i} className="bg-[#18181b] rounded-xl p-3 flex items-center justify-between border border-gray-800">
                   <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-xs font-bold text-gray-400">{i + 1}</div>
                      <div>
                        <p className="text-xs font-bold text-white leading-tight">{item.name}</p>
                        <p className="text-[10px] text-gray-500 truncate w-24">https://biolink.com/...</p>
                      </div>
                   </div>
                   <div className="text-right">
                      <p className="text-xs font-bold text-white">{item.views}</p>
                      <p className="text-[9px] text-gray-500">Clicks</p>
                   </div>
                </div>
              ))}
           </div>
        </div>

        {/* 2. Beautiful Themes - Horizontal Card */}
        <div className="md:col-span-2 bg-[#0f0f12] rounded-[2.5rem] p-8 flex items-center justify-between relative overflow-hidden group border border-gray-800">
           <div>
             <h3 className="text-2xl font-bold text-white mb-1">15+ beautiful</h3>
             <h3 className="text-2xl font-bold text-pink-500">themes</h3>
           </div>
           <div className="flex -space-x-4">
              <div className="w-16 h-24 bg-pink-500/20 rounded-xl border border-pink-500/50 transform -rotate-12 translate-y-2"></div>
              <div className="w-16 h-24 bg-purple-500/20 rounded-xl border border-purple-500/50 transform -rotate-6 translate-y-0 z-10"></div>
              <div className="w-16 h-24 bg-blue-500/20 rounded-xl border border-blue-500/50 transform rotate-2 translate-y-2 z-20"></div>
           </div>
        </div>

        {/* Row 2 */}
        {/* 3. QR Code - Small Card */}
        <div className="bg-[#0f0f12] rounded-[2.5rem] p-6 flex flex-col items-center justify-center text-center border border-gray-800">
           <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl p-1 mb-3">
              <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=biolink" alt="QR" className="w-full h-full bg-white rounded-lg p-1" />
           </div>
           <p className="text-xs font-bold text-purple-400 tracking-widest uppercase">QR CODE</p>
        </div>

        {/* 4. Monthly Stats - Wide Card */}
        <div className="md:col-span-1 bg-[#1a1a1e] rounded-[2.5rem] p-6 relative overflow-hidden border border-gray-700 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]">
           <h3 className="text-xl font-bold text-white leading-tight mt-8">
             Monthly stats<br />sent straight to<br />your inbox!
           </h3>
        </div>

        {/* 5. AI Content - Tall Card */}
        <div className="bg-[#0f0f12] rounded-[2.5rem] p-8 flex flex-col justify-between border border-gray-800">
           <div className="text-5xl mb-4">🧠</div>
           <div>
             <h3 className="text-xl font-bold text-pink-500 mb-1">AI that</h3>
             <h3 className="text-xl font-bold text-white">knows your<br />content</h3>
           </div>
        </div>

        {/* 6. Speed - Square Card */}
        <div className="bg-[#0f0f12] rounded-[2.5rem] p-8 flex flex-col justify-center border border-gray-800 relative">
           <p className="text-gray-400 font-bold mb-1">Loads in</p>
           <p className="text-orange-500 font-bold mb-1">less than</p>
           <div className="flex items-center gap-2 mb-1">
             <span className="text-6xl font-black text-orange-500">100</span>
             <span className="text-4xl">⚡</span>
           </div>
           <p className="text-white text-xl font-bold">Milliseconds</p>
        </div>

        {/* Row 3 */}
        {/* 7. Share Link - Wide Card */}
        <div className="md:col-span-2 bg-[#0f0f12] rounded-[2.5rem] p-8 border border-gray-800 flex flex-col justify-center items-center gap-4">
           <h3 className="text-xl font-bold text-white mb-2">Share /link or .subdomain</h3>
           <div className="flex gap-4">
             <div className="bg-gray-800 rounded-full px-6 py-2 text-white font-mono text-sm border border-gray-700">🌐 bio.link/name</div>
             <div className="bg-blue-600 rounded-full px-6 py-2 text-white font-mono text-sm border border-blue-500">🌐 name.bio.link</div>
           </div>
        </div>

        {/* 8. Custom Theme Designer - Tall Vertical */}
        <div className="md:col-span-1 md:row-span-2 bg-[#0f0f12] rounded-[2.5rem] p-8 border border-gray-800 flex flex-col">
           <h3 className="text-2xl font-bold text-white mb-1">Custom</h3>
           <h3 className="text-2xl font-bold text-teal-400 mb-1">theme</h3>
           <h3 className="text-2xl font-bold text-white mb-8">designer</h3>
           <div className="grid grid-cols-2 gap-4 mt-auto">
             <div className="text-teal-400 text-3xl">📷</div>
             <div className="text-teal-400 text-3xl text-right">⚗️</div>
             <div className="text-teal-400 text-3xl">🅰️</div>
             <div className="text-teal-400 text-3xl text-right">🪄</div>
           </div>
        </div>

        {/* 9. Mobile App */}
        <div className="bg-[#0f0f12] rounded-[2.5rem] p-8 border border-gray-800">
           <div className="flex gap-2 text-3xl mb-4">
             <span className="text-white"></span>
             <span className="text-green-500">🤖</span>
           </div>
           <p className="text-gray-400 text-sm font-bold">Mobile app for</p>
           <p className="text-white text-lg font-bold">iOS and Android</p>
        </div>

        {/* 10. Embed Content */}
        <div className="md:col-span-2 bg-[#0f0f12] rounded-[2.5rem] p-8 border border-gray-800 flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-white mb-1">Embed your</h3>
              <h3 className="text-xl font-bold text-white">fav content</h3>
            </div>
            <div className="grid grid-cols-4 gap-2">
               <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-black">sf</div>
               <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center text-white">yt</div>
               <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center text-white">tw</div>
               <div className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center text-black">mc</div>
               <div className="w-10 h-10 rounded-full bg-blue-400 flex items-center justify-center text-white">tw</div>
               <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white">dc</div>
               <div className="w-10 h-10 rounded-full bg-green-400 flex items-center justify-center text-black">sp</div>
               <div className="w-10 h-10 rounded-full bg-slate-600 flex items-center justify-center text-white">eth</div>
            </div>
        </div>

        {/* 11. Subscribers */}
        <div className="bg-[#0f0f12] rounded-[2.5rem] p-8 border border-gray-800">
            <div className="text-pink-500 text-3xl mb-4">✉️</div>
            <p className="text-white font-bold">Subscribers</p>
            <p className="text-white font-bold">Email List</p>
        </div>

        {/* 12. SEO */}
        <div className="bg-[#0f0f12] rounded-[2.5rem] p-8 border border-gray-800 flex flex-col justify-center items-center text-center">
            <h3 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500 border-2 border-pink-500 rounded-xl px-2">SEO</h3>
            <p className="text-pink-500 font-bold mt-2">ready</p>
        </div>

      </div>

      {/* Claim Link Section */}
      <div className="bg-black py-32 flex flex-col items-center justify-center text-center border-t border-gray-900">
         <h2 className="text-4xl md:text-6xl font-bold text-white mb-2">Claim your bio link</h2>
         <h2 className="text-4xl md:text-6xl font-bold text-white mb-12">before it's taken</h2>
         
         <div className="flex items-center bg-white/10 rounded-full p-2 pl-6 backdrop-blur-sm border border-white/20 w-full max-w-lg mb-20">
            <span className="text-gray-400 font-medium">bio.link/</span>
            <input type="text" placeholder="name" className="bg-transparent border-none outline-none text-white placeholder-gray-500 flex-1 ml-1" />
            <button className="bg-white text-black font-bold rounded-full px-6 py-3 hover:bg-gray-200 transition-colors">
               Claim my link
            </button>
         </div>

         {/* Wave Line */}
         <div className="w-full max-w-2xl h-12 bg-[url('https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Sound_wave.svg/2560px-Sound_wave.svg.png')] bg-contain bg-center bg-no-repeat opacity-20 mb-12 filter invert"></div>

         <div className="flex gap-4 mb-12">
            <button className="flex items-center gap-2 bg-black border border-gray-700 rounded-lg px-4 py-2 hover:bg-gray-900 transition-colors">
               <span className="text-xl">▶</span>
               <div className="text-left">
                  <p className="text-[10px] text-gray-400 uppercase">Get it on</p>
                  <p className="text-sm font-bold text-white">Google Play</p>
               </div>
            </button>
            <button className="flex items-center gap-2 bg-black border border-gray-700 rounded-lg px-4 py-2 hover:bg-gray-900 transition-colors">
               <span className="text-xl"></span>
               <div className="text-left">
                  <p className="text-[10px] text-gray-400 uppercase">Download on the</p>
                  <p className="text-sm font-bold text-white">App Store</p>
               </div>
            </button>
         </div>
      </div>

    </div>
  )
}

export default FeaturesPage
