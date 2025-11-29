import Link from "next/link";

export default function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center">
            <h1 className="text-6xl font-bold text-emerald-primary mb-4">404</h1>
            <h2 className="text-2xl font-bold text-white mb-4">Página não encontrada</h2>
            <p className="text-white/60 mb-8 max-w-md">
                A página que você está procurando não existe ou foi movida.
            </p>
            <Link
                href="/"
                className="px-6 py-2 bg-emerald-primary hover:bg-emerald-600 text-white rounded-full font-medium transition-colors"
            >
                Voltar para o Início
            </Link>
        </div>
    );
}
