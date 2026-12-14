import React, { useState } from "react";

const BookTickets = () => {
    const [isPlaying, setIsPlaying] = useState(false);

    return (
        <section className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 py-16">
            {/* Top Row: Heading + Book Now CTA */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                    Book tickets and go now!
                </h2>

                <button
                    type="button"
                    className="self-start sm:self-auto px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white text-sm font-semibold shadow-md shadow-cyan-500/25 transition-colors cursor-pointer"
                >
                    Book now
                </button>
            </div>

            {/* Wide Ocean Kayak Banner with Centered Play Button */}
            <div className="relative w-full h-[280px] sm:h-[400px] lg:h-[460px] rounded-3xl overflow-hidden shadow-xl shadow-slate-200/70 bg-cyan-950">
                {!isPlaying ? (
                    <>
                        <img
                            src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1400&q=80"
                            alt="Aerial view of orange kayak on clear turquoise ocean water"
                            loading="lazy"
                            className="w-full h-full object-cover object-center"
                        />
                        <div className="absolute inset-0 bg-slate-900/10" />

                        {/* Centered Translucent Play Button */}
                        <button
                            type="button"
                            onClick={() => setIsPlaying(true)}
                            aria-label="Play travel video"
                            className="group absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-white/30 hover:bg-white/45 backdrop-blur-md border border-white/50 flex items-center justify-center transition-all duration-300 cursor-pointer"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                className="w-6 h-6 text-white translate-x-0.5 group-hover:scale-110 transition-transform"
                            >
                                <path
                                    fillRule="evenodd"
                                    d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.348c1.295.712 1.295 2.573 0 3.285L7.28 19.991c-1.25.687-2.779-.217-2.779-1.643V5.653z"
                                    clipRule="evenodd"
                                />
                            </svg>
                        </button>
                    </>
                ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-slate-900 text-white px-6 text-center">
                        <p className="text-lg sm:text-xl font-semibold">
                            Crystal Lagoon &amp; Island Kayaking Tour
                        </p>
                        <p className="mt-2 text-sm text-slate-300 max-w-md">
                            Discover turquoise coral reefs, guided kayak routes, and instant
                            island-hopping tickets.
                        </p>
                        <button
                            type="button"
                            onClick={() => setIsPlaying(false)}
                            className="mt-6 px-5 py-2 rounded-full bg-white/15 hover:bg-white/25 text-xs font-semibold text-white transition-colors cursor-pointer"
                        >
                            Close preview
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
};

export default BookTickets;