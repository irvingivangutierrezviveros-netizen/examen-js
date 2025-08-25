function requestServicio() {
  return new Promise((resolve) => {
    const tiempo = Math.floor(Math.random() * 12000);

    setTimeout(() => {
      resolve("Nombre: Antony");
    }, tiempo);
  });
}

function timeoutServicio() {
  return new Promise((_, reject) => {
    setTimeout(() => {
      reject("El servicio no está disponible en 12 segundos");
    }, 12000);
  });
}

Promise.race([requestServicio(), timeoutServicio()])
  .then((respuesta) => {
    console.log(respuesta);
    console.log("Esta es la respuesta del servicio antes de 12 segundos");
  })
  .catch((error) => {
    console.error(error);
  });


  
