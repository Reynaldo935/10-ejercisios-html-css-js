const res6 = document.getElementById('result');
document.getElementById('runBtn').addEventListener('click', run6);
document.getElementById('clearBtn').addEventListener('click', () => { res6.textContent = 'Aquí aparecerá la suma.'; });

function run6() {
  const pares = [];
  let sum = 0;
  for (let i = 2; i <= 100; i += 2) {
    pares.push(i);
    sum += i;
  }
  
  // Muestra la lista completa de números pares (2, 4, ..., 100)
  const listaPares = pares.join(', ');
  const message = `Números pares del 1 al 100: [${listaPares}]\n\nSuma total: ${sum}\n\nComentario: se suman 2 + 4 + ... + 100 = ${sum} (hay 50 números pares).`;
  alert(message); // Alert para mostrar el resultado completo al usuario
  res6.textContent = message; // También mostrar en el div de la página
}