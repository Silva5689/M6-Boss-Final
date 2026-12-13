import Link from "next/link";

export const metadata = {
    title: "Catálogo | GameVault"
};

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

    if (!Array.isArray(juegos)) {
        throw new Error("Formato de datos incorrecto");
    }

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">
                Catálogo de videojuegos
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {juegos.map(juego => (
                    <div
                        key={juego.dealID}
                        className="bg-superficie rounded-xl overflow-hidden flex flex-col"
                    >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={juego.thumb}
                            alt={juego.title}
                            className="w-full h-40 object-cover"
                            loading="lazy"
                        />

                        <div className="p-6 flex flex-col flex-1">
                            <h2 className="text-xl font-bold">
                                {juego.title}
                            </h2>

                            <p className="text-secundario line-through mt-4">
                                {juego.normalPrice} $
                            </p>

                            <div className="flex items-center gap-3">
                                <p className="text-oferta text-2xl font-bold">
                                    {juego.salePrice} $
                                </p>

                                <span className="bg-oferta text-fondo px-2 py-1 rounded font-bold">
                                    -{Math.round(Number(juego.savings))}%
                                </span>
                            </div>

                            <Link
                                href={`/juegos/${juego.dealID}`}
                                className="mt-4 bg-primario text-fondo text-center
                                font-bold px-4 py-2 rounded-lg"
                            >
                                Ver oferta
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}