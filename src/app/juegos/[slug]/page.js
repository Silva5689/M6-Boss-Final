import CalculadoraAhorro from "@/components/CalculadoraAhorro";

export default async function JuegoPage({ params }) {
    const { slug } = await params;

    const res = await fetch(
        `https://www.cheapshark.com/api/1.0/deals?id=${encodeURIComponent(slug)}`
    );

    if (!res.ok) {
        throw new Error("Error al obtener el juego");
    }

    const datos = await res.json();
    const juego = datos.gameInfo;

    return (
        <div>
            <h1>{juego.name}</h1>
            <p>Precio original: {juego.retailPrice} $</p>
            <p>Precio actual: {juego.salePrice} $</p>
            <CalculadoraAhorro
                precioOriginal={Number(juego.retailPrice)}
                precioActual={Number(juego.salePrice)}
            />
        </div>
    );
}