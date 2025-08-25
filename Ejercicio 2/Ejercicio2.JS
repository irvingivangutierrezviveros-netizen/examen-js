function compararDatos(cadena1, cadena2) {
  let diferencias = 0;
  const cadenaCorta = Math.min(cadena1.length, cadena2.length);
  const cadenaLarga = Math.max(cadena1.length, cadena2.length);

  
  for (let i = 0; i < cadenaCorta; i++) {
    if (cadena1[i] !== cadena2[i]) {
      diferencias++;
    }
  }

  
  diferencias += cadenaLarga - cadenaCorta;

  return diferencias;
}

//Codigo de prueba
const dato1 = "hola";
const dato2 = "hola";
console.log("Diferencias:", compararDatos(dato1, dato2));

const dato3 = "sol";
const dato4= "tol";
console.log("Diferencias:", compararDatos(dato3,dato4));

const dato5 = "carro";
const dato6= "correr";
console.log("Diferencias:", compararDatos(dato5,dato6));

