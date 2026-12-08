import Link from "next/link";

export default async function JuegosPage() {

    const res = await fetch(
        "https://www.cheapshark.com/api/1.0/deals?storeID=1&pageSize=12",
        {
            cache: "no-store",
            headers: {
                "User-Agent": "GameVault/1.0",
                "Accept": "application/json"
            }
        }
    );

    if (!res.ok) {
        throw new Error(`Error al obtener los juegos: ${res.status}`);
    }

    const juegos = await res.json();

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">
                Catálogo de videojuegos
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {juegos.map(juego => (
                    <div
                        key={juego.dealID}
                        className="bg-superficie p-6 rounded-xl"
                    >
                        <h2 className="text-xl font-bold">
                            {juego.title}
                        </h2>

                        <p className="text-oferta text-2xl font-bold mt-4">
                            {juego.salePrice} $
                        </p>

                        <Link
                            href={`/juegos/${juego.dealID}`}
                            className="inline-block mt-4 bg-primario
                            text-fondo px-4 py-2 rounded-lg"
                        >
                            Ver oferta
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}