const res2 = document.getElementById('result');
document.getElementById('runBtn').addEventListener('click', run2);
document.getElementById('clearBtn').addEventListener('click', () => { res2.textContent = 'Aquí aparecerá si aprueba o reprueba.'; });

function isGrade(v) {
  if (v === null) return false;
  const s = v.toString().trim();
  if (s === '') return false;
  const n = Number(s);
  return !Number.isNaN(n) && isFinite(n) && n >= 0 && n <= 100;
}

function promptUntil(message, validator, errMsg) {
  while (true) {
    const val = prompt(message);
    if (validator(val)) return val;
    alert(errMsg);
  }
}

function run2() {
  // Pide cada calificación al usuario con validación (repite hasta que sea válida 0-100)
  const raw1 = promptUntil('Introduce calificación 1 (0-100):', isGrade, 'Error: ingresa un número válido entre 0 y 100. Intenta de nuevo.');
  const raw2 = promptUntil('Introduce calificación 2 (0-100):', isGrade, 'Error: ingresa un número válido entre 0 y 100. Intenta de nuevo.');
  const raw3 = promptUntil('Introduce calificación 3 (0-100):', isGrade, 'Error: ingresa un número válido entre 0 y 100. Intenta de nuevo.');

  const a = Number(raw1), b = Number(raw2), c = Number(raw3);
  const prom = (a + b + c) / 3;
  const estado = prom >= 60 ? 'APROBADO' : 'REPROBADO';
  const message = `Calificaciones: ${a}, ${b}, ${c}\nPromedio: ${prom.toFixed(2)} → ${estado}\n\nComentario: promedio >= 60 aprueba.`;
  alert(message); // Alert para mostrar el resultado final al usuario
  res2.textContent = message; // También mostrar en el div de la página
}