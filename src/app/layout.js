import Link from "next/link";
import "./globals.css";

export default function RootLayout({ children }) {
    return (
        <html lang="es">
            <body>
                <nav className="flex gap-4 p-4">
                    <Link href="/">Inicio</Link>
                    <Link href="/juegos">Juegos</Link>
                </nav>
                {children}
            </body>
        </html>
    );
}