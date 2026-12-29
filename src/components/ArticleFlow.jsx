
import React, { useState, useEffect, useCallback } from "react";

const stripHtml = (html = "") =>
    html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

const hideOnError = (e) => {
    e.target.onerror = null;
    e.target.style.display = "none";
};

export default function ArticleFlow({
    noticia,
    initialExpanded = false
}) {
    const {
        title,
        content,
        image_url,
        images,
        created_at,
        category
    } = noticia;

    const [expanded, setExpanded] = useState(initialExpanded);
    const [lightbox, setLightbox] = useState(null);

    const formattedDate = new Date(created_at).toLocaleDateString("es-ES", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });

    const plainText = stripHtml(content);
    const readTime = `${Math.max(
        1,
        Math.ceil(plainText.split(" ").length / 200)
    )} min de lectura`;

    const excerpt =
        plainText.length > 180
            ? plainText.slice(0, 180).trimEnd() + "…"
            : plainText;

    const gallery = [];

    if (image_url) gallery.push(image_url);
    if (Array.isArray(images)) gallery.push(...images);

    /* Lightbox: navegación y teclado */
    const close = useCallback(() => setLightbox(null), []);

    const prev = useCallback(
        () =>
            setLightbox((i) =>
                i === null
                    ? i
                    : (i - 1 + gallery.length) % gallery.length
            ),
        [gallery.length]
    );

    const next = useCallback(
        () =>
            setLightbox((i) =>
                i === null
                    ? i
                    : (i + 1) % gallery.length
            ),
        [gallery.length]
    );

    useEffect(() => {
        if (lightbox === null) return;

        const onKey = (e) => {
            if (e.key === "Escape") close();
            if (e.key === "ArrowLeft") prev();
            if (e.key === "ArrowRight") next();
        };

        document.addEventListener("keydown", onKey);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = "";
        };
    }, [lightbox, close, prev, next]);

    const extra = gallery.length > 4 ? gallery.length - 4 : 0;

    return (
        <article className="w-full max-w-5xl mx-auto bg-white border border-gray-200 rounded-2xl p-4 sm:p-6 mb-5 hover:shadow-md transition-shadow duration-300">

            {/* CABECERA: texto + miniatura */}
            <div className="flex gap-4 sm:gap-6 items-start">

                <div className="flex-1 min-w-0">

                    {/* Categoría + meta */}
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-3">

                        {category && (
                            <span className="text-[10px] font-semibold tracking-widest uppercase text-white bg-gray-900 px-2.5 py-1 rounded-full">
                                {category}
                            </span>
                        )}

                        <span className="text-[12px] text-gray-400">
                            {formattedDate}
                        </span>

                        <span className="w-1 h-1 rounded-full bg-gray-300" />

                        <span className="text-[12px] text-gray-400">
                            {readTime}
                        </span>

                    </div>

                    <h2
                        onClick={() => setExpanded(!expanded)}
                        className="font-bold text-gray-900 leading-tight mb-2 cursor-pointer hover:text-gray-600 transition-colors text-[clamp(1.1rem,2.6vw,1.65rem)]"
                    >
                        {title}
                    </h2>

                    {!expanded && (
                        <p className="text-sm sm:text-[15px] text-gray-500 leading-relaxed line-clamp-3 mb-4">
                            {excerpt}
                        </p>
                    )}

                    <button
                        onClick={() => setExpanded(!expanded)}
                        aria-expanded={expanded}
                        className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-gray-900 hover:gap-2.5 transition-all mt-1"
                    >
                        {expanded
                            ? "Ocultar noticia"
                            : "Leer noticia completa"}

                        <span
                            className={`inline-block transition-transform duration-300 ${
                                expanded ? "rotate-180" : ""
                            }`}
                        >
                            ↓
                        </span>
                    </button>

                </div>

                {/* Miniatura */}
                {gallery[0] && (
                    <button
                        type="button"
                        onClick={() => setLightbox(0)}
                        aria-label="Ampliar imagen"
                        className="relative shrink-0 w-28 h-24 sm:w-48 sm:h-36 rounded-xl overflow-hidden bg-gray-100 cursor-zoom-in group"
                    >
                        <img
                            src={gallery[0]}
                            alt={title}
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                            onError={hideOnError}
                        />

                        {gallery.length > 1 && (
                            <span className="absolute bottom-1.5 right-1.5 text-[10px] font-medium text-white bg-black/60 backdrop-blur-sm px-2 py-0.5 rounded-full">
                                {gallery.length} fotos
                            </span>
                        )}
                    </button>
                )}

            </div>

            {/* CONTENIDO EXPANDIBLE */}
            <div
                className={`grid transition-[grid-template-rows] duration-500 ease-in-out ${
                    expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
            >
                <div className="overflow-hidden min-h-0">

                    <div className="mt-6 pt-6 border-t border-gray-100">

                        <div
                            className="
                                max-w-[68ch] mx-auto font-serif text-gray-800
                                text-[clamp(1rem,2vw,1.125rem)] leading-[1.85]
                                [&_p]:mb-5 [&_a]:underline [&_a]:text-blue-700
                                [&_h2]:text-xl [&_h2]:font-bold [&_h2]:mt-8 [&_h2]:mb-3
                                [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:mt-6 [&_h3]:mb-2
                                [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6
                                [&_blockquote]:border-l-4 [&_blockquote]:border-gray-300 [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-gray-600
                                [&_img]:rounded-lg [&_img]:my-4
                            "
                            dangerouslySetInnerHTML={{ __html: content }}
                        />

                        {/* GALERÍA */}
                        {gallery.length > 0 && (
                            <div className="mt-8">

                                <p className="text-[11px] font-semibold tracking-widest uppercase text-gray-400 mb-3">
                                    Galería
                                </p>

                                {gallery.length === 1 && (
                                    <img
                                        src={gallery[0]}
                                        alt={title}
                                        onClick={() => setLightbox(0)}
                                        className="w-full max-h-[420px] object-cover rounded-xl cursor-zoom-in hover:opacity-95 transition"
                                        onError={hideOnError}
                                    />
                                )}

                                {gallery.length === 2 && (
                                    <div className="grid grid-cols-2 gap-2">
                                        {gallery.map((url, i) => (
                                            <img
                                                key={i}
                                                src={url}
                                                alt={`Foto ${i + 1}`}
                                                onClick={() => setLightbox(i)}
                                                className="w-full h-52 sm:h-64 object-cover rounded-xl cursor-zoom-in hover:opacity-95 transition"
                                                onError={hideOnError}
                                            />
                                        ))}
                                    </div>
                                )}

                                {gallery.length >= 3 && (
                                    <div className="grid grid-cols-3 gap-2">

                                        <img
                                            src={gallery[0]}
                                            alt="Foto principal"
                                            onClick={() => setLightbox(0)}
                                            className="col-span-3 w-full h-56 sm:h-72 object-cover rounded-xl cursor-zoom-in hover:opacity-95 transition"
                                            onError={hideOnError}
                                        />

                                        {gallery.slice(1, 4).map((url, i) => {
                                            const idx = i + 1;
                                            const isLast = idx === 3 && extra > 0;

                                            return (
                                                <button
                                                    key={idx}
                                                    type="button"
                                                    onClick={() => setLightbox(idx)}
                                                    className="relative h-28 sm:h-40 rounded-xl overflow-hidden cursor-zoom-in"
                                                >
                                                    <img
                                                        src={url}
                                                        alt={`Foto ${idx + 1}`}
                                                        className="w-full h-full object-cover hover:scale-105 transition duration-500"
                                                        onError={hideOnError}
                                                    />

                                                    {isLast && (
                                                        <span className="absolute inset-0 bg-black/55 text-white text-xl font-semibold flex items-center justify-center">
                                                            +{extra}
                                                        </span>
                                                    )}
                                                </button>
                                            );
                                        })}

                                    </div>
                                )}

                            </div>
                        )}

                    </div>
                </div>
            </div>

            {/* LIGHTBOX */}
            {lightbox !== null && (
                <div
                    className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
                    onClick={close}
                >

                    <button
                        onClick={close}
                        aria-label="Cerrar"
                        className="absolute top-4 right-5 text-white/80 hover:text-white text-4xl font-light leading-none"
                    >
                        ×
                    </button>

                    {gallery.length > 1 && (
                        <>
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    prev();
                                }}
                                aria-label="Anterior"
                                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 text-white text-2xl flex items-center justify-center transition"
                            >
                                ‹
                            </button>

                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    next();
                                }}
                                aria-label="Siguiente"
                                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 text-white text-2xl flex items-center justify-center transition"
                            >
                                ›
                            </button>

                            <span className="absolute bottom-5 left-1/2 -translate-x-1/2 text-white/70 text-sm">
                                {lightbox + 1} / {gallery.length}
                            </span>
                        </>
                    )}

                    <img
                        src={gallery[lightbox]}
                        alt={`${title} (${lightbox + 1})`}
                        className="max-w-full max-h-[88vh] object-contain rounded-lg"
                        onClick={(e) => e.stopPropagation()}
                    />

                </div>
            )}

        </article>
    );
}
