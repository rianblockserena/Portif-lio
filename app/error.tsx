"use client";

import { useEffect } from "react";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center">
            <h2 className="text-2xl font-bold text-emerald-primary mb-4">Algo deu errado!</h2>
            <p className="text-white/60 mb-8 max-w-md">
                Não foi possível carregar esta seção. Tente novamente ou verifique sua conexão.
            </p>
            <button
                onClick={() => reset()}
                className="px-6 py-2 bg-emerald-primary hover:bg-emerald-600 text-white rounded-full font-medium transition-colors"
            >
                Tentar Novamente
            </button>
        </div>
    );
}
