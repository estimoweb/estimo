// Prueba el detector en español con los mensajes de casos.json.
// Ojo, la IA ha aprendido con estos mismos mensajes, así que aquí acierta más que en la vida real.
// Sirve para ver que nada empeora, no para medir. Para ver solo las reglas: node tools/probar.js reglas
// Se ejecuta con: node tools/probar.js
// Un timo cuenta como detectado si sale en rojo o en ámbar.
// Un mensaje normal cuenta como falsa alarma si sale en rojo o en ámbar.
const fs = require('fs');
const path = require('path');
const raiz = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(raiz, 'index.html'), 'utf8');
const codigo = html.slice(html.indexOf('/*CORE*/'), html.indexOf('/*END*/'));
const listas = JSON.parse(fs.readFileSync(path.join(raiz, 'listas', 'dominios.json'), 'utf8'));
const ia = JSON.parse(fs.readFileSync(path.join(raiz, 'listas', 'ia.json'), 'utf8'));
const analizar = new Function('D', 'J', codigo + ';BAD=new Set(D);IA=iaListo(J);return analyze')(listas.d, process.argv[2] === 'reglas' ? null : ia);
const casos = JSON.parse(fs.readFileSync(path.join(__dirname, 'casos.json'), 'utf8'));

const total = {};
const fallos = [];
for (const c of casos) {
  const v = analizar(c.mensaje).v;
  const aviso = v !== 'g';
  const t = total[c.tanda] = total[c.tanda] || { timos: 0, detectados: 0, enRojo: 0, normales: 0, falsasAlarmas: 0, falsasEnRojo: 0 };
  if (c.tipo === 'timo') { t.timos++; if (v === 'r') t.enRojo++; if (aviso) t.detectados++; else fallos.push(c); }
  else { t.normales++; if (v === 'r') t.falsasEnRojo++; if (aviso) { t.falsasAlarmas++; fallos.push(c); } }
}
console.table(total);
for (const f of fallos) console.log((f.tipo === 'timo' ? 'SE ESCAPA   ' : 'FALSA ALARMA') + ' ' + f.mensaje);
