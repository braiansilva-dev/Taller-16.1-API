const API_URL = 'https://uy.dolarapi.com/v1/cotizaciones/usd';

const venta = document.getElementById('venta');
const compra = document.getElementById('compra');
const fecha = document.getElementById('fecha');
const estado = document.getElementById('estado');
const btnActualizar = document.getElementById('btnActualizar');

const pesosInput = document.getElementById('pesos');
const dolarInput = document.getElementById('dolar');
const convertirPesosBtn = document.getElementById('convertirPesosBtn');
const convertirDolarBtn = document.getElementById('convertirDolarBtn');
const resultadoPesos = document.getElementById('resultadoPesos');
const resultadoDolar = document.getElementById('resultadoDolar');

let cotizacionVenta = null;

function obtenerCotizacion() {
  estado.innerText = 'Estado: cargando...';

  fetch(API_URL)
    .then(respuesta => {
      if (!respuesta.ok) throw new Error('HTTP error: ' + respuesta.status);
      return respuesta.json();
    })
    .then(datos => {
      compra.innerText = datos.compra || '-';
      venta.innerText = datos.venta || '-';
      fecha.innerText = datos.fechaActualizacion || '-';
      cotizacionVenta = Number(datos.venta);
      estado.innerText = 'Estado: cotización cargada correctamente';
    })
    .catch(error => {
      console.error('Error al obtener la cotización:', error);
      estado.innerText = 'Estado: error al cargar (ver consola)';
      compra.innerText = '—';
      venta.innerText = '—';
      fecha.innerText = '—';
      cotizacionVenta = null;
    });
}

// Convertir pesos a dólares
function convertirPesosADolares() {
  const pesos = Number(pesosInput.value);

  if (!pesos || pesos <= 0) {
    resultadoPesos.innerText = 'Ingresa un monto válido.';
    return;
  }
  if (!cotizacionVenta) {
    resultadoPesos.innerText = 'Primero actualiza la cotización.';
    return;
  }

  const dolares = pesos / cotizacionVenta;
  resultadoPesos.innerText = `${pesos} UYU = ${dolares.toFixed(2)} USD`;
}

// Convertir dólares a pesos
function convertirDolaresAPesos() {
  const dolares = Number(dolarInput.value);

  if (!dolares || dolares <= 0) {
    resultadoDolar.innerText = 'Ingresa un monto válido.';
    return;
  }
  if (!cotizacionVenta) {
    resultadoDolar.innerText = 'Primero actualiza la cotización.';
    return;
  }

  const pesosUYU = dolares * cotizacionVenta;
  resultadoDolar.innerText = `${dolares} USD = ${pesosUYU.toFixed(2)} UYU`;
}

btnActualizar.addEventListener('click', obtenerCotizacion);
convertirPesosBtn.addEventListener('click', convertirPesosADolares);
convertirDolarBtn.addEventListener('click', convertirDolaresAPesos);

obtenerCotizacion();
