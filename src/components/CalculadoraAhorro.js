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
        <div className="mt-8 border-t border-secundario pt-6">
            <h2 className="text-xl font-bold mb-4">
                Calculadora de ahorro
            </h2>

            <form
                onSubmit={handleSubmit(calcular)}
                noValidate
                className="flex flex-col gap-4"
            >
                <label htmlFor="presupuesto">
                    Tu presupuesto ($)
                </label>

                <input
                    id="presupuesto"
                    type="number"
                    step="0.01"
                    className="bg-fondo border border-secundario p-3 rounded-lg"
                    {...register("presupuesto", { valueAsNumber: true })}
                />

                {errors.presupuesto && (
                    <p className="text-red-400">
                        Introduce un presupuesto mayor que 0.
                    </p>
                )}

                <button
                    className="bg-primario text-fondo font-bold p-3 rounded-lg
                    disabled:opacity-50 cursor-pointer"
                    disabled={mutation.isPending}
                >
                    {mutation.isPending ? "Calculando..." : "Calcular"}
                </button>
            </form>

            {mutation.isError && (
                <p className="text-red-400 mt-4">
                    Error al calcular
                </p>
            )}

            {mutation.isSuccess && (
                <div className="bg-fondo p-4 rounded-lg mt-4">
                    <p className="text-oferta text-xl font-bold">
                        Ahorro: {mutation.data.ahorro.toFixed(2)} $
                    </p>

                    <p className="mt-2">
                        {mutation.data.puedeComprar
                            ? "Puedes comprar este juego"
                            : "No tienes suficiente presupuesto"}
                    </p>
                </div>
            )}
        </div>
    );
}