// CICLI IN JS
// Un ciclo, nello sviluppo software, è una struttura che permette di RIPETERE l'esecuzione di un po'
// di righe di codice un numero determinato/indeterminato di volte.
// Si usano molto spesso e servono a rendere il codice più pulito ed essere sicuri di portare a completamento
// determinate tipologie di operazioni.

// Ci sono DUE famiglie di cicli nello sviluppo software:
// a) i cicli che NON conoscono a priori il numero di iterazioni necessarie per completare il task (es. while)
// b) i cicli che CONOSCONO a priori il numero di iterazioni necessarie per completare il task (es. for)

// CICLO WHILE
// while significa "finchè", "mentre", "durante"
// while è il più famoso esponente della famiglia a) dei cicli elencati sopra

// ESEMPIO: lancio un dado finchè non esce 6!

// problema di fondo: come faccio in JS a simulare un lancio di un dado? dobbiamo estrarre un numero da 1-6

const random = Math.random() // restituisce un numero casuale DECIMALE tra 0 e 1
console.log('NUMERO CASUALE TRA 0 e 1', random)

// figo! ma come ottengo un numero tra 1 e 6, visto che devo simulare il lancio di un dado
const da1a6decimali = Math.random() * 6 // 0.0000001 * 6 -> 0.0000006 | 0.9999999 * 6 = 5.999994

// Math.ceil() arrotonda per ECCESSO, Math.floor() arrotonda per DIFETTO, Math.round() arrotonda al più vicino
const da1a6 = Math.ceil(Math.random() * 6) // 1 - 6
console.log('NUMERO CASUALE TRA 1 e 6', da1a6)
