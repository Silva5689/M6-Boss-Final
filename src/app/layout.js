import Link from "next/link";
import "./globals.css";

export const metadata = {
    title: "GameVault",
    description: "Ofertas de videojuegos"
};

export default function RootLayout({ children }) {
    return (
        <html lang="es">
            <body className="min-h-screen bg-fondo text-texto">
                <nav className="flex items-center justify-between bg-superficie p-4">
                    <Link href="/" className="text-2xl font-bold text-primario">
                        GameVault
                    </Link>

                    <div className="flex gap-6">
                        <Link href="/" className="hover:text-primario">
                            Inicio
                        </Link>

                        <Link href="/juegos" className="hover:text-primario">
                            Juegos
                        </Link>
                    </div>
                </nav>

                <main className="max-w-6xl mx-auto p-4">
                    {children}
                </main>
            </body>
        </html>
    );
}