// Liste les jours sans vidéo et les URL YouTube invalides.
import { readFile } from 'node:fs/promises';
import { getYoutubeId } from '../src/utils/youtube.js';
import { FIRST_DAY, LAST_DAY } from '../src/utils/dates.js';

const file = new URL('../src/data/calendar.json', import.meta.url);

let days;
try {
  ({ days } = JSON.parse(await readFile(file, 'utf8')));
} catch (error) {
  console.error(`❌ calendar.json est illisible : ${error.message}`);
  process.exit(1);
}

const missing = [];
const errors = [];
let valid = 0;

for (let day = FIRST_DAY; day <= LAST_DAY; day += 1) {
  const entries = days.filter((entry) => entry.day === day);
  if (entries.length > 1) errors.push(`Jour ${day} : présent ${entries.length} fois`);

  const video = entries[0]?.video ?? '';
  if (String(video).trim() === '') missing.push(day);
  else if (getYoutubeId(video)) valid += 1;
  else errors.push(`Jour ${day} : URL invalide → ${video}`);
}

console.log(`✅ Vidéos valides : ${valid} / ${LAST_DAY}`);
if (missing.length) console.log(`⏳ Jours sans vidéo : ${missing.join(', ')}`);
if (errors.length) {
  console.log('❌ À corriger :');
  errors.forEach((error) => console.log(`   - ${error}`));
  process.exitCode = 1;
}
