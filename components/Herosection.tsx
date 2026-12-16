
export default function Herosection() {
    return (
        <section
            id="home"
            className="relative min-h-screen flex items-center overflow-hidden bg-[#fff7ed]"
        >
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                    backgroundImage:
                        "url('https://images.unsplash.com/photo-1509440159596-0249088772ff?w=2000')",
                }}
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40" />

            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-16 py-40">

                <div className="max-w-2xl">

                    {/* Badge */}
                    <span className="inline-block bg-[#fff7ed] text-[#8b4b2c] px-5 py-2 rounded-full text-sm font-semibold mb-8">
                        ✨ Freshly Baked Every Day
                    </span>

                    {/* Heading */}
                    <h1 className="text-5xl md:text-7xl font-serif font-bold text-white leading-tight mb-6">
                        Baked With
                        <span className="block text-[#f6c89b]">
                            Love & Passion.
                        </span>
                    </h1>

                    {/* Description */}
                    <p className="text-lg md:text-xl text-white/90 leading-relaxed mb-10 max-w-xl">
                        Experience the magic of freshly baked goodness.
                        From artisan breads to delicious cakes, every bite
                        is crafted with love and the finest ingredients.
                    </p>

                    {/* Buttons */}
                    <div className="flex flex-wrap gap-4">

                        <a
                            href="#menu"
                            className="bg-[#bd784c] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#9b5b35] transition duration-300"
                        >
                            Explore Our Menu →
                        </a>

                        <a
                            href="#about"
                            className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-[#4b2618] transition duration-300"
                        >
                            Discover Our Story
                        </a>

                    </div>

                    {/* Bottom Text */}
                    <div className="mt-16 flex items-center gap-4 text-white">
                        <div className="h-px w-12 bg-[#f6c89b]" />
                        <p className="text-sm tracking-widest uppercase">
                            Made Fresh. Served With Love.
                        </p>
                    </div>

                </div>
            </div>
        </section>
    );
}
