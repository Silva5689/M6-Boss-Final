import { describe, test, expect } from "vitest";
import { calcularAhorro, puedeComprar } from "./ahorro";

describe("Calcular ahorro", () => {

    test("Calcula el ahorro correctamente", () => {
        expect(calcularAhorro(60, 40)).toBe(20);
    });

    test("Calcula el ahorro sin descuento", () => {
        expect(calcularAhorro(60, 60)).toBe(0);
    });

    test("Calcula el ahorro con decimales", () => {
        expect(calcularAhorro(19.99, 9.98)).toBeCloseTo(10.01);
    });

    test("Calcula el ahorro de un juego gratuito", () => {
        expect(calcularAhorro(60, 0)).toBe(60);
    });

});

describe("Puede comprar", () => {

    test("Presupuesto suficiente", () => {
        expect(puedeComprar(50, 40)).toBe(true);
    });

    test("Presupuesto insuficiente", () => {
        expect(puedeComprar(20, 40)).toBe(false);
    });

    test("Presupuesto exacto", () => {
        expect(puedeComprar(40, 40)).toBe(true);
    });

    test("Presupuesto insuficiente con decimales", () => {
        expect(puedeComprar(39.98, 39.99)).toBe(false);
    });

});