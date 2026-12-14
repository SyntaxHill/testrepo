import React, { useState } from "react";

const Hero = () => {
    const [activeTab, setActiveTab] = useState("Hostelry");
    const tabs = ["Hostelry", "Flights", "Bus & Shuttle", "Cars"];

    return (
        <section className="px-4 sm:px-8 lg:px-16 py-6">
            {/* Hero Banner Container */}
            <div className="relative w-full h-[420px] sm:h-[480px] lg:h-[520px] rounded-3xl overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1768006273852-07a34dede095?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
                    alt="Sea Beach Img"
                    className="w-full h-full object-cover object-center"
                />

                {/* Subtle overlay for text contrast */}
                <div className="absolute inset-0 bg-gradient-to-b from-sky-950/40 via-sky-900/20 to-transparent" />

                {/* Centered Hero Headline */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 -mt-12">
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white max-w-2xl leading-tight drop-shadow-sm">
                        Explore the whole world and enjoy its beauty
                    </h1>
                    <p className="mt-3 text-sm sm:text-base text-white/90 max-w-md">
                        Find and write about your experiences around the world
                    </p>
                </div>
            </div>

            {/* Floating Search Widget (Centered & Overlapping Bottom Edge) */}
            <div className="relative z-10 w-[92%] max-w-5xl mx-auto -mt-20 sm:-mt-24 bg-white rounded-3xl shadow-xl shadow-slate-200/70 border border-slate-100 px-6 sm:px-8 py-6">
                {/* Top Category Tabs */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
                    <div className="flex items-center gap-6 overflow-x-auto">
                        {tabs.map((tab) => (
                            <button
                                key={tab}
                                type="button"
                                onClick={() => setActiveTab(tab)}
                                className={`relative pb-2 text-sm font-medium whitespace-nowrap transition-colors ${activeTab === tab
                                    ? "text-slate-900 font-semibold after:content-[''] after:absolute after:left-0 after:bottom-[-17px] after:w-full after:h-0.5 after:bg-cyan-500"
                                    : "text-slate-400 hover:text-slate-700"
                                    }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    <a
                        href="#last-searching"
                        className="text-xs sm:text-sm font-medium text-slate-400 hover:text-cyan-600 transition-colors"
                    >
                        Last Searching &rsaquo;
                    </a>
                </div>

                {/* Bottom Search Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 pt-5 items-end">
                    <div>
                        <label className="block text-xs font-medium text-slate-400 mb-1.5">
                            Destination
                        </label>
                        <input
                            type="text"
                            defaultValue="Bali, Indonesia"
                            className="w-full px-3.5 py-2.5 text-sm font-medium text-slate-800 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-cyan-500"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-slate-400 mb-1.5">
                            Check-in
                        </label>
                        <input
                            type="text"
                            defaultValue="Sat, 2 Dec 2022"
                            className="w-full px-3.5 py-2.5 text-sm font-medium text-slate-800 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-cyan-500"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-slate-400 mb-1.5">
                            Check-out
                        </label>
                        <input
                            type="text"
                            defaultValue="Sun, 3 Dec 2022"
                            className="w-full px-3.5 py-2.5 text-sm font-medium text-slate-800 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-cyan-500"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-slate-400 mb-1.5">
                            Room &amp; Guest
                        </label>
                        <input
                            type="text"
                            defaultValue="1 Room, 2 Guest"
                            className="w-full px-3.5 py-2.5 text-sm font-medium text-slate-800 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-cyan-500"
                        />
                    </div>

                    <button
                        type="button"
                        className="w-full py-2.5 px-5 bg-cyan-500 hover:bg-cyan-600 text-white text-sm font-semibold rounded-xl shadow-md shadow-cyan-500/25 transition-colors cursor-pointer"
                    >
                        Search
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Hero;