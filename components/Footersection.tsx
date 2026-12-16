
export default function Footersection() {
    return (
        <footer
            id="contact"
            className="bg-[#351d16] text-[#fff7ed] px-6 md:px-16 pt-16 pb-8"
        >
            <div className="max-w-7xl mx-auto">

                {/* Footer Main Content */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-12">

                    {/* Brand */}
                    <div className="md:col-span-2">
                        <h2 className="text-4xl font-serif font-bold mb-5">
                            Crumb <span className="text-[#bd784c]">&</span> Co.
                        </h2>

                        <p className="text-[#d6bcb0] leading-relaxed max-w-sm">
                            Bringing happiness to your table, one freshly
                            baked treat at a time. Made with passion,
                            served with love.
                        </p>

                        <div className="flex gap-5 mt-7">
                            <a href="#" aria-label="Instagram" className="hover:text-[#bd784c] transition">
                                Instagram
                            </a>
                            <a href="#" aria-label="Facebook" className="hover:text-[#bd784c] transition">
                                Facebook
                            </a>
                            <a href="#" aria-label="Pinterest" className="hover:text-[#bd784c] transition">
                                Pinterest
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-xl font-semibold mb-6">
                            Quick Links
                        </h3>

                        <ul className="space-y-4 text-[#d6bcb0]">
                            <li><a href="#home" className="hover:text-white transition">Home</a></li>
                            <li><a href="#menu" className="hover:text-white transition">Our Menu</a></li>
                            <li><a href="#about" className="hover:text-white transition">About Us</a></li>
                            <li><a href="#contact" className="hover:text-white transition">Contact</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-xl font-semibold mb-6">
                            Get In Touch
                        </h3>

                        <ul className="space-y-4 text-[#d6bcb0]">
                            <li>📍 Location</li>
                            <li>📞 +91 Number</li>
                            <li>✉️ hello@crumbandco.com</li>
                            <li>🕒 Mon - Sun: 8 AM - 9 PM</li>
                        </ul>
                    </div>

                </div>

                {/* Divider */}
                <div className="border-t border-[#76564b] pt-8 flex flex-col md:flex-row justify-between items-center gap-4">

                    <p className="text-sm text-[#d6bcb0]">
                        © 2026 Crumb & Co. All rights reserved.
                    </p>

                    <p className="text-sm text-[#d6bcb0]">
                        Baked with ❤️ in India
                    </p>

                </div>

            </div>
        </footer>
    );
}
