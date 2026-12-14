import React from "react";

const MEMORY_FEATURES = [
    {
        number: "01",
        badgeBg: "bg-sky-500",
        title: "Find trips that fit your freedom",
        description:
            "Travelling offers freedom and flexibility, solitude and spontaneity, and privacy and purpose.",
    },
    {
        number: "02",
        badgeBg: "bg-indigo-400",
        title: "Get back to nature by travel",
        description:
            "The world is a playground and you can finally explore Mother Nature's inimitable canvas.",
    },
    {
        number: "03",
        badgeBg: "bg-emerald-400",
        title: "Reignite those travel tastebuds",
        description:
            "There are infinite reasons to love travel, one of them being the food, glorious food.",
    },
];

const FLOATING_REVIEWS = [
    {
        id: 1,
        name: "Kamelia Putri",
        rating: "4.9",
        avatar:
            "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
        position: "top-8 -left-4 sm:-left-10",
    },
    {
        id: 2,
        name: "Habib Yassar",
        rating: "4.8",
        avatar:
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
        position: "top-1/2 -translate-y-1/2 -right-4 sm:-right-8",
    },
    {
        id: 3,
        name: "Joe Zefran",
        rating: "4.9",
        avatar:
            "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
        position: "bottom-8 -left-4 sm:-left-8",
    },
];

const SweetMemories = () => {
    return (
        <section className="px-4 sm:px-8 lg:px-16 py-16 max-w-7xl mx-auto">
            {/* Centered Section Header */}
            <div className="text-center max-w-xl mx-auto mb-14">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 leading-tight">
                    Travel to make sweet memories
                </h2>
                <p className="mt-2.5 text-sm text-slate-400">
                    Find trips that fit a flexible lifestyle
                </p>
            </div>

            {/* Two-Column Content */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                {/* Left Column: Numbered Features + CTA */}
                <div className="space-y-8">
                    {MEMORY_FEATURES.map((item) => (
                        <div key={item.number} className="max-w-md">
                            <span
                                className={`inline-flex items-center justify-center px-3 py-1 rounded-full text-xs font-bold text-white ${item.badgeBg}`}
                            >
                                {item.number}
                            </span>
                            <h3 className="mt-3 text-lg font-bold text-slate-900">
                                {item.title}
                            </h3>
                            <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                                {item.description}
                            </p>
                        </div>
                    ))}

                    <div className="pt-2">
                        <button
                            type="button"
                            className="px-6 py-3 bg-cyan-500 hover:bg-cyan-600 text-white text-sm font-semibold rounded-xl shadow-md shadow-cyan-500/25 transition-colors cursor-pointer"
                        >
                            Start your explore
                        </button>
                    </div>
                </div>

                {/* Right Column: Vertical Scenic Photo + Floating Reviewer Badges */}
                <div className="flex justify-center lg:justify-end">
                    <div className="relative w-full max-w-[360px] sm:max-w-[400px]">
                        <div className="aspect-[3/4] w-full rounded-3xl overflow-hidden shadow-xl shadow-slate-200/70 bg-slate-100">
                            <img
                                src="https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=900&q=80"
                                alt="Mount Bromo scenic volcanic valley"
                                loading="lazy"
                                className="w-full h-full object-cover object-center"
                            />
                        </div>

                        {FLOATING_REVIEWS.map((review) => (
                            <div
                                key={review.id}
                                className={`absolute ${review.position} flex items-center gap-3 bg-white/95 backdrop-blur-sm px-3.5 py-2.5 rounded-2xl shadow-lg shadow-slate-900/10 border border-slate-100`}
                            >
                                <img
                                    src={review.avatar}
                                    alt={review.name}
                                    className="w-9 h-9 rounded-full object-cover shrink-0"
                                />
                                <div>
                                    <p className="text-xs font-bold text-slate-900 whitespace-nowrap">
                                        {review.name}
                                    </p>
                                    <div className="flex items-center gap-1 mt-0.5">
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
                                        <span className="text-[11px] font-semibold text-slate-600">
                                            {review.rating}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SweetMemories;