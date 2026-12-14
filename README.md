# Misión 6 - Boss Final: Next.js

## Descripción

He decidido recuperar mi proyecto de ofertas de videojuegos de las misiones M2 y M3, pero esta vez utilizando Next.js 16.

GameVault es una aplicación que permite consultar videojuegos en oferta mediante la API pública CheapShark, acceder a los detalles de cada videojuego y calcular cuánto dinero podemos ahorrar y si podemos comprarlo con nuestro presupuesto.

El objetivo de esta misión es integrar los conocimientos de las misiones anteriores utilizando Server Components, Client Components, rutas dinámicas y una API propia.

## Lenguajes y tecnologías utilizados

- HTML, CSS, JavaScript y JSX
- React 19
- Next.js 16
- Tailwind CSS v4
- React Hook Form
- Zod
- TanStack Query v5
- API pública CheapShark

## Funcionalidades

- **App Router:** navegación entre la página principal, el catálogo y el detalle de cada videojuego.
- **Layouts anidados:** estructura general de la aplicación y estructura compartida para las páginas de videojuegos.
- **Rutas dinámicas:** utilización de `[slug]` para acceder a cada oferta mediante su identificador.
- **Server Components:** consulta de las ofertas de CheapShark desde el servidor.
- **Client Components:** formulario interactivo para calcular el ahorro.
- **Route Handler:** API propia en `/api/ahorro` que recibe los datos mediante POST y devuelve el resultado del cálculo.
- **Validación:** utilización de React Hook Form y Zod, con validaciones tanto en el cliente como en el servidor.
- **TanStack Query:** gestión de la petición POST mediante `useMutation` y de sus estados de carga, error y éxito.
- **Gestión de errores:** utilización de `error.js`, `loading.js`, `not-found.js` y `notFound()`.
- **Responsive:** catálogo adaptable a diferentes tamaños de pantalla mediante Grid y Flexbox.
- **Sistema de diseño:** tokens personalizados mediante `@theme`.
- **Ofertas:** visualización de imágenes, precios originales, precios actuales y porcentajes de descuento, con acceso a la tienda correspondiente mediante CheapShark.

## Cómo ejecutar el proyecto

Instalar las dependencias con `npm install`.

Iniciar la aplicación con `npm run dev`.

La aplicación estará disponible en `http://localhost:3000`.

Para comprobar el código podemos utilizar `npm run lint` y para generar la compilación de producción `npm run build`.

No es necesario utilizar JSON Server, ya que Next.js permite crear nuestra propia API dentro del proyecto.

## Tests con Vitest

He utilizado Vitest para comprobar el funcionamiento de los cálculos que realiza nuestra API y las validaciones del Route Handler.

He separado las funciones `calcularAhorro` y `puedeComprar` en el archivo `src/lib/ahorro.js` y he creado el archivo `ahorro.test.js` en la misma carpeta.

He realizado ocho pruebas sobre estas funciones:

- Calcular el ahorro de un videojuego.
- Calcular el ahorro cuando no existe descuento.
- Calcular el ahorro con decimales.
- Calcular el ahorro de un videojuego gratuito.
- Comprobar si el presupuesto es suficiente.
- Comprobar si el presupuesto es insuficiente.
- Comprobar si el presupuesto coincide exactamente con el precio del videojuego.
- Comprobar un presupuesto insuficiente con decimales.

También he creado el archivo `src/app/api/ahorro/route.test.js` para comprobar el funcionamiento del Route Handler mediante seis pruebas adicionales:

- Comprobar que devuelve un código 200 y los resultados correctos cuando los datos son válidos.
- Comprobar que devuelve un código 400 si el presupuesto es negativo.
- Comprobar que devuelve un código 400 si el presupuesto es cero.
- Comprobar que devuelve un código 400 si el precio actual supera al original.
- Comprobar que devuelve un código 400 si falta el presupuesto.
- Comprobar que devuelve un código 400 si el JSON es incorrecto.

Para realizar estas comprobaciones he utilizado `describe`, `test`, `expect`, `toBe` y `toBeCloseTo`. Este último permite comparar números decimales teniendo en cuenta los problemas de precisión.

Los tests se ejecutan mediante `npm test`.

**Resultado: 14 de 14 tests superados correctamente.**

## Uso de IA

He utilizado ChatGPT como herramienta de apoyo durante el desarrollo de esta misión. Me ha ayudado a entender los conceptos nuevos de Next.js, organizar la estructura del proyecto, generar fragmentos de código y resolver errores.

He ido incorporando el código manualmente y estudiando cada archivo mediante explicaciones y preguntas de comprobación antes de continuar con las siguientes funcionalidades.

