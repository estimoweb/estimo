// "Copia limpia del DNI". Tapa todo el documento y deja ver solo los datos elegidos, con una marca que dice para quién es.
// Todo pasa en el móvil. La foto no se envía ni se guarda en ningún sitio.
(function () {
  const raiz = document.getElementById('dniLimpio');
  if (!raiz) return;
  const EN = (document.documentElement.lang || '').startsWith('en');
  const T = EN ? {
    t: 'Make a clean copy of your DNI', sub: 'It covers everything, your face included, and shows only the details they need. Who it is for is written across it. The photo never leaves your device.',
    p1: '1. What is it for?', quien: 'Who is asking for it?', ej: 'For example Endesa, Digi or Mar Azul Apartments',
    p2: '2. The photo of your DNI', sube: 'Take or choose the photo', sube2: 'Flat, with good light and all four corners in view',
    p3: '3. Which one is yours?', mod: {n4: 'Number at the top', n3: 'Number under the photo', otro: 'NIE, passport or older DNI'}, cara: 'It is the back',
    p4: '4. Put the dots on the corners', p4b: 'Drag each dot to a corner of the document. If it is sideways, rotate it.', girar: 'Rotate',
    p5: '5. This is what you send', campos: {num: 'DNI number', nom: 'Full name', nac: 'Date of birth', pais: 'Nationality', sexo: 'Sex', val: 'Expiry date', sop: 'Support number', dom: 'Address'},
    ver: 'Tap a detail to show it or cover it.', mano: 'Uncover a part by hand', manoOk: 'Done', manoAyuda: 'Drag a finger over what you want to show. Only that part is uncovered.', quita: 'Remove what I uncovered',
    otroAyuda: 'We don’t know where the details are on this document. Uncover them by hand.', atras: 'The back holds your parents’ names and the code lines. Only your address can be shown here, so use it only if they ask for your address.',
    vacio: n => 'We can’t see any text where this should be: ' + n + '. Check in step 3 that you chose your model, and in step 4 that the dots are on the corners.',
    bn: 'Black and white', baja: 'Save the copy', comp: 'Share', borra: 'Delete and start again',
    mira: 'Look at it before sending it. If anything shows that shouldn’t, move the dots.', falta: 'Write who is asking for it first. It goes in the mark.', nada: 'Everything is covered. Choose at least one detail.',
    duda: 'We couldn’t find the edges or the right way up. Put each dot on its corner before saving, and rotate the photo if it isn’t upright.', ojo: 'I’ve looked at the copy. My face isn’t showing, nor anything they didn’t ask for.', ojoFalta: 'Look at the copy first and tick the box above.',
    rechazo: 'If they turn it down, ask which detail is missing and uncover only that one.',
    avion: 'Don’t take our word for it. Open this page, turn on airplane mode and make the copy. It works just the same.',
    err: 'This photo can’t be read here. Use a JPG, PNG or WEBP. Convert iPhone HEIC photos to JPG first.', noSale: 'The copy could not be made. Try a smaller photo.',
    cab: 'PARTIAL COPY OF ID', solo: 'Only for', pie: 'Not valid for anything else. Covered details were not needed.', foto: 'PHOTO COVERED', firma: 'SIGNATURE COVERED', esq: ['Top left corner', 'Top right corner', 'Bottom right corner', 'Bottom left corner'], fich: 'id-copy-',
    usos: [
      ['casa', 'Hotel or holiday flat', ['nom', 'num', 'nac', 'pais', 'sexo'], 'Accommodation in Spain can’t demand a photo of your ID, the data protection agency has said so. It is better to give the details on their form. If you still want to send an image, this one shows only details the traveller register asks for. In person you can also show the official MiDNI app, valid like the card since April 2026.'],
      ['luz', 'Power, water or gas', ['nom', 'num'], ''],
      ['tel', 'Internet or mobile', ['nom', 'num'], 'To open a new line some companies may ask for the whole document. If so, do it on their official website or app, never on WhatsApp.'],
      ['paq', 'Parcel or pick-up', ['nom', 'num'], ''],
      ['piso', 'Renting a flat', ['nom', 'num'], 'Don’t send anything before you have seen the flat and know who you are dealing with. Asking for your ID in advance is typical of fake rentals.'],
      ['curro', 'Job', ['nom', 'num'], 'For a CV or an interview you don’t need to send it. Send it only once they are going to hire you.'],
      ['banco', 'Bank', ['nom', 'num'], 'A covered copy is no use here. Banks must by law identify you with the whole document. Do it only in the bank’s own app or at a branch, never from a link or a message.'],
      ['otro', 'Something else', ['nom', 'num'], '']]
  } : {
    t: 'Haz una copia limpia de tu DNI', sub: 'Tapa todo, también tu cara, y deja ver solo los datos que hacen falta. Encima va escrito para quién es. La foto no sale de tu móvil.',
    p1: '1. ¿Para qué es?', quien: '¿Quién te lo pide?', ej: 'Por ejemplo Endesa, Digi o Apartamentos Mar Azul',
    p2: '2. La foto de tu DNI', sube: 'Haz o elige la foto', sube2: 'Plano, con buena luz y que se vean las cuatro esquinas',
    p3: '3. ¿Cuál es el tuyo?', mod: {n4: 'El número está arriba', n3: 'El número está debajo de la foto', otro: 'NIE, pasaporte o DNI más antiguo'}, cara: 'Es la cara de atrás',
    p4: '4. Pon los puntos en las esquinas', p4b: 'Arrastra cada punto a una esquina del documento. Si está de lado, gíralo.', girar: 'Girar',
    p5: '5. Esto es lo que mandas', campos: {num: 'Número de DNI', nom: 'Nombre y apellidos', nac: 'Fecha de nacimiento', pais: 'Nacionalidad', sexo: 'Sexo', val: 'Fecha de validez', sop: 'Número de soporte', dom: 'Domicilio'},
    ver: 'Toca un dato para enseñarlo o taparlo.', mano: 'Destapar un trozo a mano', manoOk: 'Ya está', manoAyuda: 'Arrastra el dedo por encima de lo que quieras enseñar. Solo se destapa ese trozo.', quita: 'Quitar lo que destapé',
    otroAyuda: 'En este documento no sabemos dónde está cada dato. Destápalos tú a mano.', atras: 'Detrás están los nombres de tus padres y las líneas de código. Aquí solo se puede enseñar tu domicilio, así que úsala solo si te piden la dirección.',
    vacio: n => 'No se ve texto donde debería estar esto: ' + n + '. Mira en el paso 3 si es tu modelo y en el paso 4 si los puntos están en las esquinas.',
    bn: 'En blanco y negro', baja: 'Guardar la copia', comp: 'Compartir', borra: 'Borrar y empezar de nuevo',
    mira: 'Mírala antes de mandarla. Si se ve algo que no debe, mueve los puntos.', falta: 'Escribe antes quién te lo pide. Va en la marca.', nada: 'Está todo tapado. Elige al menos un dato.',
    duda: 'No encontramos bien los bordes o la foto no está derecha. Pon cada punto en su esquina antes de guardar, y gira la foto si hace falta.', ojo: 'He mirado la copia. No se ve mi cara ni nada que no me hayan pedido.', ojoFalta: 'Mira antes la copia y marca la casilla de arriba.',
    rechazo: 'Si te la rechazan, pregunta qué dato falta y destapa solo ese.',
    avion: 'No te fíes de nuestra palabra. Abre esta página, pon el modo avión y haz la copia. Funciona igual.',
    err: 'Esa foto no se puede leer aquí. Usa una JPG, PNG o WEBP. Las HEIC del iPhone, pásalas antes a JPG.', noSale: 'No se ha podido hacer la copia. Prueba con una foto más pequeña.',
    cab: 'COPIA PARCIAL DEL DOCUMENTO', solo: 'Solo para', pie: 'No vale para nada más. Lo tapado no hacía falta para este trámite.', foto: 'FOTO TAPADA', firma: 'FIRMA TAPADA', esq: ['Esquina de arriba a la izquierda', 'Esquina de arriba a la derecha', 'Esquina de abajo a la derecha', 'Esquina de abajo a la izquierda'], fich: 'copia-dni-',
    usos: [
      ['casa', 'Apartamento u hotel', ['nom', 'num', 'nac', 'pais', 'sexo'], 'Un alojamiento no puede exigirte la foto del DNI, lo ha dicho la Agencia de Protección de Datos. Es mejor darle los datos en su formulario. Si aun así quieres mandar una imagen, esta enseña solo datos que pide el registro de viajeros. En persona también puedes enseñar la app oficial MiDNI, que desde abril de 2026 vale igual que el carné.'],
      ['luz', 'Luz, agua o gas', ['nom', 'num'], ''],
      ['tel', 'Internet o móvil', ['nom', 'num'], 'Para dar de alta una línea, algunas compañías pueden pedirte el documento entero. Si es así, hazlo en su web o su app oficial, nunca por WhatsApp.'],
      ['paq', 'Paquete o recogida', ['nom', 'num'], ''],
      ['piso', 'Alquilar un piso', ['nom', 'num'], 'No mandes nada antes de ver el piso y saber con quién tratas. Pedir el DNI por adelantado es típico de los alquileres falsos.'],
      ['curro', 'Trabajo', ['nom', 'num'], 'Para un currículum o una entrevista no hace falta. Mándalo solo cuando te vayan a contratar.'],
      ['banco', 'Banco', ['nom', 'num'], 'Aquí no sirve una copia tapada. El banco está obligado por ley a identificarte con el documento entero. Hazlo solo en su app oficial o en la oficina, nunca desde un enlace o un mensaje.'],
      ['otro', 'Otra cosa', ['nom', 'num'], '']]
  };

  // Dónde está cada dato, en tanto por uno del ancho y el alto de la tarjeta. Medido sobre las muestras que publica la Policía Nacional.
  const MAPA = {
    n4: {num: [[.366, .166, .772, .254]], nom: [[.376, .262, .80, .400], [.376, .400, .80, .490]], sexo: [[.376, .496, .475, .578]], pais: [[.505, .496, .64, .578]], nac: [[.750, .487, .990, .588]], val: [[.580, .586, .775, .670]], sop: [[.376, .690, .575, .770]]},
    n3: {num: [[.040, .880, .378, .962]], nom: [[.388, .262, .745, .398], [.388, .398, .745, .490]], sexo: [[.388, .495, .480, .580]], pais: [[.525, .495, .660, .580]], nac: [[.388, .586, .590, .672]], val: [[.568, .680, .765, .766]], sop: [[.388, .680, .562, .766]]},
    n4b: {dom: [[.275, .036, .72, .214]]},
    n3b: {dom: [[.034, .046, .62, .126], [.266, .126, .62, .226]]}
  };
  const TAPA = {n4: {foto: [.02, .27, .365, .96], firma: [.43, .79, .75, .90]}, n3: {foto: [.025, .18, .375, .865], firma: [.44, .80, .74, .94]}};
  const W = 1200, H = 757, CAB = 74, PIE = 46;

  const css = document.createElement('style');
  css.textContent = `
#dniLimpio{grid-column:1/-1;border:2px solid var(--green)}
#dniLimpio [hidden]{display:none!important}
#dniLimpio h3{font-size:clamp(21px,2.8vw,26px)}
#dniLimpio h4{font:800 17px/1.25 "Inter Tight",Inter,sans-serif;margin:22px 0 8px}
.dl-ch{display:flex;flex-wrap:wrap;gap:8px}
.dl-ch button{border-radius:999px;border-color:var(--line);padding:0 16px;font-weight:600}
.dl-ch button[aria-pressed=true]{background:var(--ink);color:var(--panel);border-color:var(--ink)}
.dl-ch.dl-dat button[aria-pressed=true]{background:light-dark(#1b7a43,#4cc77f);border-color:var(--green);color:light-dark(#fff,#0d0f11)}
#dniLimpio input[type=text]{display:block;width:100%;max-width:460px;font:16px/1.3 Inter,sans-serif;min-height:48px;padding:0 14px;border:1.5px solid var(--ink);border-radius:10px;background:var(--bg);color:var(--ink)}
#dniLimpio input[type=text]:focus-visible{outline:3px solid var(--red);outline-offset:2px}
#dniLimpio label.dl-l{display:block;font-weight:700;margin:14px 0 6px}
#dniLimpio label.dl-k{display:inline-flex;gap:8px;align-items:center;min-height:44px;cursor:pointer}
#dniLimpio label.dl-k input{flex:0 0 auto;width:20px;height:20px;accent-color:#1d7a3a}
#dniLimpio .dl-av{background:var(--ambbg);border:1.5px solid var(--amber);border-radius:12px;padding:12px 14px;margin-top:12px;color:var(--ink)}
#dniLimpio .dl-er{color:var(--red);font-weight:600;margin-top:8px}
.dl-drop{display:block;border:2px dashed var(--line);border-radius:14px;padding:22px;text-align:center;cursor:pointer;background:var(--bubble);position:relative}
.dl-drop:focus-within{outline:3px solid var(--red);outline-offset:2px}
.dl-drop input{position:absolute;width:1px;height:1px;opacity:0;overflow:hidden}
.dl-drop strong{display:block;font-size:17px}.dl-drop span{font-size:14px;color:var(--soft)}
.dl-dos{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));gap:0 24px;align-items:start}
.dl-foto{position:relative;margin:10px auto 0;width:fit-content;max-width:100%;user-select:none;-webkit-user-select:none}
.dl-foto canvas,.dl-sal canvas{display:block;max-width:100%;height:auto;border-radius:8px}
.dl-foto canvas{max-height:62vh;width:auto}
.dl-foto svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.dl-foto button.dl-pt{position:absolute;width:44px;height:44px;min-height:0;margin:-22px 0 0 -22px;padding:0;border:0;border-radius:50%;background:none;touch-action:none;cursor:grab}
.dl-pt::after{content:"";position:absolute;inset:11px;border-radius:50%;background:#d81f14;border:3px solid #fff;box-shadow:0 0 0 2px #0d0f11}
.dl-foto canvas.dl-lupa{position:absolute;width:120px;height:120px;border-radius:50%;border:3px solid #fff;box-shadow:0 0 0 2px #0d0f11;top:6px;pointer-events:none}
.dl-sal{margin-top:10px}.dl-sal canvas{width:100%;border:1px solid var(--line)}
.dl-sal canvas.dl-mano{touch-action:none;cursor:crosshair;outline:3px solid var(--amber)}
.dl-fin{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
#dniLimpio p{margin-top:8px}`;
  document.head.appendChild(css);

  const h = (tag, at, ...hijos) => { const e = document.createElement(tag); for (const k in at || {}) k in e && k !== 'list' ? e[k] = at[k] : e.setAttribute(k, at[k]); e.append(...hijos); return e; };
  const S = {uso: null, mod: 'n4', atras: false, bn: true, img: null, esq: null, ver: new Set(), mano: [], enMano: false, arr: null, fijo: false, duda: false, toco: false, falta: false};

  const avUso = h('p', {className: 'dl-av', hidden: true});
  const quien = h('input', {type: 'text', id: 'dlQuien', maxLength: 40, autocomplete: 'off', placeholder: T.ej});
  const chUso = h('div', {className: 'dl-ch'}), chMod = h('div', {className: 'dl-ch'}), chDat = h('div', {className: 'dl-ch dl-dat'});
  const fich = h('input', {type: 'file', accept: 'image/*'});
  const er1 = h('p', {className: 'dl-er', hidden: true}), er2 = h('p', {className: 'dl-er', hidden: true});
  er1.setAttribute('role', 'alert'); er2.setAttribute('role', 'alert');
  const ckAt = h('input', {type: 'checkbox'}), ckBn = h('input', {type: 'checkbox', checked: true}), ckOjo = h('input', {type: 'checkbox'}), lkOjo = h('label', {className: 'dl-k', hidden: true}, ckOjo, T.ojo);
  const lkAt = h('label', {className: 'dl-k'}, ckAt, T.cara);
  const cF = h('canvas'), lupa = h('canvas', {className: 'dl-lupa', width: 240, height: 240, hidden: true});
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), pol = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
  svg.setAttribute('viewBox', '0 0 100 100'); svg.setAttribute('preserveAspectRatio', 'none');
  for (const [k, v] of [['fill', 'none'], ['stroke', '#d81f14'], ['stroke-width', '3'], ['vector-effect', 'non-scaling-stroke']]) pol.setAttribute(k, v);
  svg.append(pol);
  const pts = T.esq.map(n => { const b = h('button', {type: 'button', className: 'dl-pt'}); b.setAttribute('aria-label', n); return b; });
  const caja = h('div', {className: 'dl-foto'}, cF, svg, ...pts, lupa);
  const cS = h('canvas', {width: W, height: H + CAB + PIE}); cS.setAttribute('role', 'img'); cS.setAttribute('aria-label', T.p5);
  const avVacio = h('p', {className: 'dl-av', hidden: true}); avVacio.setAttribute('aria-live', 'polite');
  const ayuda = h('p', {}), bMano = h('button', {type: 'button'}, T.mano), bQuita = h('button', {type: 'button', hidden: true}, T.quita);
  const bBaja = h('button', {type: 'button', className: 'main'}, T.baja), bComp = h('button', {type: 'button', hidden: true}, T.comp), bBorra = h('button', {type: 'button'}, T.borra);
  const bGira = h('button', {type: 'button'}, T.girar);
  const paso3 = h('div', {hidden: true},
    h('h4', {}, T.p3), chMod, lkAt,
    h('div', {className: 'dl-dos'},
      h('div', {}, h('h4', {}, T.p4), h('p', {}, T.p4b), caja, h('div', {className: 'dl-fin'}, bGira)),
      h('div', {}, h('h4', {}, T.p5), chDat, ayuda, avVacio, h('div', {className: 'dl-sal'}, cS), h('div', {className: 'dl-fin'}, bMano, bQuita, h('label', {className: 'dl-k'}, ckBn, T.bn)),
        h('p', {}, h('b', {}, T.mira)), lkOjo, er2, h('div', {className: 'dl-fin'}, bBaja, bComp, bBorra), h('p', {}, T.rechazo))));
  raiz.append(h('h3', {}, T.t), h('p', {}, T.sub), h('h4', {}, T.p1), chUso, avUso,
    h('label', {className: 'dl-l', htmlFor: 'dlQuien'}, T.quien), quien,
    h('h4', {}, T.p2), h('label', {className: 'dl-drop'}, fich, h('strong', {}, T.sube), h('span', {}, T.sube2)), er1, paso3, h('p', {className: 'dn-sin'}, T.avion));

  const boton = (cont, txt, fn) => { const b = h('button', {type: 'button'}, txt); b.setAttribute('aria-pressed', 'false'); b.addEventListener('click', fn); cont.append(b); return b; };
  const bU = {}, bM = {};
  T.usos.forEach(u => bU[u[0]] = boton(chUso, u[1], () => {
    S.uso = u[0]; for (const k in bU) bU[k].setAttribute('aria-pressed', k === u[0]);
    S.ver = new Set(S.atras ? ['dom'] : u[2]); avUso.textContent = u[3]; avUso.hidden = !u[3]; pinta();
  }));
  for (const k in T.mod) bM[k] = boton(chMod, T.mod[k], () => { S.mod = k; S.fijo = true; S.mano = []; modo(); });

  const clave = () => S.mod + (S.atras && S.mod !== 'otro' ? 'b' : '');
  const mapa = () => MAPA[clave()] || {};
  function modo() {
    for (const k in bM) bM[k].setAttribute('aria-pressed', k === S.mod);
    lkAt.hidden = S.mod === 'otro';
    S.enMano = S.mod === 'otro';
    pinta();
  }
  ckAt.addEventListener('change', () => { S.atras = ckAt.checked; S.mano = []; S.ver = new Set(S.atras ? ['dom'] : (T.usos.find(u => u[0] === S.uso) || T.usos[7])[2]); pinta(); });
  ckOjo.addEventListener('change', () => { er2.hidden = true; });
  ckBn.addEventListener('change', () => { S.bn = ckBn.checked; pinta(); });
  quien.addEventListener('input', () => { if (quien.value.trim()) er2.hidden = true; const k = ckOjo.checked; pinta(); ckOjo.checked = k; });

  fich.addEventListener('change', () => {
    const f = fich.files[0]; fich.value = ''; if (!f) return;
    er1.hidden = true;
    const im = new Image(), u = URL.createObjectURL(f);
    im.onload = () => {
      URL.revokeObjectURL(u);
      if (!im.naturalWidth) { er1.textContent = T.err; er1.hidden = false; return; }
      const e = Math.min(1, 2400 / Math.max(im.naturalWidth, im.naturalHeight));
      const c = h('canvas', {width: Math.max(1, Math.round(im.naturalWidth * e)), height: Math.max(1, Math.round(im.naturalHeight * e))});
      const x = c.getContext('2d', {willReadFrequently: true}); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height);
      if (!S.uso) bU.otro.click();
      S.mano = []; S.fijo = false; if (S.mod === 'otro') S.mod = 'n4'; paso3.hidden = false; pon(derecha(c)); modelo(); modo();
    };
    im.onerror = () => { URL.revokeObjectURL(u); er1.textContent = T.err; er1.hidden = false; };
    im.src = u;
  });
  function pon(c) {
    S.img = c; S.dat = c.getContext('2d').getImageData(0, 0, c.width, c.height);
    const e = Math.min(1, 1000 / Math.max(c.width, c.height));
    cF.width = Math.round(c.width * e); cF.height = Math.round(c.height * e); cF.getContext('2d').drawImage(c, 0, 0, cF.width, cF.height);
    const b = busca(cF); S.duda = !b; S.toco = false; S.esq = b || [[.06, .06], [.94, .06], [.94, .94], [.06, .94]]; mueve();
  }
  const gira = (o, n) => { const c = h('canvas', {width: n % 2 ? o.height : o.width, height: n % 2 ? o.width : o.height}), x = c.getContext('2d', {willReadFrequently: true}); x.translate(c.width / 2, c.height / 2); x.rotate(n * Math.PI / 2); x.drawImage(o, -o.width / 2, -o.height / 2); return c; };
  // Una foto tumbada o boca abajo enseñaría lo que no toca. Prueba las cuatro posturas en pequeño y se queda con la que tiene letras donde debe haberlas
  function derecha(c) {
    if (S.atras) return c;
    const e = Math.min(1, 1000 / Math.max(c.width, c.height)), p = h('canvas', {width: Math.round(c.width * e), height: Math.round(c.height * e)}); p.getContext('2d').drawImage(c, 0, 0, p.width, p.height);
    let mejor = 0, nota = -1;
    for (let n = 0; n < 4; n++) {
      const g = gira(p, n), q = busca(g); if (!q) continue;
      const r = recta(600, 379, g.getContext('2d').getImageData(0, 0, g.width, g.height), q); if (!r) continue;
      for (const m of ['n4', 'n3']) { const z = Object.values(MAPA[m]).flat(), v = z.filter(k => letras(r, k)).length / z.length + (letras(r, m === 'n4' ? [.44, .175, .745, .248] : [.05, .888, .365, .955]) ? .5 : 0); if (v > nota + .01) { nota = v; mejor = n; } }
    }
    return mejor ? gira(c, mejor) : c;
  }
  bGira.addEventListener('click', () => {
    const o = S.img, c = h('canvas', {width: o.height, height: o.width}), x = c.getContext('2d', {willReadFrequently: true});
    x.translate(c.width, 0); x.rotate(Math.PI / 2); x.drawImage(o, 0, 0); S.mano = []; pon(c); modelo(); modo();
  });

  // Busca la tarjeta sobre un fondo liso. Si no lo ve claro, no inventa y deja los puntos en los bordes.
  function busca(c) {
    const w = 200, k = w / c.width, al = Math.max(1, Math.round(c.height * k)), t = h('canvas', {width: w, height: al}), x = t.getContext('2d');
    x.drawImage(c, 0, 0, w, al); const d = x.getImageData(0, 0, w, al).data, bor = [[], [], []];
    const mete = i => { for (let q = 0; q < 3; q++) bor[q].push(d[i * 4 + q]); };
    for (let i = 0; i < w; i++) { mete(i); mete((al - 1) * w + i); } for (let j = 0; j < al; j++) { mete(j * w); mete(j * w + w - 1); }
    const f = bor.map(a => a.sort((p, q) => p - q)[a.length >> 1]);
    const m = new Uint8Array(w * al); for (let i = 0; i < w * al; i++) m[i] = Math.abs(d[i * 4] - f[0]) + Math.abs(d[i * 4 + 1] - f[1]) + Math.abs(d[i * 4 + 2] - f[2]) > 60 ? 1 : 0;
    let mejor = null; const pila = [];
    for (let i = 0; i < w * al; i++) if (m[i] === 1) {
      const g = []; m[i] = 2; pila.push(i);
      while (pila.length) { const p = pila.pop(); g.push(p); const px = p % w; for (const n of [px ? p - 1 : -1, px < w - 1 ? p + 1 : -1, p - w, p + w]) if (n >= 0 && n < w * al && m[n] === 1) { m[n] = 2; pila.push(n); } }
      if (!mejor || g.length > mejor.length) mejor = g;
    }
    if (!mejor || mejor.length < w * al * .12) return null;
    const ex = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([a, b]) => { let v = Infinity, r; for (const p of mejor) { const s = a * (p % w) + b * ((p / w) | 0); if (s < v) { v = s; r = p; } } return [r % w, (r / w) | 0]; });
    const L = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), an = (L(ex[0], ex[1]) + L(ex[2], ex[3])) / 2, hh = (L(ex[1], ex[2]) + L(ex[3], ex[0])) / 2;
    if (!hh || Math.abs(an / hh - 1.586) > .2) return null;
    // Las esquinas de la tarjeta son redondas, así que el punto real cae un poco más afuera
    const cx = ex.reduce((s, p) => s + p[0], 0) / 4, cy = ex.reduce((s, p) => s + p[1], 0) / 4;
    return ex.map(p => [Math.min(1, Math.max(0, (cx + (p[0] - cx) * 1.022 + .5) / w)), Math.min(1, Math.max(0, (cy + (p[1] - cy) * 1.022 + .5) / al))]);
  }

  function mueve() {
    S.esq.forEach((p, i) => { pts[i].style.left = p[0] * 100 + '%'; pts[i].style.top = p[1] * 100 + '%'; });
    pol.setAttribute('points', S.esq.map(p => p[0] * 100 + ',' + p[1] * 100).join(' '));
  }
  const lim = v => Math.min(1, Math.max(0, v));
  pts.forEach((b, i) => {
    let des = null;
    b.addEventListener('pointerdown', e => { e.preventDefault(); b.focus({preventScroll: true}); b.setPointerCapture(e.pointerId); const r = cF.getBoundingClientRect(); des = [e.clientX - r.left - S.esq[i][0] * r.width, e.clientY - r.top - S.esq[i][1] * r.height]; ampl(i); });
    b.addEventListener('pointermove', e => { if (!des) return; const r = cF.getBoundingClientRect(); S.esq[i] = [lim((e.clientX - r.left - des[0]) / r.width), lim((e.clientY - r.top - des[1]) / r.height)]; mueve(); ampl(i); pronto(); });
    const fin = () => { if (!des) return; des = null; S.toco = true; lupa.hidden = true; if (S.fijo) pinta(); else { modelo(); modo(); } };
    b.addEventListener('pointerup', fin); b.addEventListener('pointercancel', fin);
    b.addEventListener('keydown', e => { const d = {ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1]}[e.key]; if (!d) return; e.preventDefault(); S.esq[i] = [lim(S.esq[i][0] + d[0] * .003), lim(S.esq[i][1] + d[1] * .003)]; S.toco = true; mueve(); pronto(); });
  });
  function ampl(i) {
    const [a, b] = S.esq[i], x = lupa.getContext('2d'), z = S.img.width * .05;
    lupa.hidden = false; lupa.style.left = a < .5 ? 'auto' : '6px'; lupa.style.right = a < .5 ? '6px' : 'auto';
    x.fillStyle = '#0d0f11'; x.fillRect(0, 0, 240, 240); x.drawImage(S.img, a * S.img.width - z, b * S.img.height - z, 2 * z, 2 * z, 0, 0, 240, 240);
    x.strokeStyle = '#d81f14'; x.lineWidth = 3; x.beginPath(); x.moveTo(120, 90); x.lineTo(120, 150); x.moveTo(90, 120); x.lineTo(150, 120); x.stroke();
  }

  // Endereza la tarjeta con la perspectiva de las cuatro esquinas
  function recta(w, al, dat, esq) {
    const I = dat || S.dat, q = (esq || S.esq).map(p => [p[0] * (I.width - 1), p[1] * (I.height - 1)]), [a, b, c, d] = q;
    const sx = a[0] - b[0] + c[0] - d[0], sy = a[1] - b[1] + c[1] - d[1], x1 = b[0] - c[0], x2 = d[0] - c[0], y1 = b[1] - c[1], y2 = d[1] - c[1], den = x1 * y2 - x2 * y1;
    if (Math.abs(den) < 1e-6) return null;
    const g = (sx * y2 - x2 * sy) / den, k = (x1 * sy - sx * y1) / den;
    const A = b[0] - a[0] + g * b[0], B = d[0] - a[0] + k * d[0], D = b[1] - a[1] + g * b[1], E = d[1] - a[1] + k * d[1];
    const o = new ImageData(w, al), O = o.data, P = I.data, iw = I.width, ih = I.height;
    for (let j = 0, n = 0; j < al; j++) for (let i = 0; i < w; i++, n += 4) {
      const u = (i + .5) / w, v = (j + .5) / al, z = g * u + k * v + 1, X = (A * u + B * v + a[0]) / z, Y = (D * u + E * v + a[1]) / z;
      O[n + 3] = 255;
      if (!(X >= 0 && Y >= 0 && X <= iw - 1 && Y <= ih - 1)) { O[n] = O[n + 1] = O[n + 2] = 255; continue; }
      const x0 = X | 0, y0 = Y | 0, fx = X - x0, fy = Y - y0, p = (y0 * iw + x0) * 4, dx = x0 < iw - 1 ? 4 : 0, dy = y0 < ih - 1 ? iw * 4 : 0;
      for (let c = 0; c < 3; c++) O[n + c] = (P[p + c] * (1 - fx) + P[p + dx + c] * fx) * (1 - fy) + (P[p + dy + c] * (1 - fx) + P[p + dy + dx + c] * fx) * fy;
      if (S.bn) O[n] = O[n + 1] = O[n + 2] = .3 * O[n] + .59 * O[n + 1] + .11 * O[n + 2];
    }
    const cv = h('canvas', {width: w, height: al}); cv.getContext('2d').putImageData(o, 0, 0); return cv;
  }
  // Mira si en un hueco hay letras: una parte pequeña de puntos bastante más oscuros que el fondo
  function letras(r, [a, b, c, d]) {
    const X = Math.round(a * r.width), Y = Math.round(b * r.height), w = Math.round((c - a) * r.width), al = Math.round((d - b) * r.height);
    const q = r.getContext('2d').getImageData(X, Y, w, al).data, g = []; for (let i = 0; i < q.length; i += 4) g.push(.3 * q[i] + .59 * q[i + 1] + .11 * q[i + 2]);
    const fondo = g.slice().sort((x, y) => x - y)[g.length >> 1], n = g.filter(v => v < fondo * .66).length / g.length;
    return n > .025 && n < .5;
  }
  // El número está arriba en el DNI nuevo y debajo de la foto en el anterior
  function modelo() {
    if (S.fijo || S.atras) return;
    const r = recta(600, 379); if (!r) return;
    S.mod = letras(r, [.44, .175, .745, .248]) ? 'n4' : letras(r, [.05, .888, .365, .955]) ? 'n3' : S.mod;
  }
  const ventanas = () => [...S.ver].flatMap(k => mapa()[k] || []).concat(S.mano);

  // limpia = true es la copia que se guarda. Se parte de un lienzo vacío y solo se copian los trozos elegidos, así que debajo de lo tapado no queda nada.
  function dibuja(cv, limpia, rapido) {
    const x = cv.getContext('2d'), r = recta(rapido ? 600 : W, rapido ? 379 : H); if (!r) return;
    const fuente = '"Inter Tight",Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif', nombre = quien.value.trim() || '…';
    const n = new Date(), fecha = [n.getDate(), n.getMonth() + 1].map(v => String(v).padStart(2, '0')).join('/') + '/' + n.getFullYear();
    x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.fillStyle = '#ffffff'; x.fillRect(0, 0, cv.width, cv.height);
    x.fillStyle = '#e3e8ec'; x.fillRect(0, CAB, W, H);
    const v = ventanas(), t = TAPA[clave()];
    if (t) for (const [k, txt] of [['foto', T.foto], ['firma', T.firma]]) { const [a, b, c, d] = t[k]; x.fillStyle = '#cdd5db'; x.fillRect(a * W, CAB + b * H, (c - a) * W, (d - b) * H); x.fillStyle = '#5b6771'; x.font = '700 24px ' + fuente; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, (a + c) / 2 * W, CAB + (b + d) / 2 * H); }
    if (!limpia && S.enMano) { x.globalAlpha = .55; x.drawImage(r, 0, CAB, W, H); x.globalAlpha = 1; }
    const ex = r.width / W, ey = r.height / H;
    for (const [a, b, c, d] of v) { const X = Math.round(a * W), Y = Math.round(b * H), w = Math.round((c - a) * W), al = Math.round((d - b) * H); if (w > 0 && al > 0) { x.drawImage(r, X * ex, Y * ey, w * ex, al * ey, X, CAB + Y, w, al); if (!limpia) { x.strokeStyle = '#1b7a43'; x.lineWidth = 3; x.strokeRect(X, CAB + Y, w, al); } } }
    // Marca que cruza la copia, también por encima de los datos
    x.save(); x.beginPath(); x.rect(0, CAB, W, H); x.clip(); x.translate(W / 2, CAB + H / 2); x.rotate(-.33); x.font = '800 32px ' + fuente; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillStyle = 'rgba(200,24,14,.34)';
    const marca = (T.solo + ' ' + nombre + ' · ' + fecha).toUpperCase() + '     ', an = x.measureText(marca).width;
    for (let j = -7; j <= 7; j++) for (let p = -900 - (Math.abs(j) % 2) * an / 2; p < 900; p += an) x.fillText(marca, p, j * 84);
    x.restore();
    x.fillStyle = '#0d0f11'; x.fillRect(0, 0, W, CAB); x.fillStyle = '#fff'; x.textBaseline = 'middle'; x.textAlign = 'left'; x.font = '800 26px ' + fuente; x.fillText(T.cab, 24, CAB / 2);
    const izq = 24 + x.measureText(T.cab).width + 30; x.textAlign = 'right'; x.font = '700 26px ' + fuente; x.fillText(T.solo + ' ' + nombre + ' · ' + fecha, W - 24, CAB / 2, W - 24 - izq);
    x.fillStyle = '#0d0f11'; x.textAlign = 'left'; x.font = '500 21px ' + fuente; x.fillText(T.pie, 24, CAB + H + PIE / 2);
    if (S.arr && !limpia) { const [a, b, c, d] = S.arr; x.strokeStyle = '#a86a00'; x.lineWidth = 4; x.strokeRect(a * W, CAB + b * H, (c - a) * W, (d - b) * H); }
  }
  let marco = 0;
  function pronto() { if (!marco) marco = requestAnimationFrame(() => { marco = 0; if (S.img) dibuja(cS, false, true); }); }
  function pinta() {
    if (!S.img) return;
    chDat.textContent = '';
    for (const k in mapa()) { const b = boton(chDat, T.campos[k], () => { S.ver.has(k) ? S.ver.delete(k) : S.ver.add(k); er2.hidden = true; pinta(); const n = [...chDat.children].find(e => e.textContent === T.campos[k]); if (n) n.focus({preventScroll: true}); }); b.setAttribute('aria-pressed', S.ver.has(k)); }
    ayuda.textContent = S.enMano ? (S.mod === 'otro' ? T.otroAyuda + ' ' : '') + T.manoAyuda : S.atras ? T.atras : T.ver;
    bMano.textContent = S.enMano ? T.manoOk : T.mano; bQuita.hidden = !S.mano.length; cS.classList.toggle('dl-mano', S.enMano);
    const r = recta(600, 379), faltan = r ? [...S.ver].filter(k => mapa()[k] && !mapa()[k].some(v => letras(r, v))) : [];
    const duda = S.duda && S.mod !== 'otro' && S.ver.size > 0;
    avVacio.textContent = [duda && !S.toco ? T.duda : '', faltan.length ? T.vacio(faltan.map(k => T.campos[k].toLowerCase().replace('dni', 'DNI')).join(', ')) : ''].filter(Boolean).join(' '); avVacio.hidden = !avVacio.textContent;
    S.falta = duda || faltan.length > 0; lkOjo.hidden = !S.falta; ckOjo.checked = false;
    dibuja(cS, false, false);
  }
  bMano.addEventListener('click', () => { S.enMano = !S.enMano; pinta(); });
  bQuita.addEventListener('click', () => { S.mano = []; pinta(); });
  const enS = e => { const r = cS.getBoundingClientRect(), t = H + CAB + PIE; return [lim((e.clientX - r.left) / r.width), lim(((e.clientY - r.top) / r.height * t - CAB) / H)]; };
  let ini = null;
  cS.addEventListener('pointerdown', e => { if (!S.enMano) return; e.preventDefault(); cS.setPointerCapture(e.pointerId); ini = enS(e); });
  cS.addEventListener('pointermove', e => { if (!ini) return; const p = enS(e); S.arr = [Math.min(ini[0], p[0]), Math.min(ini[1], p[1]), Math.max(ini[0], p[0]), Math.max(ini[1], p[1])]; pronto(); });
  const suelta = ok => () => { if (!ini) return; ini = null; const a = S.arr; S.arr = null; if (ok && a && a[2] - a[0] > .02 && a[3] - a[1] > .02) { S.mano.push(a); er2.hidden = true; } pinta(); };
  cS.addEventListener('pointerup', suelta(true)); cS.addEventListener('pointercancel', suelta(false));

  const slug = () => (quien.value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'x');
  function saca() {
    const falla = t => { er2.textContent = t; er2.hidden = false; return Promise.resolve(null); };
    if (!quien.value.trim()) { quien.focus(); return falla(T.falta); }
    if (!ventanas().length) return falla(T.nada);
    if (S.falta && !ckOjo.checked) { ckOjo.focus(); return falla(T.ojoFalta); }
    er2.hidden = true;
    const c = h('canvas', {width: W, height: H + CAB + PIE}); dibuja(c, true, false);
    return new Promise(ok => c.toBlob(b => { if (!b) falla(T.noSale); ok(b && new File([b], T.fich + slug() + '.jpg', {type: 'image/jpeg'})); }, 'image/jpeg', .9));
  }
  bBaja.addEventListener('click', async () => { const f = await saca(); if (!f) return; const u = URL.createObjectURL(f), a = h('a', {href: u, download: f.name}); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 30000); });
  try { if (navigator.canShare && navigator.canShare({files: [new File(['x'], 'x.jpg', {type: 'image/jpeg'})]})) bComp.hidden = false; } catch (e) {}
  bComp.addEventListener('click', async () => { const f = await saca(); if (f) try { await navigator.share({files: [f]}); } catch (e) {} });
  bBorra.addEventListener('click', () => {
    for (const c of [cF, cS, lupa, S.img]) if (c) { const w = c.width; c.width = 0; c.width = c === cS ? W : w; }
    Object.assign(S, {img: null, dat: null, esq: null, mano: [], arr: null, atras: false}); ckAt.checked = false; quien.value = ''; er2.hidden = true; paso3.hidden = true;
    const u = T.usos.find(k => k[0] === S.uso); if (u) S.ver = new Set(u[2]); raiz.scrollIntoView({block: 'start'});
  });
})();
