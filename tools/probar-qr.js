// Prueba lo que dice la web de cada tipo de código QR, en español y en inglés.
// Se ejecuta con: node tools/probar-qr.js
// g es sin avisos, a es ámbar y r es rojo. La tercera columna dice si lleva titular propio de QR.
const fs = require('fs');
const path = require('path');
const raiz = path.join(__dirname, '..');
const listas = JSON.parse(fs.readFileSync(path.join(raiz, 'listas', 'dominios.json'), 'utf8'));
const ia = JSON.parse(fs.readFileSync(path.join(raiz, 'listas', 'ia.json'), 'utf8'));
const CASOS = [
  ['g', 'QR: https://vimeo.com/1034567890/a1b2c3d4e5', true],
  ['g', 'QR: https://player.vimeo.com/video/1034567890?h=a1b2c3d4e5', true],
  ['g', 'Pistola de masaje\nCompatible con Apple y Android\n\nQR: https://vimeo.com/1034567890/a1b2c3d4e5', false],
  ['g', 'QR: https://www.youtube.com/watch?v=abc123', true],
  ['g', 'QR: https://www.samsung.com/es/support/', true],
  ['g', 'QR: WIFI:T:WPA;S:Casa Sunset;P:clave1234;;', true],
  ['g', 'QR: WIFI:T:nopass;S:Bar;;', true],
  ['g', 'QR: BEGIN:VCARD\nVERSION:3.0\nFN:Ana Perez\nTEL:+34600111222\nEMAIL:ana@empresa.com\nEND:VCARD', true],
  ['g', 'QR: 8412345678905', true],
  ['g', 'QR: BEGIN:VCARD\nVERSION:3.0\nFN:Ana Perez\nURL:https://vimeo.com/123456789\nEND:VCARD', true],
  ['g', 'QR: MECARD:N:Perez,Ana;TEL:600111222;;', true],
  ['a', 'QR: BEGIN:VCARD\nVERSION:3.0\nFN:Soporte Banco\nTEL:+34600123456\nEND:VCARD', true],
  ['a', 'QR: BEGIN:VCARD\nVERSION:3.0\nFN:Banco Santander\nTEL;TYPE=CELL:+34600123456\nEND:VCARD', true],
  ['a', 'QR: MECARD:N:Banco Santander;TEL:600123456;;', true],
  ['a', 'QR: BEGIN:VCARD\nVERSION:3.0\nFN:Ana Perez\nURL:https://fontaneriaperez.es\nEND:VCARD', false],
  ['r', 'QR: BEGIN:VCARD\nVERSION:3.0\nFN:Ana Perez\nTEL:+34807123456\nEND:VCARD', true],
  ['r', 'QR: BEGIN:VCARD\nVERSION:3.0\nFN:Banco Santander\nURL:https://santander-acceso.top/login\nEND:VCARD', false],
  ['r', 'QR: MECARD:N:Soporte;TEL:600123456;URL:https://santander-acceso.top/login;;', false],
  ['g', 'QR: tel:+34922123456', true],
  ['a', 'QR: https://paypal.me/juan/50', true],
  ['a', 'QR: https://revolut.me/juan', true],
  ['g', 'QR: https://www.telpark.com', true],
  ['a', 'QR: LPA:1$smdp.io$ABC-123', true],
  ['a', 'QR: FIDO:/1234567890', true],
  ['a', 'QR: openid4vp://?client_id=x', true],
  ['a', 'QR: upi://pay?pa=x@y&am=100', true],
  ['a', 'QR: market://details?id=com.x', true],
  ['g', 'QR: geo:28.4,-16.3', true],
  ['g', 'QR: BEGIN:VEVENT\nSUMMARY:Cena\nEND:VEVENT', true],
  ['a', 'QR: BEGIN:VEVENT\nSUMMARY:Premio\nURL:https://premio.top\nEND:VEVENT', true],
  ['r', 'QR: intent://x#Intent;scheme=http;end', true],
  ['a', 'QR: https://restaurantelaparada.com/carta', true],
  ['a', 'QR: https://qrco.de/bdAbCd', true],
  ['a', 'QR: https://bit.ly/3abcDE', true],
  ['a', 'QR: https://wa.me/34600111222', true],
  ['a', 'QR: SMSTO:25568:ALTA', true],
  ['a', 'QR: BCD\n002\n1\nSCT\n\nJuan Perez\nES9121000418450200051332\nEUR50', true],
  ['r', 'QR: tel:+34807123456', true],
  ['r', 'QR: bitcoin:1BoatSLRHtKNngkdXEeobR76b53LETtpyT?amount=0.1', true],
  ['r', 'QR: 2@Kd83jfLs9+aQpZ/x12mNbVcXzLkJhGf,Qw3rTy/UiOp+AsDf=,ZxCv12==', true],
  ['r', 'QR: tg://login?token=AQIDBAUGBwgJ', true],
  ['r', 'https://discord.com/ra/abcdef123456', false],
  ['r', 'QR: https://correos-entrega.top/pago', false],
  ['r', 'QR: https://dgt-multas.info/pagar', false],
  ['r', 'QR: http://185.22.10.4/login', false],
  ['r', 'QR: https://descargas-app.com/banco.apk', false],
  ['r', 'QR: https://vimeo.com@pago-seguro.top/x', false],
  ['r', 'QR: https://' + listas.d[0] + '/', false],
  ['r', 'QR: BEGIN:VCARD\nVERSION:3.0\nFN:Ana Perez\nURL:https://' + listas.d[0] + '/\nEND:VCARD', false],
  ['r', 'Vimeo\nCorreos. Pague la aduana de su paquete\n\nQR: https://entrega-paquete.top/x', false],
];
let mal = 0;
for (const f of ['index.html', 'en/index.html']) {
  const html = fs.readFileSync(path.join(raiz, f), 'utf8');
  const codigo = html.slice(html.indexOf('/*CORE*/'), html.indexOf('/*END*/'));
  const analizar = new Function('D', 'J', codigo + ';BAD=new Set(D);if(typeof iaListo==="function")IA=iaListo(J);return analyze')(listas.d, ia);
  for (const [v, t, h] of CASOS) {
    const r = analizar(t);
    if (r.v !== v || !!r.h !== h) { mal++; console.log('MAL', f, 'esperaba', v, h, 'y sale', r.v, r.h, '\n   ', t.replace(/\n/g, ' / '), '\n   ', r.reasons.map(x => x.t).join(' | ')); }
  }
}
console.log(mal ? mal + ' fallos' : 'Todo bien, ' + CASOS.length * 2 + ' pruebas');
process.exit(mal ? 1 : 0);
