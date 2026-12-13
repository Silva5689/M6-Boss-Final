export function calcularAhorro(precioOriginal, precioActual) {
    return precioOriginal - precioActual;
}

export function puedeComprar(presupuesto, precioActual) {
    return presupuesto >= precioActual;
}