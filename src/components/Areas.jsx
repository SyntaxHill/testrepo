import React from "react";

const cards = [
    {
        id: 1,
        placeName: "PARIS",
        picURL:
            "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?auto=format&fit=crop&w=700&q=80",
    },
    {
        id: 2,
        placeName: "NEW YORK",
        picURL:
            "https://images.unsplash.com/photo-1605130284535-11dd9eedc58a?auto=format&fit=crop&w=700&q=80",
    },
    {
        id: 3,
        placeName: "SEOUL",
        picURL:
            "https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=700&q=80",
    },
    {
        id: 4,
        placeName: "BALI",
        picURL:
            "https://images.unsplash.com/photo-1555400038-63f5ba517a47?auto=format&fit=crop&w=700&q=80",
    },
    {
        id: 5,
        placeName: "TOKYO",
        picURL:
            "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=700&q=80",
    },
    {
        id: 6,
        placeName: "ROME",
        picURL:
            "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=700&q=80",
    },
    {
        id: 7,
        placeName: "LONDON",
        picURL:
            "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=700&q=80",
    },
    {
        id: 8,
        placeName: "SYDNEY",
        picURL:
            "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=700&q=80",
    },
];

const Areas = () => {
    return (
        <section className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 py-16 flex flex-col items-center gap-10">
            {/* Header */}
            <div className="w-full flex flex-col items-center text-center gap-2">
                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-wide text-slate-900">
                    Let&apos;s go on an adventure
                </h2>
                <p className="text-sm sm:text-base text-slate-400 font-medium">
                    Find and book a great experience
                </p>
            </div>

            {/* Horizontal Scrollable Stamp Row */}
            <div className="w-full overflow-x-auto pt-5 pl-5 pb-6 flex items-stretch gap-8">
                {cards.map((items) => (
                    <div
                        key={items.id}
                        className="shrink-0 w-[210px] sm:w-[240px] group relative bg-white p-3.5 pb-5 shadow-[0_12px_32px_rgba(15,23,42,0.07)] border-2 border-dashed border-slate-200 transition-transform duration-300 hover:-translate-y-1 cursor-pointer"
                    >
                        {/* Top-Left Airplane Badge */}
                        <div className="absolute -top-3.5 -left-3.5 z-10 w-9 h-9 rounded-full bg-cyan-500 text-white flex items-center justify-center shadow-md shadow-cyan-500/30 ring-4 ring-white">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                className="w-4 h-4 -rotate-45"
                            >
                                <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
                            </svg>
                        </div>

                        {/* Stamp Image */}
                        <div className="aspect-square w-full overflow-hidden bg-slate-100">
                            <img
                                src={items.picURL}
                                alt={items.placeName}
                                loading="lazy"
                                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                            />
                        </div>

                        {/* City Label */}
                        <p className="mt-4 text-center text-xs font-semibold tracking-[0.28em] text-slate-700 uppercase">
                            {items.placeName}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Areas;