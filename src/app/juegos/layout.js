export default function JuegosLayout({ children }) {
    return (
        <div className="p-4">
            <p className="text-xl font-bold mb-4">
                GameVault - Juegos
            </p>

            {children}
        </div>
    );
}