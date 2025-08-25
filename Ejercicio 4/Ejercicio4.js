Array.prototype.miReduce = function(callback, valorInicial) {
  let acumulador = valorInicial;
  let indiceInicio = 0;

  if (acumulador === undefined) {
    acumulador = this[0];
    indiceInicio = 1;
  }

  for (let i = indiceInicio; i < this.length; i++) {
    acumulador = callback(acumulador, this[i], i, this);
  }

  return acumulador;
};

const array = [1,2,3,4,5];
const callback = (valorInicial, acumulador) => {
acumulador+=valorInicial; return acumulador;
}
console.log(array.miReduce(callback)); 