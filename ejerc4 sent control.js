const res4 = document.getElementById('result');
document.getElementById('runBtn').addEventListener('click', run4);
document.getElementById('clearBtn').addEventListener('click', () => { res4.textContent = 'Aquí aparecerá el salario calculado.'; });

function isNonNegNumber(v) {
  if (v === null) return false;
  const s = v.toString().trim();
  if (s === '') return false;
  const n = Number(s);
  return !Number.isNaN(n) && isFinite(n) && n >= 0;
}

function promptUntil(message, validator, errMsg) {
  while (true) {
    const val = prompt(message);
    if (validator(val)) return val;
    alert(errMsg);
  }
}

function run4() {
  // Pide al usuario las horas trabajadas con validación (repite hasta que sea número >=0)
  const raw = promptUntil('Introduce horas trabajadas (>= 0):', isNonNegNumber, 'Error: introduce un número válido >= 0. Intenta de nuevo.');

  const horas = Number(raw);
  const baseRate = 20, overtimeRate = 25;
  let salary, detalle;
  if (horas <= 40) {
    salary = horas * baseRate;
    detalle = `${horas} x $${baseRate}`;
  } else {
    salary = 40 * baseRate + (horas - 40) * overtimeRate;
    detalle = `40 x $${baseRate} + ${horas - 40} x $${overtimeRate}`;
  }

  const message = `Horas trabajadas: ${horas}\nSalario total: $${salary.toFixed(2)}\nDetalle: ${detalle}\n\nComentario: validación repetitiva hasta dato correcto.`;
  alert(message); // Alert para mostrar el resultado final al usuario
  res4.textContent = message; // También mostrar en el div de la página
}