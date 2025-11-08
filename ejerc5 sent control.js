const res5 = document.getElementById('result');
document.getElementById('runBtn').addEventListener('click', run5);
document.getElementById('clearBtn').addEventListener('click', () => { res5.textContent = 'Aquí aparecerá la lista y la suma final.'; });

function isInteger(v) {
  if (v === null) return false;
  const s = v.toString().trim();
  if (s === '') return false;
  const n = Number(s);
  return Number.isInteger(n);
}

function promptUntil(message, validator, errMsg) {
  while (true) {
    const val = prompt(message);
    if (validator(val)) return val;
    alert(errMsg);
  }
}

function run5() {
  const positivos = [];
  let intentos = 0; // Para contar intentos totales, opcional para depuración

  // Bucle hasta recolectar exactamente 5 enteros positivos
  while (positivos.length < 5) {
    const raw = promptUntil(`Introduce número entero positivo (${positivos.length + 1}/5):`, isInteger, 'Error: debes introducir un número entero. Intenta de nuevo.');
    const n = Number(raw);
    
    if (n <= 0) {
      alert('Error: solo se aceptan enteros POSITIVOS (mayor que 0). Este no cuenta, intenta de nuevo.');
      intentos++; // Cuenta como intento descartado
      continue; // No lo agrega, repite para el mismo slot
    }
    
    positivos.push(n);
    intentos++;
    
    // Actualiza progreso en el div (muestra lista parcial y suma)
    const sumaParcial = positivos.reduce((a, b) => a + b, 0);
    const partialMessage = `Progreso (${positivos.length}/5 números válidos recolectados):\nNúmeros: [${positivos.join(', ')}]\nSuma parcial: ${sumaParcial}\n\nIntentos totales: ${intentos}`;
    res5.textContent = partialMessage;
  }

  // Al recolectar 5, calcula suma final
  const suma = positivos.reduce((a, b) => a + b, 0);
  const message = `¡Completado! (5 números positivos recolectados)\nNúmeros: [${positivos.join(', ')}]\nSuma total: ${suma}\n\nComentario: se descartaron negativos, ceros y no enteros.`;
  alert(message); // Alert para mostrar el resultado final al usuario
  res5.textContent = message; // Actualiza final en el div de la página
}