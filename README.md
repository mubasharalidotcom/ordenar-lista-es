# ordenar-lista-es

Biblioteca de JavaScript ligera y sin dependencias para ordenar listas de texto en español (soporta orden alfabético con tildes y ñ, orden numérico, orden por longitud y aleatorización).

## Instalación

```bash
npm install ordenar-lista-es
```

## Uso rápido

```javascript
const { ordenarLista } = require('ordenar-lista-es');

const miLista = ['pera', 'manzana', 'área', 'ñoqui', 'kiwi'];

// Orden Alfabético A-Z (soporte español)
console.log(ordenarLista(miLista, { modo: 'az' })); 
// ["área", "kiwi", "manzana", "ñoqui", "pera"]

// Ordenar por longitud de palabra (de menor a mayor)
console.log(ordenarLista(miLista, { modo: 'longitud-asc' }));
```

## Demostración en vivo

Prueba esta herramienta directamente en la web:
👉 **[Ordenar Lista Online](https://ordenarlista.com)**

## Recursos y Herramientas Útiles

- 🔄 [Ordenar palabras desordenadas](https://ordenarlista.com/ordenar-palabras-en-desorden.html)
- 🔠 [Ordenar letras para formar palabras](https://ordenarlista.com/ordenar-letras-para-formar-palabras.html)
- 🎲 [Aleatorizar lista en línea](https://ordenarlista.com/aleatorizar-lista.html)
- 🔢 [Ordenar números de mayor a menor](https://ordenarlista.com/ordenar-de-mayor-a-menor.html)

## Licencia

ISC
