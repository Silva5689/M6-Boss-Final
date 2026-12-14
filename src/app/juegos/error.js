'use client';

export default function Error({ error, reset }) {
    return (
        <div className="bg-superficie p-8 rounded-xl text-center">
            <h2 className="text-2xl font-bold text-red-400">
                Error al cargar los videojuegos
            </h2>

            <p className="text-secundario mt-4">
                No se han podido obtener los datos.
            </p>

            {error.digest && (
                <p className="text-secundario mt-2">
                    Referencia: {error.digest}
                </p>
            )}

            <button
                onClick={() => reset()}
                className="bg-primario text-fondo font-bold px-6 py-3 rounded-lg mt-6 cursor-pointer"
            >
                Reintentar
            </button>
        </div>
    );
}