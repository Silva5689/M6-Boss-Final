'use client';

export default function Error({ reset }) {
    return (
        <div>
            <h2>Error al cargar los videojuegos</h2>

            <button onClick={() => reset()}>
                Reintentar
            </button>
        </div>
    );
}