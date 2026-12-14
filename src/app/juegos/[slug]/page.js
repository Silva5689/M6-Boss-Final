import CalculadoraAhorro from "@/components/CalculadoraAhorro";
import { notFound } from "next/navigation";
import Providers from "@/components/Providers";


export default async function JuegoPage({ params }) {
    const { slug } = await params;

    const res = await fetch(
        `https://www.cheapshark.com/api/1.0/deals?id=${encodeURIComponent(slug)}`,
        {
            cache: "no-store",
            headers: {
                "User-Agent": "GameVault/1.0",
                "Accept": "application/json"
            }
        }
    );

    if (res.status === 404) {
        notFound();
    }

    if (!res.ok) {
        throw new Error(`Error al obtener el juego: ${res.status}`);
    }

    const datos = await res.json();
    const juego = datos.gameInfo;
    if (!juego) {
        notFound();
    }

    return (
        <div className="bg-superficie p-6 rounded-xl">
            <h1 className="text-3xl font-bold mb-6">
                {juego.name}
            </h1>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
            src={juego.thumb}
            alt={juego.name}
            className="w-full max-w-lg rounded-xl mb-6"
        />

            <p className="text-secundario line-through">
                Precio original: {juego.retailPrice} $
            </p>

            <p className="text-oferta text-3xl font-bold mt-2">
                {juego.salePrice} $
            </p>

            <a
                href={`https://www.cheapshark.com/redirect?dealID=${encodeURIComponent(slug)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-4 bg-primario text-fondo
                font-bold px-6 py-3 rounded-lg"
            >
                Comprar videojuego
            </a>

            <Providers>
                <CalculadoraAhorro
                    precioOriginal={Number(juego.retailPrice)}
                    precioActual={Number(juego.salePrice)}
                />
            </Providers>
        </div>
    );
}