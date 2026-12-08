import { NextResponse } from "next/server";
import { z } from "zod";

const esquema = z.object({
    precioOriginal: z.number().nonnegative(),
    precioActual: z.number().nonnegative(),
    presupuesto: z.number().positive()
});

export async function POST(request) {
    const body = await request.json().catch(() => null);
    const resultado = esquema.safeParse(body);

    if (!resultado.success) {
        return NextResponse.json(
            { error: "Datos incorrectos" },
            { status: 400 }
        );
    }

    const { precioOriginal, precioActual, presupuesto } = resultado.data;

    return NextResponse.json({
        ahorro: precioOriginal - precioActual,
        puedeComprar: presupuesto >= precioActual
    }, { status: 200 });
}