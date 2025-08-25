function compresion(texto) {
  if (texto.length === 0) return "";

  let resultado = "";
  let contador = 1;

  for (let i = 1; i < texto.length; i++) {
    if (texto[i] === texto[i - 1]) {
      contador++;
    } else {
      resultado += texto[i - 1] + contador;
      contador = 1;
    }
  }
  
  resultado += texto[texto.length - 1] + contador;

  return resultado;
}

//Codigo de prueba
console.log(compresion('aabcccccaaa'));