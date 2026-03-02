
// Librería para fechas
const dayjs = require('dayjs');

// Constantes (valores fijos)
const IVA = 0.21;
const DESCUENTO = 0.05;

// Datos del cliente
let nombreCliente = "juan perez";

// Lista de productos (array = tipo complejo)
let productos = ["manzanas", "pan integral", "vino", "frasco de miel frágil"];

// Precios
let subtotal = 120;
nombreCliente = nombreCliente.toUpperCase();
let contieneFragil = productos.includes("frasco de miel frágil");
if (subtotal > 100) {
    subtotal = subtotal - (subtotal * DESCUENTO);
}
let total = subtotal * (1 + IVA);
let fechaEntrega = dayjs().add(3, 'day').format('DD/MM/YYYY');
console.log(`
===== RESUMEN DEL PEDIDO =====

Cliente: ${nombreCliente}
Productos: ${productos.join(", ")}
¿Contiene producto frágil?: ${contieneFragil ? "Sí" : "No"}

Subtotal con descuento aplicado: ${subtotal.toFixed(2)}€
Total con IVA (21%): ${total.toFixed(2)}€

Fecha estimada de entrega: ${fechaEntrega}

==============================
`);
