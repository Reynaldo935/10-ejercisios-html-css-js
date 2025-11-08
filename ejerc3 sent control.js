const res3 = document.getElementById('result');
document.getElementById('runBtn').addEventListener('click', run3);
document.getElementById('clearBtn').addEventListener('click', () => { res3.textContent = 'Aquí aparecerá el desglose del total.'; });

function isPositiveInteger(v) {
  if (v === null) return false;
  const s = v.toString().trim();
  if (s === '') return false;
  const n = Number(s);
  return Number.isInteger(n) && n > 0;
}

function isPositiveNumber(v) {
  if (v === null) return false;
  const s = v.toString().trim();
  if (s === '') return false;
  const n = Number(s);
  return !Number.isNaN(n) && isFinite(n) && n > 0;
}

function promptUntil(message, validator, errMsg) {
  while (true) {
    const val = prompt(message);
    if (validator(val)) return val;
    alert(errMsg);
  }
}

function run3() {
  // Pide al usuario el número de camisetas con validación (repite hasta que sea entero >0)
  const rawCount = promptUntil('Introduce número de camisetas (entero > 0):', isPositiveInteger, 'Error: introduce un entero positivo mayor que 0. Intenta de nuevo.');
  
  // Pide al usuario el precio por camiseta con validación (repite hasta que sea número >0)
  const rawPrice = promptUntil('Introduce precio por camiseta (> 0):', isPositiveNumber, 'Error: introduce un número mayor que 0. Intenta de nuevo.');

  const c = Number(rawCount), p = Number(rawPrice);
  const subtotal = c * p;
  const discountRate = c >= 12 ? 0.20 : 0.10;
  const discount = subtotal * discountRate;
  const total = subtotal - discount;

  const message = `Cantidad: ${c} camisetas\nPrecio unitario: $${p.toFixed(2)}\nSubtotal: $${subtotal.toFixed(2)}\nDescuento: $${discount.toFixed(2)} (${discountRate * 100}%)\nTotal a pagar: $${total.toFixed(2)}\n\nComentario: se ha validado entrada hasta obtener datos correctos.`;
  alert(message); // Alert para mostrar el resultado final al usuario
  res3.textContent = message; // También mostrar en el div de la página
}