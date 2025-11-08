const res8 = document.getElementById('result');
document.getElementById('runBtn').addEventListener('click', run8);
document.getElementById('clearBtn').addEventListener('click', () => { 
  if (res8) res8.innerHTML = '<p>Aquí aparecerá la secuencia de la Conjetura de Ulam.</p>'; 
  else alert('Error: El div #result no existe en la página.'); 
});

// Verifica si el div existe al cargar
if (!res8) {
  console.error('Error: No se encontró el elemento #result en el HTML.');
  alert('Error: Agrega <div id="result"></div> a tu HTML para que funcione.');
}

function isPositiveInteger(v) {
  if (v === null) return false;
  const s = v.toString().trim();
  if (s === '') return false;
  const n = Number(s);
  return Number.isInteger(n) && n > 0;
}

function promptUntil(message, validator, errMsg) {
  while (true) {
    const val = prompt(message);
    if (validator(val)) return val;
    alert(errMsg);
  }
}

function run8() {
  // Verifica si el div existe antes de proceder
  if (!res8) {
    alert('Error: El div #result no existe. No se puede mostrar la secuencia en la página.');
    return;
  }

  // Pide al usuario un entero positivo inicial con validación (repite hasta que sea entero >0)
  const raw = promptUntil('Introduce un entero positivo inicial para la Conjetura de Ulam (ej: 26):', isPositiveInteger, 'Error: introduce un entero positivo mayor que 0. Intenta de nuevo.');
  let num = Number(raw);
  
  // Genera la secuencia de la Conjetura de Ulam (Collatz)
  const secuencia = [num]; // Empieza con el número inicial
  while (num !== 1) {
    if (num % 2 === 0) {
      num = num / 2; // Par: divide por 2
    } else {
      num = (num * 3) + 1; // Impar: 3n + 1
    }
    secuencia.push(Math.floor(num)); // Agrega el siguiente (floor por si acaso, aunque debería ser entero)
  }
  
  // Crea HTML para mostrar la secuencia como una lista numerada (visible en la página)
  let secuenciaHTML = `
    <div style="font-family: Arial, sans-serif; margin: 10px 0; padding: 10px; border: 2px solid #333; background: #f9f9f9; max-width: 400px;">
      <h4 style="margin: 0 0 10px 0; color: #333; text-align: center;">Secuencia de la Conjetura de Ulam (iniciando en ${secuencia[0]})</h4>
      <ol style="margin: 0; padding-left: 20px; font-size: 14px; line-height: 1.5;">
  `;
  
  let textoSecuencia = `Secuencia empezando en ${secuencia[0]}:\n`;
  
  secuencia.forEach((valor, index) => {
    const esPar = valor % 2 === 0;
    const color = esPar ? '#4CAF50' : '#FF9800'; // Verde para pares (división), naranja para impares (3n+1)
    secuenciaHTML += `<li style="color: ${color}; font-weight: bold; margin-bottom: 5px;">${valor}</li>`;
    textoSecuencia += `${valor} → `;
  });
  
  secuenciaHTML += `
      </ol>
      <p style="margin: 10px 0 0 0; font-size: 12px; color: #666; text-align: center;">
        Longitud de la secuencia: ${secuencia.length} números. Llega a 1 según la conjetura.
      </p>
    </div>
  `;
  
  // Mensaje textual para alert (con flechas para mostrar el flujo)
  textoSecuencia = textoSecuencia.slice(0, -3); // Quita la última " → "
  const message = textoSecuencia + '\n\nComentario: Secuencia generada hasta llegar a 1. Validación hasta entero positivo correcto.';
  
  // Muestra la secuencia formateada en HTML en el div (simulando "presentar en pantalla")
  res8.innerHTML = secuenciaHTML;
  
  // Alert con versión textual para notificación inmediata
  alert(message);
}