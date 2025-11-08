const res10 = document.getElementById('result');
document.getElementById('runBtn').addEventListener('click', run10);
document.getElementById('clearBtn').addEventListener('click', () => { res10.textContent = 'Aquí aparecerá la lista de Fibonacci.'; });

function generateFibonacci(n) {
  const arr = [];
  if (n <= 0) return arr;
  arr.push(0);
  if (n === 1) return arr;
  arr.push(1);
  for (let i = 2; i < n; i++) {
    arr.push(arr[i - 1] + arr[i - 2]);
  }
  return arr;
}

function run10() {
  const arr = generateFibonacci(50);
  const message = `Primeros 50 términos de Fibonacci (0-based):\n[${arr.join(', ')}]\n\nComentario: cada término es la suma de los dos anteriores.`;
  alert(message); // Usando alert para mostrar el resultado
  res10.textContent = message; // Opcional: también mostrar en el elemento
}