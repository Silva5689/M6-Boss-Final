import Link from "next/link";

export default function Home() {
    return (
        <section className="py-24 text-center">
            <h1 className="text-4xl md:text-6xl font-bold">
                Bienvenido a GameVault
            </h1>

            <p className="mt-6 text-xl text-secundario">
                Descubre las mejores ofertas de videojuegos
                y calcula cuánto puedes ahorrar.
            </p>

            <Link
                href="/juegos"
                className="inline-block mt-8 bg-primario text-fondo
                font-bold px-6 py-3 rounded-lg"
            >
                Explorar videojuegos
            </Link>
        </section>
    );
}