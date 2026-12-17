import React from "react";

export default function AdBanner({ images = [], secondsPerImage = 7 }) {
    if (images.length === 0) return null;

    // Se duplica la lista para que el loop sea continuo
    const loop = [...images, ...images];

    return (
        <section className="w-full overflow-hidden bg-gray-50 border-y border-gray-200">
            <style>{`
                @keyframes ad-marquee {
                    from { transform: translateX(0); }
                    to   { transform: translateX(-50%); }
                }
                .ad-track { animation: ad-marquee var(--dur) linear infinite; }
                .ad-wrap:hover .ad-track { animation-play-state: paused; }
                @media (prefers-reduced-motion: reduce) {
                    .ad-track { animation: none; }
                }
            `}</style>

            <div
                className="ad-wrap w-full py-5 md:py-6
                           [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]"
            >
                <div
                    className="ad-track flex w-max items-center"
                    style={{ "--dur": `${images.length * secondsPerImage}s` }}
                >
                    {loop.map((img, i) => (
                        <img
                            key={i}
                            src={img}
                            alt={`Publicidad ${(i % images.length) + 1}`}
                            className="h-[90px] sm:h-[120px] lg:h-[150px] w-auto object-contain pr-8 md:pr-14 shrink-0"
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}