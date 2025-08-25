class emisorEvento {
  constructor() {
    this.eventos = {};
  }

  dispatchEvent(eventoDispatch, datos) {
    const callbacks = this.eventos[eventoDispatch];
    if (callbacks) {
      callbacks.forEach(callback => callback(datos));
    }
  }

  addEventListener(eventoListener, callback) {
    if (!this.eventos[eventoListener]) {
      this.eventos[eventoListener] = [];
    }
    this.eventos[eventoListener].push(callback);
  }
}


const emisor = new emisorEvento();

function saludar(data) {
  console.log(`Hola mi nombre es: ${data.nombre}`+' '+`${data.apellido}`);
}

emisor.addEventListener("saludo", saludar,);

emisor.dispatchEvent("saludo", {nombre: "Pedro", apellido: "Gutierrez"});
