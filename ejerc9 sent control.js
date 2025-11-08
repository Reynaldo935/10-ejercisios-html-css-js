const res9 = document.getElementById('result');
document.getElementById('runBtn').addEventListener('click', run9);
document.getElementById('clearBtn').addEventListener('click', () => { res9.textContent = 'Aquí aparecerán los factoriales.'; });

function factorial(n) {
  let f = 1;
  for (let i = 2; i <= n; i++) f *= i;
  return f;
}

function run9() {
  let out = '';
  for (let i = 1; i <= 5; i++) {
    out += `${i}! = ${factorial(i)}\n`;
  }
  const message = out + '\nComentario: factorial de n es producto de enteros de 1 a n.';
  alert(message); // Usando alert para mostrar el resultado
  res9.textContent = message; // Opcional: también mostrar en el elemento
}