import CalculadoraAhorro from "@/components/CalculadoraAhorro";
import { notFound } from "next/navigation";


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

            <p className="text-secundario line-through">
                Precio original: {juego.retailPrice} $
            </p>

            <p className="text-oferta text-3xl font-bold mt-2">
                {juego.salePrice} $
            </p>

            <CalculadoraAhorro
                precioOriginal={Number(juego.retailPrice)}
                precioActual={Number(juego.salePrice)}
            />
        </div>
    );
}