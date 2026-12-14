import { NextResponse } from "next/server";
import { z } from "zod";
import { calcularAhorro, puedeComprar } from "../../../lib/ahorro";

const esquema = z.object({
    precioOriginal: z.number().nonnegative(),
    precioActual: z.number().nonnegative(),
    presupuesto: z.number().positive()
}).refine(
    datos => datos.precioActual <= datos.precioOriginal,
    { message: "El precio actual no puede superar al original" }
);

export async function POST(request) {
    const body = await request.json().catch(() => null);
    const resultado = esquema.safeParse(body);

    if (!resultado.success) {
        return NextResponse.json(
            {
                error: "Datos incorrectos",
                detalles: resultado.error.issues
            },
            { status: 400 }
        );
    }

    const { precioOriginal, precioActual, presupuesto } = resultado.data;

    return NextResponse.json({
        ahorro: calcularAhorro(precioOriginal, precioActual),
        puedeComprar: puedeComprar(presupuesto, precioActual)
    }, { status: 200 });
}