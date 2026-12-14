import React, { useState } from "react";

const CATEGORIES = [
    "Popular destination",
    "Islands",
    "Surfing",
    "Nation parks",
    "Lake",
    "Beach",
    "Camp",
];

const DESTINATIONS = [
    {
        id: 1,
        title: "Amalfi Coast",
        location: "Amalfi, Italy",
        price: 148,
        rating: "4.9",
        categories: ["Popular destination", "Beach", "Islands"],
        image:
            "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80",
    },
    {
        id: 2,
        title: "Taj Mahal",
        location: "Agra, India",
        price: 140,
        rating: "4.9",
        categories: ["Popular destination", "Nation parks"],
        image:
            "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80",
    },
    {
        id: 3,
        title: "Tanah Gajah",
        location: "Bali, Indonesia",
        price: 148,
        rating: "4.9",
        categories: ["Popular destination", "Camp", "Nation parks"],
        image:
            "https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?auto=format&fit=crop&w=800&q=80",
    },
    {
        id: 4,
        title: "Osaka Castle",
        location: "Osaka, Japan",
        price: 156,
        rating: "4.9",
        categories: ["Popular destination", "Lake", "Nation parks"],
        image:
            "https://images.unsplash.com/photo-1590559899731-a382839e5549?auto=format&fit=crop&w=800&q=80",
    },
    {
        id: 5,
        title: "Cape Reinga",
        location: "Northland, New Zealand",
        price: 164,
        rating: "4.9",
        categories: ["Popular destination", "Surfing", "Islands", "Beach"],
        image:
            "https://images.unsplash.com/photo-1468413253725-0d5181091126?auto=format&fit=crop&w=800&q=80",
    },
    {
        id: 6,
        title: "Sorrento, Italy",
        location: "Amalfi, Italy",
        price: 172,
        rating: "4.9",
        categories: ["Popular destination", "Beach", "Surfing"],
        image:
            "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=800&q=80",
    },
    {
        id: 7,
        title: "Lake Bled",
        location: "Upper Carniola, Slovenia",
        price: 135,
        rating: "4.8",
        categories: ["Lake", "Camp", "Islands"],
        image:
            "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80",
    },
    {
        id: 8,
        title: "Banff National Park",
        location: "Alberta, Canada",
        price: 185,
        rating: "4.9",
        categories: ["Nation parks", "Lake", "Camp"],
        image:
            "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
    },
    {
        id: 9,
        title: "Uluwatu Cliff",
        location: "Bali, Indonesia",
        price: 129,
        rating: "4.9",
        categories: ["Surfing", "Beach", "Islands"],
        image:
            "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80",
    },
];

const ExploreMore = () => {
    const [activeCategory, setActiveCategory] = useState("Popular destination");
    const [sortOrder, setSortOrder] = useState("default");
    const [showAll, setShowAll] = useState(false);

    const filteredPlaces = DESTINATIONS.filter((place) =>
        place.categories.includes(activeCategory)
    ).sort((a, b) => {
        if (sortOrder === "asc") return a.price - b.price;
        if (sortOrder === "desc") return b.price - a.price;
        return 0;
    });

    const visiblePlaces = showAll ? filteredPlaces : filteredPlaces.slice(0, 6);

    const cycleSortOrder = () => {
        setSortOrder((prev) =>
            prev === "default" ? "asc" : prev === "asc" ? "desc" : "default"
        );
    };

    return (
        <section className="px-4 sm:px-8 lg:px-16 py-16 max-w-7xl mx-auto">
            {/* Header Row */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                <div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                        Explore more
                    </h2>
                    <p className="mt-1.5 text-sm text-slate-400">
                        Let&apos;s go on an adventure
                    </p>
                </div>

                <p className="text-xs sm:text-sm text-slate-400 max-w-md md:text-right leading-relaxed">
                    All inclusive vacations and flights to the Caribbean, Indonesian, and
                    more than 1,300 destinations worldwide. Now with Xplore.
                </p>
            </div>

            {/* Category Filter Pills & Sort Button */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-10">
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                    {CATEGORIES.map((category) => {
                        const isActive = activeCategory === category;

                        return (
                            <button
                                key={category}
                                type="button"
                                onClick={() => {
                                    setActiveCategory(category);
                                    setShowAll(false);
                                }}
                                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${isActive
                                        ? "bg-slate-900 text-white shadow-sm"
                                        : "bg-slate-50 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                                    }`}
                            >
                                {category}
                            </button>
                        );
                    })}
                </div>

                <button
                    type="button"
                    onClick={cycleSortOrder}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-200 text-xs sm:text-sm font-medium text-slate-700 hover:border-slate-300 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                    <span>
                        {sortOrder === "default"
                            ? "Filters"
                            : sortOrder === "asc"
                                ? "Price: Low–High"
                                : "Price: High–Low"}
                    </span>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        className="w-4 h-4 text-slate-500"
                    >
                        <path d="M10 3.75a2 2 0 10-4 0 2 2 0 004 0zM17.25 4.5a.75.75 0 000-1.5h-5.5a.75.75 0 000 1.5h5.5zM5 3.75a.75.75 0 01-.75.75h-1.5a.75.75 0 010-1.5h1.5a.75.75 0 01.75.75zM4.25 17a.75.75 0 000-1.5h-1.5a.75.75 0 000 1.5h1.5zM17.25 17a.75.75 0 000-1.5h-5.5a.75.75 0 000 1.5h5.5zM9 10a.75.75 0 01-.75.75h-5.5a.75.75 0 010-1.5h5.5A.75.75 0 019 10zM17.25 10.75a.75.75 0 000-1.5h-1.5a.75.75 0 000 1.5h1.5zM14 10a2 2 0 10-4 0 2 2 0 004 0zM10 16.25a2 2 0 10-4 0 2 2 0 004 0z" />
                    </svg>
                </button>
            </div>

            {/* 3-Column Destination Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
                {visiblePlaces.map((place) => (
                    <article key={place.id} className="group cursor-pointer">
                        {/* Image + Top-Right Rating Pill */}
                        <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-slate-100">
                            <img
                                src={place.image}
                                alt={place.title}
                                loading="lazy"
                                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-900/55 backdrop-blur-sm text-white text-xs font-semibold">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                    className="w-3.5 h-3.5 text-amber-400"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                                <span>{place.rating}</span>
                            </div>
                        </div>

                        {/* Title, Location & Price Row */}
                        <div className="mt-3.5 flex items-start justify-between gap-3">
                            <div>
                                <h3 className="text-base font-bold text-slate-900 group-hover:text-cyan-600 transition-colors">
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
                            </div>

                            <p className="text-sm font-bold text-slate-900 whitespace-nowrap">
                                ${place.price}
                                <span className="text-xs font-normal text-slate-400">/Pax</span>
                            </p>
                        </div>
                    </article>
                ))}
            </div>

            {/* Centered Show More Toggle */}
            {filteredPlaces.length > 6 && (
                <div className="mt-12 text-center">
                    <button
                        type="button"
                        onClick={() => setShowAll((prev) => !prev)}
                        className="px-6 py-2.5 rounded-full border border-slate-200 text-xs sm:text-sm font-medium text-slate-700 hover:border-slate-300 hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                        {showAll ? "Show less" : "Show more"}
                    </button>
                </div>
            )}
        </section>
    );
};

export default ExploreMore;