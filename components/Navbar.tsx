
"use client";

import { useState } from "react";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const links = [
        { name: "Home", href: "#home" },
        { name: "Our Menu", href: "#menu" },
        { name: "About Us", href: "#about" },
        { name: "Contact", href: "#contact" },
    ];

    return (
        <nav className="absolute top-0 left-0 z-50 w-full px-6 md:px-16 py-6">
            <div className="max-w-7xl mx-auto flex items-center justify-between">

                {/* Logo */}
                <a href="#home" className="text-3xl font-serif font-bold text-[#4b2618]">
                    Crumb<span className="text-[#bd784c]"> & </span>Co.
                </a>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-10">
                    {links.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-[#4b2618] font-medium hover:text-[#bd784c] transition"
                        >
                            {link.name}
                        </a>
                    ))}
                </div>

                {/* Order Button */}
                <a
                    href="#menu"
                    className="hidden md:block bg-[#4b2618] text-white px-7 py-3 rounded-full hover:bg-[#bd784c] transition"
                >
                    Order Now
                </a>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden text-3xl text-[#4b2618]"
                    aria-label="Toggle navigation"
                    aria-expanded={isOpen}
                >
                    {isOpen ? "✕" : "☰"}
                </button>
            </div>

            {/* Mobile Navigation */}
            {isOpen && (
                <div className="md:hidden mt-5 p-6 rounded-2xl bg-[#fffaf3] shadow-lg flex flex-col gap-5">
                    {links.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={() => setIsOpen(false)}
                            className="text-[#4b2618] font-medium hover:text-[#bd784c]"
                        >
                            {link.name}
                        </a>
                    ))}

                    <a
                        href="#menu"
                        onClick={() => setIsOpen(false)}
                        className="bg-[#4b2618] text-white text-center py-3 rounded-full"
                    >
                        Order Now
                    </a>
                </div>
            )}
        </nav>
    );
}

