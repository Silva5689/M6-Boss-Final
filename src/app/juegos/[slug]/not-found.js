import Link from "next/link";

export default function NotFound() {
    return (
        <div>
            <h2>Videojuego no encontrado</h2>
            <Link href="/juegos">Volver al catálogo</Link>
        </div>
    );
}