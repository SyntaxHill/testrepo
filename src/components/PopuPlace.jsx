import React from "react";

// Using JS Objects fot better looping sequence
const POPULAR_PLACES = [
    {
        id: 1,
        title: "SC, Mindanao",
        location: "Mindanao, Philippines",
        discount: "20% OFF",
        image:
            "https://images.unsplash.com/photo-1433878455169-4698e60005b1?auto=format&fit=crop&w=800&q=80",
    },
    {
        id: 2,
        title: "Disneyland Tokyo",
        location: "Tokyo, Japan",
        discount: "20% OFF",
        image:
            "https://images.unsplash.com/photo-1437482078695-73f5ca6c96e2?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    },
    {
        id: 3,
        title: "Thousand Island",
        location: "Jakarta, Indonesia",
        discount: "20% OFF",
        image:
            "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?auto=format&fit=crop&w=800&q=80",
    },
    {
        id: 4,
        title: "Basilika Santo",
        location: "Venice, Italy",
        discount: "20% OFF",
        image:
            "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=800&q=80",
    },
];

const PopularPlaces = () => {
    return (
        <section className="px-4 sm:px-8 lg:px-16 py-14 max-w-7xl mx-auto">
            {/* Section Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
                <div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                        Popular Place
                    </h2>
                    <p className="mt-1.5 text-sm text-slate-400">
                        Let&apos;s enjoy this heaven on earth
                    </p>
                </div>

                <p className="text-xs sm:text-sm text-slate-400 max-w-md md:text-right leading-relaxed">
                    Many places are very famous, beautiful, clean, and will give a very
                    deep impression to visitors and will make them come back.
                </p>
            </div>

            {/* 4-Column Destination Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {POPULAR_PLACES.map((place) => (
                    <article
                        key={place.id}
                        className="group cursor-pointer flex flex-col"
                    >
                        {/* Card Image & Discount Badge */}
                        <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-slate-100">
                            <img
                                src={place.image}
                                alt={place.title}
                                loading="lazy"
                                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                            />
                            <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-sm text-[11px] font-bold text-cyan-600 shadow-sm">
                                {place.discount}
                            </span>
                        </div>

                        {/* Card Title & Location */}
                        <h3 className="mt-3.5 text-base font-bold text-slate-900 group-hover:text-cyan-600 transition-colors">
                            {place.title}
                        </h3>

                        <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-400">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 20 20"
                                fill="currentColor"
                                className="w-3.5 h-3.5 text-cyan-500 shrink-0"
                            >
                                <path
                                    fillRule="evenodd"
                                    d="M9.69 18.933l.003.001C9.89 19.02 10 19 10 19s.11.02.308-.066l.002-.001.006-.003.018-.008a5.741 5.741 0 00.281-.14c.186-.096.446-.24.757-.433.62-.384 1.445-.966 2.274-1.765C15.302 14.988 17 12.493 17 9A7 7 0 103 9c0 3.492 1.698 5.988 3.355 7.584a13.731 13.731 0 002.273 1.765 11.842 11.842 0 00.976.544l.062.029.018.008.006.003zM10 11.25a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z"
                                    clipRule="evenodd"
                                />
                            </svg>
                            <span>{place.location}</span>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
};

export default PopularPlaces;