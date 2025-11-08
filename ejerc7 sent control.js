const res7 = document.getElementById('result');
document.getElementById('runBtn').addEventListener('click', run7);
document.getElementById('clearBtn').addEventListener('click', () => { 
  if (res7) res7.innerHTML = '<p>Aquí aparecerá la tabla de multiplicar.</p>'; 
  else alert('Error: El div #result no existe en la página.'); 
});

// Verifica si el div existe al cargar
if (!res7) {
  console.error('Error: No se encontró el elemento #result en el HTML.');
  alert('Error: Agrega <div id="result"></div> a tu HTML para que funcione.');
}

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

function run7() {
  // Verifica si el div existe antes de proceder
  if (!res7) {
    alert('Error: El div #result no existe. No se puede mostrar la tabla en la página.');
    return;
  }

  // Pide al usuario un número entero con validación (repite hasta que sea entero válido)
  const raw = promptUntil('Introduce un número entero para generar su tabla de multiplicar (ej: 1-12):', isInteger, 'Error: introduce un número entero válido. Intenta de nuevo.');
  const n = Number(raw);
  
  // Genera la tabla de multiplicar (1 a 12) con HTML mejorado para visibilidad
  let tablaHTML = `
    <div style="font-family: Arial, sans-serif; margin: 10px 0; padding: 10px; border: 2px solid #333; background: #f9f9f9; max-width: 300px;">
      <h4 style="margin: 0 0 10px 0; color: #333; text-align: center;">Tabla de multiplicar del ${n}</h4>
      <table style="border-collapse: collapse; width: 100%; font-size: 14px;">
        <thead>
          <tr style="background: #e0e0e0;">
            <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">${n} ×</th>
            <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">=</th>
          </tr>
        </thead>
        <tbody>
  `;
  
  let textoTabla = `Tabla del ${n}:\n`;
  
  for (let i = 1; i <= 12; i++) {
    const resultado = n * i;
    tablaHTML += `
      <tr style="background: ${i % 2 === 0 ? '#f5f5f5' : 'white'};">
        <td style="border: 1px solid #ddd; padding: 8px;">${i}</td>
        <td style="border: 1px solid #ddd; padding: 8px; font-weight: bold;">${resultado}</td>
      </tr>
    `;
    textoTabla += `${n} × ${i} = ${resultado}\n`;
  }
  
  tablaHTML += `
        </tbody>
      </table>
      <p style="margin: 10px 0 0 0; font-size: 12px; color: #666; text-align: center;">
        Comentario: Tabla generada del 1 al 12. Validación hasta entero correcto.
      </p>
    </div>
  `;
  
  // Mensaje textual para alert (opcional, para notificación inmediata)
  const message = textoTabla + '\n\nComentario: tabla generada del 1 al 12. Validación hasta entero correcto.';
  
  // Muestra la tabla formateada en HTML en el div (ahora con estilos para asegurar visibilidad)
  res7.innerHTML = tablaHTML;
  
  // Opcional: Alert con versión textual
  alert(message);
  
  // OPCIÓN ALTERNATIVA: Si quieres usar document.write (abre una nueva ventana para no romper la página actual)
  // const nuevaVentana = window.open('', '_blank', 'width=400,height=600');
  // nuevaVentana.document.write(`<html><head><title>Tabla del ${n}</title></head><body>${tablaHTML}</body></html>`);
  // nuevaVentana.document.close();
}