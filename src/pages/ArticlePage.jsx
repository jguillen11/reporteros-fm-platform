
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import ArticleFlow from "../components/ArticleFlow";
import { api } from "../services/api";

export default function ArticlePage() {
    const { id } = useParams();

    const [noticia, setNoticia] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;

        const fetchNoticia = async () => {
            setLoading(true);
            setError("");
            setNoticia(null);

            try {
                // Consultar todas las noticias y localizar el ID
                const data = await api("/noticias");

                const encontrada = (data || []).find(
                    (n) => String(n.id) === String(id)
                );

                if (!encontrada) {
                    throw new Error("No se encontró esta noticia.");
                }

                if (active) setNoticia(encontrada);

            } catch (err) {
                if (active) setError(err.message);
            } finally {
                if (active) setLoading(false);
            }
        };

        fetchNoticia();

        return () => {
            active = false;
        };
    }, [id]);

    return (
        <MainLayout>
            <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
                <div className="mb-6">
                    <Link
                        to="/"
                        className="text-sm text-gray-500 hover:text-gray-900"
                    >
                        ← Volver al inicio
                    </Link>
                </div>

                {loading && (
                    <p className="py-16 text-center text-gray-500">
                        Cargando noticia...
                    </p>
                )}

                {error && (
                    <p className="py-16 text-center text-red-600">
                        {error}
                    </p>
                )}

                {!loading && noticia && (
                    <ArticleFlow
                        noticia={noticia}
                        initialExpanded={true}
                    />
                )}
            </main>
        </MainLayout>
    );
}
