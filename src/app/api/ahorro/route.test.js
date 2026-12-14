import { describe, test, expect } from "vitest";
import { POST } from "./route";

function crearPeticion(datos) {
    return new Request("http://localhost/api/ahorro", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos)
    });
}

describe("API de ahorro", () => {

    test("Devuelve 200 si los datos son correctos", async () => {
        const respuesta = await POST(crearPeticion({
            precioOriginal: 60,
            precioActual: 40,
            presupuesto: 50
        }));

        const datos = await respuesta.json();

        expect(respuesta.status).toBe(200);
        expect(datos.ahorro).toBe(20);
        expect(datos.puedeComprar).toBe(true);
    });

    test("Devuelve 400 si el presupuesto es negativo", async () => {
        const respuesta = await POST(crearPeticion({
            precioOriginal: 60,
            precioActual: 40,
            presupuesto: -5
        }));

        expect(respuesta.status).toBe(400);
    });

    test("Devuelve 400 si el presupuesto es cero", async () => {
        const respuesta = await POST(crearPeticion({
            precioOriginal: 60,
            precioActual: 40,
            presupuesto: 0
        }));

        expect(respuesta.status).toBe(400);
    });

    test("Devuelve 400 si el precio actual supera al original", async () => {
        const respuesta = await POST(crearPeticion({
            precioOriginal: 40,
            precioActual: 60,
            presupuesto: 100
        }));

        expect(respuesta.status).toBe(400);
    });

    test("Devuelve 400 si falta el presupuesto", async () => {
        const respuesta = await POST(crearPeticion({
            precioOriginal: 60,
            precioActual: 40
        }));

        expect(respuesta.status).toBe(400);
    });

    test("Devuelve 400 si el JSON es incorrecto", async () => {
        const request = new Request("http://localhost/api/ahorro", {
            method: "POST",
            body: "{"
        });

        const respuesta = await POST(request);

        expect(respuesta.status).toBe(400);
    });

});