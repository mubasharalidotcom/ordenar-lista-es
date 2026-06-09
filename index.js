/**
 * Biblioteca para ordenar listas en español.
 * @param {string[]|string} input Lista de elementos (array o texto separado por saltos de línea).
 * @param {Object} opciones Opciones de ordenación.
 * @param {'az'|'za'|'num-asc'|'num-desc'|'longitud-asc'|'longitud-desc'|'aleatorio'} opciones.modo Modo de ordenación.
 * @param {boolean} [opciones.ignorarMayusculas=false] Ignorar mayúsculas/minúsculas.
 * @param {boolean} [opciones.eliminarDuplicados=false] Eliminar elementos repetidos.
 * @param {boolean} [opciones.eliminarEspacios=false] Eliminar espacios extra al inicio/final.
 * @param {boolean} [opciones.eliminarVacias=false] Eliminar líneas o elementos vacíos.
 * @returns {string[]} Lista ordenada.
 */
function ordenarLista(input, opciones = {}) {
  const {
    modo = 'az',
    ignorarMayusculas = false,
    eliminarDuplicados = false,
    eliminarEspacios = false,
    eliminarVacias = false
  } = opciones;

  let arr = Array.isArray(input) ? [...input] : input.split(/\r?\n/);

  // Procesamiento previo
  if (eliminarEspacios) {
    arr = arr.map(item => item.trim());
  }

  if (eliminarVacias) {
    arr = arr.filter(item => item !== '');
  }

  if (eliminarDuplicados) {
    arr = [...new Set(arr)];
  }

  // Ordenación
  switch (modo) {
    case 'az':
      arr.sort((a, b) => {
        const strA = ignorarMayusculas ? a.toLowerCase() : a;
        const strB = ignorarMayusculas ? b.toLowerCase() : b;
        return strA.localeCompare(strB, 'es', { sensitivity: 'accent' });
      });
      break;

    case 'za':
      arr.sort((a, b) => {
        const strA = ignorarMayusculas ? a.toLowerCase() : a;
        const strB = ignorarMayusculas ? b.toLowerCase() : b;
        return strB.localeCompare(strA, 'es', { sensitivity: 'accent' });
      });
      break;

    case 'num-asc':
      arr.sort((a, b) => {
        const numA = parseFloat(a) || 0;
        const numB = parseFloat(b) || 0;
        return numA - numB;
      });
      break;

    case 'num-desc':
      arr.sort((a, b) => {
        const numA = parseFloat(a) || 0;
        const numB = parseFloat(b) || 0;
        return numB - numA;
      });
      break;

    case 'longitud-asc':
      arr.sort((a, b) => a.length - b.length);
      break;

    case 'longitud-desc':
      arr.sort((a, b) => b.length - a.length);
      break;

    case 'aleatorio':
      // Algoritmo Fisher-Yates
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      break;
  }

  return arr;
}

module.exports = {
  ordenarLista
};
