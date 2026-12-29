import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import { api } from "../services/api";

// Ruta de cada categoría + nombre para mostrar
const ROUTES = {
    Informacion: "/info",
    Municipios: "/municipios",
    Estados: "/estados",
    Policiacas: "/policiacas",
    Espectaculos: "/espectaculos",
    Deportes: "/deportes",
    Finanzas: "/finanzas",
    SurSureste: "/sur-sureste",
    Nacionales: "/nacionales",
    Cultura: "/cultura",
    Tonila: "/tonila",
};

const LABELS = {
    Informacion: "Información",
    SurSureste: "Sur Sureste",
    Espectaculos: "Espectáculos",
};

const MAX_CATEGORY_BLOCKS = 4; // cuántas secciones por categoría en portada

function HomePage() {
    const [noticias, setNoticias] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    const goToCategoryPage = (noticia) => {
        if (!noticia?.category) return;
        const route = ROUTES[noticia.category] || "/";
        navigate(`${route}?id=${noticia.id}`, { state: { noticiaId: noticia.id } });
    };

    useEffect(() => {
        const fetchNoticias = async () => {
            try {
                const data = await api("/noticias");
                setNoticias(data || []);
            } catch (error) {
                console.error("Error al cargar noticias:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchNoticias();
    }, []);

    const formatDate = (dateString) =>
        new Date(dateString).toLocaleDateString("es-ES", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });

    const label = (c) => LABELS[c] || c;

    // Más nuevas primero
    const ordenadas = [...noticias].sort(
        (a, b) => new Date(b.created_at) - new Date(a.created_at)
    );

    const [destacada, ...resto] = ordenadas;
    const laterales = resto.slice(0, 4);
    const recientes = resto.slice(4, 12);

    // Categorías ordenadas por su noticia más reciente
    const categorias = [...new Set(ordenadas.map((n) => n.category))]
        .filter((c) => c && ROUTES[c])
        .slice(0, MAX_CATEGORY_BLOCKS);

    const SectionTitle = ({ children }) => (
        <h2 className="text-lg font-bold text-gray-900 border-l-4 border-gray-900 pl-3">
            {children}
        </h2>
    );

    // Tarjeta normal
    const Card = ({ noticia }) => (
        <div
            onClick={() => goToCategoryPage(noticia)}
            className="bg-white border border-gray-200 rounded-xl overflow-hidden cursor-pointer hover:border-gray-400 transition-colors duration-200 group"
        >
            <div className="h-[130px] overflow-hidden bg-gray-100">
                {noticia.image_url ? (
                    <img
                        src={noticia.image_url}
                        alt={noticia.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                ) : (
                    <div className="w-full h-full bg-gray-100" />
                )}
            </div>
            <div className="p-4">
                <div className="w-5 h-[1.5px] bg-gray-300 mb-3" />
                <p className="text-[10px] font-medium tracking-widest uppercase text-gray-400 mb-1.5">
                    {label(noticia.category)}
                </p>
                <h3 className="text-[13px] font-medium text-gray-900 leading-snug line-clamp-2 mb-3">
                    {noticia.title}
                </h3>
                <p className="text-[11px] text-gray-400">{formatDate(noticia.created_at)}</p>
            </div>
        </div>
    );

    // Tarjeta compacta (columna lateral)
    const CompactCard = ({ noticia }) => (
        <div
            onClick={() => goToCategoryPage(noticia)}
            className="flex gap-3 cursor-pointer group"
        >
            <div className="w-24 h-[70px] shrink-0 rounded-lg overflow-hidden bg-gray-100">
                {noticia.image_url && (
                    <img
                        src={noticia.image_url}
                        alt={noticia.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                )}
            </div>
            <div className="min-w-0">
                <p className="text-[10px] font-medium tracking-widest uppercase text-gray-400">
                    {label(noticia.category)}
                </p>
                <h3 className="text-[13px] font-medium text-gray-900 leading-snug line-clamp-2">
                    {noticia.title}
                </h3>
                <p className="text-[11px] text-gray-400 mt-0.5">
                    {formatDate(noticia.created_at)}
                </p>
            </div>
        </div>
    );

    return (
        <MainLayout>
            <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 py-6">
                {loading && (
                    <div className="text-center py-24">
                        <div className="inline-block w-6 h-6 border-2 border-gray-300 border-t-gray-800 rounded-full animate-spin"></div>
                    </div>
                )}

                {!loading && noticias.length === 0 && (
                    <div className="text-center py-24 text-gray-400 text-sm">
                        No hay noticias publicadas aún.
                    </div>
                )}

                {!loading && destacada && (
                    <div className="space-y-12">
                        {/* PORTADA: destacada + laterales */}
                        <section className="grid gap-6 lg:grid-cols-3">
                            {/* HERO */}
                            <div
                                onClick={() => goToCategoryPage(destacada)}
                                className="lg:col-span-2 relative w-full h-[260px] sm:h-[360px] lg:h-full lg:min-h-[420px] rounded-xl overflow-hidden cursor-pointer group"
                            >
                                {destacada.image_url ? (
                                    <img
                                        src={destacada.image_url}
                                        alt={destacada.title}
                                        className="absolute inset-0 w-full h-full object-cover transition duration-500 group-hover:scale-[1.02]"
                                        style={{ filter: "brightness(0.5)" }}
                                    />
                                ) : (
                                    <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-950" />
                                )}

                                <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-10">
                                    <span className="inline-block text-[10px] font-medium tracking-widest uppercase text-white border border-white/30 bg-white/15 backdrop-blur-sm px-3 py-1 rounded w-fit mb-3">
                                        {label(destacada.category)}
                                    </span>
                                    <div className="w-8 h-[2px] bg-white opacity-60 mb-3" />
                                    <h2 className="text-2xl sm:text-3xl font-bold text-white leading-tight mb-2 max-w-3xl">
                                        {destacada.title}
                                    </h2>
                                    <p className="text-white/70 text-sm line-clamp-2 max-w-2xl">
                                        {destacada.content}
                                    </p>
                                </div>
                            </div>

                            {/* ÚLTIMAS NOTICIAS */}
                            {laterales.length > 0 && (
                                <aside className="bg-white border border-gray-200 rounded-xl p-4 space-y-4">
                                    <h2 className="text-[11px] font-medium tracking-widest uppercase text-gray-400 border-b border-gray-200 pb-2">
                                        Últimas noticias
                                    </h2>
                                    {laterales.map((n) => (
                                        <CompactCard key={n.id} noticia={n} />
                                    ))}
                                </aside>
                            )}
                        </section>

                        {/* RECIENTES */}
                        {recientes.length > 0 && (
                            <section>
                                <div className="mb-4">
                                    <SectionTitle>Recientes</SectionTitle>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                                    {recientes.map((n) => (
                                        <Card key={n.id} noticia={n} />
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* POR CATEGORÍA */}
                        {categorias.map((cat) => {
                            const items = ordenadas.filter((n) => n.category === cat).slice(0, 4);
                            return (
                                <section key={cat}>
                                    <div className="mb-4 flex items-end justify-between">
                                        <SectionTitle>{label(cat)}</SectionTitle>
                                        <Link
                                            to={ROUTES[cat]}
                                            className="text-sm font-medium text-gray-600 hover:text-black hover:underline"
                                        >
                                            Ver más →
                                        </Link>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                                        {items.map((n) => (
                                            <Card key={n.id} noticia={n} />
                                        ))}
                                    </div>
                                </section>
                            );
                        })}
                    </div>
                )}
            </div>
        </MainLayout>
    );
}

export default HomePage;