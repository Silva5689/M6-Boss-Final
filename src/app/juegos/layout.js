import Providers from "@/components/Providers";

export default function JuegosLayout({ children }) {
    return (
        <div className="p-4">
            <h2 className="text-xl font-bold">GameVault - Juegos</h2>

            <Providers>
                {children}
            </Providers>
        </div>
    );
}