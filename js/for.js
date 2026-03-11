// CICLI IN JS
// Un ciclo, nello sviluppo software, è una struttura che permette di RIPETERE l'esecuzione di un po'
// di righe di codice un numero determinato/indeterminato di volte.
// Si usano molto spesso e servono a rendere il codice più pulito ed essere sicuri di portare a completamento
// determinate tipologie di operazioni.

// Ci sono DUE famiglie di cicli nello sviluppo software:
// a) i cicli che NON conoscono a priori il numero di iterazioni necessarie per completare il task (es. while)
// b) i cicli che CONOSCONO a priori il numero di iterazioni necessarie per completare il task (es. for)

// CICLO FOR
// Un ciclo for è un blocco di codice che viene ri-eseguito un numero PRE-FISSATO di volte!
// Il numero di volte lo decidete voi e dipende dal numero di iterazioni desiderato.

// for(creazioneContatore; verificaContatore; incrementoContatore)
for (let i = 0; i < 10; i++) {
  // qui ci va il codice da ripetere
  console.log('SONO NEL CICLO FOR', i)
  // quando il codice del ciclo for termina, viene INCREMENTATA la i a seconda di cosa avete messo nella
  // terza parte del for -> i++ vuol dire che i si INCREMENTA di UNO
}

// 1) si crea il contatore i che solitamente parte da 0
// 2) il ciclo for verifica che i sia minore di es. 5, se questa comparazione torna TRUE si entra nel for
// 3) al raggiungimento della graffa finale, i viene incrementato di 1 ("i++")
// 4) viene riferificato se i è ancora più piccolo di 5, se torna TRUE si ri-esegue il for
// 5) ...
// 6) quando i era 4 e viene incrementata a 5, la condizione i < 5 tornerà FALSE -> il ciclo si ferma
