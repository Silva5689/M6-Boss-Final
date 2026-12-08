'use client';

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";

const esquema = z.object({
    presupuesto: z.number().positive()
});

export default function CalculadoraAhorro({ precioOriginal, precioActual }) {
    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(esquema)
    });

    const mutation = useMutation({
        mutationFn: async (datos) => {
            const res = await fetch("/api/ahorro", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(datos)
            });

            if (!res.ok) {
                throw new Error("Error al calcular el ahorro");
            }

            return res.json();
        }
    });

    function calcular(datos) {
        mutation.mutate({
            precioOriginal,
            precioActual,
            presupuesto: datos.presupuesto
        });
    }

    return (
        <div className="p-4">
            <h2>Calculadora de ahorro</h2>

            <form onSubmit={handleSubmit(calcular)} noValidate>
                <label htmlFor="presupuesto">Tu presupuesto ($)</label>

                <input
                    id="presupuesto"
                    type="number"
                    step="0.01"
                    className="border p-2"
                    {...register("presupuesto", { valueAsNumber: true })}
                />

                {errors.presupuesto && (
                    <p>Introduce un presupuesto mayor que 0.</p>
                )}

                <button
                    className="border p-2"
                    disabled={mutation.isPending}
                >
                    {mutation.isPending ? "Calculando..." : "Calcular"}
                </button>
            </form>

            {mutation.isError && <p>Error al calcular</p>}

            {mutation.isSuccess && (
                <div>
                    <p>Ahorro: {mutation.data.ahorro.toFixed(2)} $</p>

                    <p>
                        {mutation.data.puedeComprar
                            ? "Puedes comprar este juego"
                            : "No tienes suficiente presupuesto"}
                    </p>
                </div>
            )}
        </div>
    );
}