import Link from "next/link";

export default async function JuegosPage() {
    const res = await fetch(
        "https://www.cheapshark.com/api/1.0/deals?storeID=1&pageSize=12"
    );

    if (!res.ok) {
        throw new Error("Error al obtener los juegos");
    }

    const juegos = await res.json();

    return (
        <div>
            <h1>Catálogo de videojuegos</h1>

            {juegos.map(juego => (
                <div key={juego.dealID}>
                    <Link href={`/juegos/${juego.dealID}`}>
                        {juego.title}
                    </Link>
                    <p>Precio: {juego.salePrice} $</p>
                </div>
            ))}
        </div>
    );
}