### Prompt 1

"Yo creé un JSON server para hacerlo de post y todo eso. ¿Con esta cómo hacemos? ¿Lo creamos o qué?"

### Resultado 1

ChatGPT me explicó que Next.js permite crear un backend dentro de la propia aplicación mediante Route Handlers.

A partir de esta explicación, creé el endpoint `/api/ahorro` utilizando un archivo `route.js`, sin necesidad de instalar JSON Server.

También incorporé validaciones con Zod en el servidor para evitar que se puedan enviar datos incorrectos directamente a la API sin pasar por el formulario.

### Prompt 2

"Esto me está dando error"

### Resultado 2

Durante el desarrollo encontramos un error al consultar las ofertas de CheapShark. La compilación fallaba durante la generación estática del catálogo.

Primero añadimos `cache: "no-store"` para realizar la consulta durante las peticiones en lugar de depender de la consulta durante la compilación.

Sin embargo, seguía apareciendo un error al acceder al catálogo. ChatGPT revisó el repositorio y propuso añadir las cabeceras `User-Agent` y `Accept` a las peticiones HTTP.

Después de incorporar estos cambios comprobé que los videojuegos volvían a aparecer en el catálogo.

## Autopsia

### Decisión 1: Utilizar layouts anidados y rutas dinámicas

He decidido crear un layout principal para compartir la navegación entre todas las páginas y otro layout dentro de juegos para compartir la estructura del catálogo y los detalles.

La ruta dinámica `[slug]` permite mostrar diferentes ofertas utilizando una única página. El identificador de cada oferta se obtiene mediante `params` y se utiliza para consultar CheapShark.

### Decisión 2: Separar Server Components y Client Components

He mantenido las páginas y los layouts como Server Components, ya que no necesitan gestionar estados ni eventos propios.

La calculadora de ahorro es un Client Component porque utiliza React Hook Form, TanStack Query y eventos del formulario.

Así no necesito convertir toda la página de detalle en un componente de cliente para añadir una funcionalidad interactiva.

### Decisión 3: Crear una API propia

En lugar de utilizar JSON Server como en la M4, he creado un Route Handler que recibe los precios y el presupuesto mediante una petición POST.

El servidor valida los datos mediante Zod y devuelve un código 400 si son incorrectos. Si son válidos, calcula el ahorro y comprueba si el presupuesto permite comprar el videojuego, devolviendo un código 200.

No necesito una base de datos porque esta funcionalidad solamente realiza cálculos y no almacena información.

### Decisión 4: Utilizar TanStack Query

He utilizado `useMutation` para realizar la petición POST desde la calculadora.

Esto me permite gestionar los estados de carga, error y éxito sin necesidad de crear estados adicionales mediante `useState`.

También he creado un componente `Providers` para configurar TanStack Query. Inicialmente lo había colocado en el layout de juegos, pero he decidido moverlo a la página de detalle para que solamente envuelva la calculadora de ahorro, ya que es el único componente que necesita utilizar TanStack Query.

De esta forma evito cargar el Provider en el catálogo cuando no es necesario.

### Decisión 5: Gestionar los errores y la carga

He creado los archivos `loading.js` y `error.js` dentro de juegos para gestionar la espera y las excepciones tanto del catálogo como de los detalles.

También he utilizado `notFound()` para mostrar una interfaz diferente cuando se recibe un código 404 o no existe la información del videojuego.

He colocado la comprobación del código 404 antes de comprobar `res.ok` para evitar que se trate como un error genérico.

También he mejorado el diseño de las pantallas de carga, error y videojuegos no encontrados utilizando Tailwind CSS y los tokens de color del proyecto, para mantener un diseño coherente con el resto de la aplicación.

### Decisión 6: Sistema de diseño y responsive

He reutilizado los conocimientos de la M5 para crear tokens de color mediante `@theme`.

El catálogo utiliza Grid con una columna en móvil, dos desde el breakpoint `md` y tres desde `lg`, siguiendo un diseño mobile-first.

También he aprovechado las imágenes y los porcentajes de descuento que proporciona CheapShark para mejorar las tarjetas sin realizar peticiones adicionales a la API.

### Decisión 7: Separar la lógica y realizar tests

He decidido separar las funciones que calculan el ahorro y comprueban el presupuesto en un archivo independiente para poder comprobar su funcionamiento mediante Vitest.

Además de comprobar estas funciones, he añadido pruebas sobre el Route Handler para verificar que las validaciones de Zod funcionan correctamente y que la API devuelve los códigos HTTP correspondientes.

De esta forma puedo comprobar tanto los cálculos como las validaciones del servidor sin necesidad de iniciar la aplicación.