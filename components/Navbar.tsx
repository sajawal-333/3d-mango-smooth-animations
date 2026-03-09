'use client';

import { useState, useEffect } from 'react';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 flex items-center justify-between ${scrolled ? 'bg-black/50 backdrop-blur-xl border-b border-white/10' : 'bg-transparent'
                }`}
        >
            <div className="flex items-center gap-2">
                <svg
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M13 2L3 14H12L11 22L21 10H12L13 2Z"
                        fill="url(#paint0_linear)"
                        stroke="url(#paint0_linear)"
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                    />
                    <defs>
                        <linearGradient
                            id="paint0_linear"
                            x1="3"
                            y1="2"
                            x2="21"
                            y2="22"
                            gradientUnits="userSpaceOnUse"
                        >
                            <stop stopColor="#f97316" />
                            <stop offset="1" stopColor="#ec4899" />
                        </linearGradient>
                    </defs>
                </svg>
                <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-orange-500 to-pink-500">
                    Nano Banana
                </span>
            </div>

            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/80">
                <a href="#products" className="hover:text-white transition-colors">Juices</a>
                <a href="#process" className="hover:text-white transition-colors">Process</a>
                <a href="#about" className="hover:text-white transition-colors">About</a>
            </div>

            <button className="relative px-6 py-2 bg-white text-black font-semibold rounded-full overflow-hidden group">
                <span className="relative z-10 transition-colors group-hover:text-white">Order Now</span>
                <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
        </nav>
    );
}
