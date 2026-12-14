import React, { useState } from "react";

const FOOTER_COLUMNS = [
    {
        title: "About",
        links: ["About us", "Features", "News", "Menu"],
    },
    {
        title: "Company",
        links: ["Why Tripco", "Partner with us", "FAQ", "Blog"],
    },
    {
        title: "Support",
        links: ["Account", "Support center", "Feedback", "Contact us"],
    },
];

const Footer = () => {
    const [email, setEmail] = useState("");
    const [subscribed, setSubscribed] = useState(false);

    const handleSubscribe = (e) => {
        e.preventDefault();
        if (!email.trim()) return;
        setSubscribed(true);
        setEmail("");
    };

    return (
        <footer className="w-full border-t border-slate-100 bg-white mt-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 py-14">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
                    {/* Brand, Address & Social Links */}
                    <div className="lg:col-span-4 space-y-4">
                        <a
                            href="#home"
                            className="inline-block text-2xl font-extrabold tracking-tight text-cyan-500"
                        >
                            Tripco
                        </a>

                        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-xs">
                            30 Great Peter St, Westminster,
                            <br />
                            London SW1P 2BU, United Kingdom
                        </p>

                        {/* Social Media Icons */}
                        <div className="flex items-center gap-3 pt-1">
                            <a
                                href="#facebook"
                                aria-label="Facebook"
                                className="w-8 h-8 rounded-lg bg-cyan-50 text-cyan-500 hover:bg-cyan-500 hover:text-white flex items-center justify-center transition-colors"
                            >
                                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                                    <path d="M13.5 22v-8.25h2.77l.41-3.22H13.5V8.48c0-.93.26-1.56 1.6-1.56h1.71V4.04c-.3-.04-1.31-.13-2.49-.13-2.46 0-4.15 1.5-4.15 4.26v2.36H7.38v3.22h2.79V22h3.33z" />
                                </svg>
                            </a>

                            <a
                                href="#twitter"
                                aria-label="Twitter"
                                className="w-8 h-8 rounded-lg bg-cyan-50 text-cyan-500 hover:bg-cyan-500 hover:text-white flex items-center justify-center transition-colors"
                            >
                                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                                    <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 001.88-2.38 8.59 8.59 0 01-2.72 1.04 4.28 4.28 0 00-7.29 3.9A12.14 12.14 0 013.1 4.79a4.28 4.28 0 001.32 5.71 4.24 4.24 0 01-1.94-.54v.05a4.28 4.28 0 003.43 4.2 4.3 4.3 0 01-1.93.07 4.28 4.28 0 004 2.97A8.58 8.58 0 012 19.07a12.1 12.1 0 006.56 1.92c7.88 0 12.2-6.53 12.2-12.2 0-.19 0-.37-.01-.56A8.72 8.72 0 0022.46 6z" />
                                </svg>
                            </a>

                            <a
                                href="#instagram"
                                aria-label="Instagram"
                                className="w-8 h-8 rounded-lg bg-cyan-50 text-cyan-500 hover:bg-cyan-500 hover:text-white flex items-center justify-center transition-colors"
                            >
                                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                                    <path d="M7.75 2h8.5A5.75 5.75 0 0122 7.75v8.5A5.75 5.75 0 0116.25 22h-8.5A5.75 5.75 0 012 16.25v-8.5A5.75 5.75 0 017.75 2zm0 1.5A4.25 4.25 0 003.5 7.75v8.5a4.25 4.25 0 004.25 4.25h8.5a4.25 4.25 0 004.25-4.25v-8.5a4.25 4.25 0 00-4.25-4.25h-8.5zm8.9 1.85a1.1 1.1 0 110 2.2 1.1 1.1 0 010-2.2zM12 7a5 5 0 110 10 5 5 0 010-10zm0 1.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Navigation Columns: About, Company, Support */}
                    <div className="lg:col-span-5 grid grid-cols-3 gap-6">
                        {FOOTER_COLUMNS.map((col) => (
                            <div key={col.title}>
                                <h3 className="text-sm font-bold text-slate-900 mb-4">
                                    {col.title}
                                </h3>
                                <ul className="space-y-3">
                                    {col.links.map((link) => (
                                        <li key={link}>
                                            <a
                                                href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
                                                className="text-xs sm:text-sm text-slate-400 hover:text-cyan-600 transition-colors"
                                            >
                                                {link}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    {/* Newsletter Column */}
                    <div className="lg:col-span-3 space-y-3">
                        <h3 className="text-sm font-bold text-slate-900">Newsletter</h3>
                        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                            Subscribe our newsletter and get exciting offers
                        </p>

                        <form
                            onSubmit={handleSubscribe}
                            className="relative flex items-center pt-1"
                        >
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value);
                                    if (subscribed) setSubscribed(false);
                                }}
                                placeholder="Enter your email address"
                                className="w-full pl-4 pr-12 py-3 text-xs sm:text-sm text-slate-700 placeholder:text-slate-300 bg-white border border-slate-200 rounded-full shadow-sm focus:outline-none focus:border-cyan-500"
                            />
                            <button
                                type="submit"
                                aria-label="Subscribe to newsletter"
                                className="absolute right-1.5 w-9 h-9 rounded-full bg-cyan-500 hover:bg-cyan-600 text-white flex items-center justify-center shadow-sm shadow-cyan-500/30 transition-colors cursor-pointer"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    className="w-4 h-4 -rotate-45 translate-x-0.5 -translate-y-0.5"
                                >
                                    <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
                                </svg>
                            </button>
                        </form>

                        {subscribed && (
                            <p className="text-xs font-medium text-cyan-600">
                                Thanks for subscribing to Tripco updates!
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;