import Link from "next/link";

export default function NotFound() {
    return (
        <div className="bg-superficie p-8 rounded-xl text-center">
            <h2 className="text-2xl font-bold">
                Videojuego no encontrado
            </h2>

            <p className="text-secundario mt-4">
                Esta oferta no existe o ya no está disponible.
            </p>

            <Link
                href="/juegos"
                className="inline-block bg-primario text-fondo font-bold px-6 py-3 rounded-lg mt-6"
            >
                Volver al catálogo
            </Link>
        </div>
    );
}