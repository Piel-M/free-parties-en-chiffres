import {writeFileSync} from 'node:fs';
import {construireCsv} from './csv.js';

writeFileSync(new URL('../donnees/fetes.csv', import.meta.url), construireCsv());
console.log('donnees/fetes.csv est à jour.');
