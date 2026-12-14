import { useState, useEffect } from "react";

const Navbar = () => {

    const [isVisible, setIsVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(80)

    const hanelScroll = () => {
        const CurrntScrollY = window.scrollY;

        // retract the navbar if the scroll passes its height scroll
        if (CurrntScrollY > lastScrollY && CurrntScrollY > 60) {

            setIsVisible = false;
        }
        else {

            setIsVisible = true;
        }

        setLastScrollY(CurrntScrollY);
    }

    return (
        <header className="bg-[rgba(0,0,0,0.15)] backdrop-blur-lg sticky top-0 left-0 min-w-screen h-[60px] flex content-center justify-between px-15 py-8 z-99">
            <div className="text-blue-700 text-3xl font-bold text-center h-full w-fit flex items-center justify-center">Tripco</div>
            <nav className="flex items-center justify-center h-full w-fit">
                <ul className="flex items-center justify-center gap-18 h-full text-center">
                    <li className=""><a href="#" className="text-[18px] font-semibold text-black">Home</a></li>
                    <li className=""><a href="#" className="text-[18px] font-semibold text-gray-800">Ticket</a></li>
                    <li className=""><a href="#" className="text-[18px] font-semibold text-gray-800">Explore</a></li>
                    <li className=""><a href="#" className="text-[18px] font-semibold text-gray-800">Activity</a></li>
                </ul>
            </nav>
            <div className="h-full w-fit flex items-center justify-center gap-[35px]">
                <a href="">Sign IN</a>
                <button type="button" className="h-10 w-[120px] bg-blue-500 rounded-[10px]">Sign Up</button>
            </div>
        </header>
    );
};

export default Navbar;
