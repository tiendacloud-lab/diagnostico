// Total que paga el cliente después de aplicar un cupón. El descuento nunca pasa del 50 %.
const TOPE = 50;

function totalConCupon(subtotal, porcentaje) {
  if (porcentaje < 0 || porcentaje > 100) throw new Error("porcentaje inválido");
  return subtotal - (subtotal * Math.min(porcentaje, TOPE)) / 100;
}

module.exports = { totalConCupon };
