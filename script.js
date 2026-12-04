let totGatti = 44;
let gattiInFila = 6;

let gattiSenzaFila = totGatti % gattiInFila;

let fileDiGatti = Math.floor(totGatti / gattiInFila);

let gattiMancanti = gattiInFila - gattiSenzaFila;

console.log(gattiSenzaFila);
console.log(fileDiGatti);
console.log(gattiMancanti);

console.log(`Ci sono ${fileDiGatti} file di gatti e ne mancano ${gattiMancanti} per una nuova fila, con un avanzo di ${gattiSenzaFila}.`);