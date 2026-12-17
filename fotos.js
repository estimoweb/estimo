// Sección "Fotos": lee la etiqueta de origen y los datos de una foto, y saca una copia limpia.
// Todo pasa en el móvil. La foto no se envía a ningún sitio.
(function () {
  const $ = id => document.getElementById(id);
  if (!$('foIn')) return;
  const EN = (document.documentElement.lang || '').startsWith('en');
  const T = EN ? {
    tipo: 'This photo can’t be read here. Use a JPG, PNG or WEBP. Convert iPhone HEIC photos to JPG first.',
    grande: 'The photo is too large. Try one under 40 MB.',
    retIA: ['It says it was edited with AI', 'It is a real photo, but with parts changed or added by artificial intelligence. What you see may not be how it was.'],
    hechaIA: ['It says an AI made it', 'The file carries an origin mark from an artificial intelligence tool. Don’t trust anyone who presents it as real.'],
    nombre: n => 'The name ' + n + ' appears. ',
    c2pa: ['It has content credentials, no AI declared', 'It carries provenance data, but it doesn’t say it’s AI. You can look at it in detail at contentcredentials.org. It could still carry an invisible AI watermark, see the box Was it made by Google AI?'],
    nose: ['We can’t tell', 'It carries no origin label. That doesn’t mean it’s real. Most photos, AI or not, arrive without one. Some AIs, such as Google’s Gemini, also hide an invisible watermark in the pixels that this site can’t read, because Google doesn’t make public how to read it. If you suspect Gemini made it, check it in the box Was it made by Google AI?'],
    hecha: 'Taken on', a: ' at ', movil: 'Phone or camera', prog: 'Software', zona: 'Approximate area',
    mapa: 'See the area on the map', km: ' (about 10 km around)',
    ubic: ['This photo carries its location', 'If it’s yours and you’re going to send it, use the clean copy below.'],
    desconfia: 'If someone tells you they took this photo today and here, and the data says another date, place or phone, be wary.',
    sinCam: ['No camera data', 'Normal for an AI-made image: no phone or camera took it.'],
    sinDatos: ['No data', 'Normal if it went through WhatsApp or social media, or if it’s a screenshot. With this we can’t tell anything about where it comes from.'],
    noLimpia: 'We couldn’t make a clean copy of this photo.',
    notaJpg: 'It is saved as a JPG. A transparent background turns white, and very large photos are scaled down a little.',
    fichero: 'clean-photo.jpg'
  } : {
    tipo: 'Esa foto no se puede leer aquí. Usa una JPG, PNG o WEBP. Las HEIC del iPhone, pásalas antes a JPG.',
    grande: 'La foto es demasiado grande. Prueba con una de menos de 40 MB.',
    retIA: ['Dice que se retocó con IA', 'Es una foto, pero con partes cambiadas o añadidas con inteligencia artificial. Lo que ves puede no ser como era.'],
    hechaIA: ['Dice que la hizo una IA', 'El archivo lleva una marca de origen de una herramienta de inteligencia artificial. Desconfía de quien te la presente como real.'],
    nombre: n => 'Aparece el nombre de ' + n + '. ',
    c2pa: ['Trae credenciales de contenido, sin IA declarada', 'Lleva datos de procedencia, pero no dicen que sea de IA. Puedes verlos a fondo en contentcredentials.org. Aun así podría llevar una marca invisible de IA, mira el recuadro ¿La hizo la IA de Google?'],
    nose: ['No lo sabemos', 'No lleva ninguna etiqueta de origen. Eso no significa que sea real. La mayoría de fotos, de IA o no, llegan sin ella. Algunas IAs, como Gemini de Google, esconden además una marca invisible en los píxeles que esta web no puede leer, porque Google no hace público cómo se lee. Si sospechas que la hizo Gemini, compruébalo en el recuadro ¿La hizo la IA de Google?'],
    hecha: 'Hecha el', a: ' a las ', movil: 'Móvil o cámara', prog: 'Programa', zona: 'Zona aproximada',
    mapa: 'Ver la zona en el mapa', km: ' (unos 10 km a la redonda)',
    ubic: ['Esta foto lleva su ubicación', 'Si es tuya y la vas a mandar, usa la copia limpia de abajo.'],
    desconfia: 'Si alguien te dice que hizo esta foto hoy y aquí, y los datos dicen otra fecha, otro lugar u otro móvil, desconfía.',
    sinCam: ['No lleva datos de cámara', 'Lo normal en una imagen hecha con IA: no la hizo ningún móvil ni ninguna cámara.'],
    sinDatos: ['No lleva datos', 'Lo normal si pasó por WhatsApp o redes sociales, o si es una captura de pantalla. Con esto no podemos saber nada de su origen.'],
    noLimpia: 'No se ha podido sacar la copia limpia de esta foto.',
    notaJpg: 'Se guarda como JPG. Si tenía fondo transparente sale blanco, y si era muy grande se reduce un poco.',
    fichero: 'foto-limpia.jpg'
  };

  function tiff(dv, o0) {
    const le = dv.getUint16(o0) === 0x4949;
    const u16 = o => dv.getUint16(o0 + o, le), u32 = o => dv.getUint32(o0 + o, le);
    const tam = {1: 1, 2: 1, 3: 2, 4: 4, 5: 8, 7: 1, 9: 4, 10: 8};
    function ifd(off) {
      const out = {};
      if (!off || o0 + off + 2 > dv.byteLength) return out;
      const n = u16(off);
      for (let i = 0; i < n; i++) {
        const e = off + 2 + i * 12;
        if (o0 + e + 12 > dv.byteLength) break;
        const tag = u16(e), t = u16(e + 2), c = u32(e + 4), sz = (tam[t] || 1) * c;
        const vo = sz > 4 ? u32(e + 8) : e + 8;
        if (o0 + vo + sz > dv.byteLength) continue;
        let v;
        if (t === 2) { v = ''; for (let k = 0; k < c; k++) { const ch = dv.getUint8(o0 + vo + k); if (!ch) break; v += String.fromCharCode(ch); } v = v.trim(); }
        else if (t === 3) v = c === 1 ? u16(vo) : Array.from({length: c}, (_, k) => u16(vo + 2 * k));
        else if (t === 4) v = c === 1 ? u32(vo) : Array.from({length: c}, (_, k) => u32(vo + 4 * k));
        else if (t === 5) v = Array.from({length: c}, (_, k) => { const d = u32(vo + 8 * k + 4); return d ? u32(vo + 8 * k) / d : 0; });
        out[tag] = v;
      }
      return out;
    }
    const i0 = ifd(u32(4));
    return {i0, ex: i0[0x8769] ? ifd(i0[0x8769]) : {}, gp: i0[0x8825] ? ifd(i0[0x8825]) : {}};
  }

  const LAT = new TextDecoder('latin1');
  // Recorre los trozos de datos del archivo (no la imagen) y devuelve el EXIF y el texto de los metadatos
  function leer(b) {
    const dv = new DataView(b.buffer), partes = [];
    let ex = null;
    const txt = (a, z) => { if (z > a) partes.push(LAT.decode(b.subarray(a, Math.min(z, b.length)))); };
    const str = (o, n) => String.fromCharCode(...b.subarray(o, o + n));
    if (b[0] === 0xFF && b[1] === 0xD8) {
      let o = 2, fin = false;
      while (o + 4 < b.length && b[o] === 0xFF) {
        const m = b[o + 1], len = dv.getUint16(o + 2);
        if (m === 0xDA) { fin = true; break; }
        if (m === 0xE1 && !ex && str(o + 4, 4) === 'Exif') ex = tiff(dv, o + 10);
        txt(o + 4, o + 2 + len); o += 2 + len;
      }
      if (!fin && o + 2 + 2 > b.length) return null;
    } else if (b[0] === 0x89 && b[1] === 0x50) {
      let o = 8;
      while (o + 8 < b.length) {
        const len = dv.getUint32(o), t = str(o + 4, 4);
        if (t === 'eXIf' && !ex) ex = tiff(dv, o + 8);
        if (t !== 'IDAT') txt(o + 8, o + 8 + len);
        o += 12 + len;
      }
    } else if (str(0, 4) === 'RIFF') {
      let o = 12;
      while (o + 8 < b.length) {
        const t = str(o, 4), len = dv.getUint32(o + 4, true);
        if (t === 'EXIF' && !ex) { let s = o + 8; if (str(s, 4) === 'Exif') s += 6; ex = tiff(dv, s); }
        if (!/^VP8/.test(t)) txt(o + 8, o + 8 + len);
        o += 8 + len + (len & 1);
      }
    }
    return {ex, t: partes.join(' ').toLowerCase()};
  }

  const IAS = [['midjourney', 'Midjourney'], ['dall-e', 'DALL·E'], ['dall·e', 'DALL·E'], ['stable diffusion', 'Stable Diffusion'], ['firefly', 'Adobe Firefly'], ['gpt-4o', 'ChatGPT'], ['chatgpt', 'ChatGPT'], ['openai', 'OpenAI'], ['google imagen', 'Google Imagen'], ['gemini', 'Google Gemini'], ['grok', 'Grok'], ['flux', 'Flux'], ['leonardo.ai', 'Leonardo'],
    ['ideogram', 'Ideogram'], ['bing image creator', 'Bing Image Creator'], ['microsoft designer', 'Microsoft Designer'],
    ['meta ai', 'Meta AI'], ['imagined with ai', 'Meta AI'], ['made with google ai', 'Google'], ['synthid', 'Google SynthID'],
    ['recraft', 'Recraft'], ['krea.ai', 'Krea'], ['playgroundai', 'Playground'], ['playground ai', 'Playground'],
    ['image playground', 'Apple Image Playground'], ['nightcafe', 'NightCafe'], ['dreamstudio', 'DreamStudio'],
    ['novelai', 'NovelAI'], ['adobe firefly', 'Adobe Firefly'], ['dreamina', 'Dreamina'], ['jimeng', 'Dreamina'],
    ['hailuo', 'Hailuo'], ['tongyi wanxiang', 'Tongyi Wanxiang'], ['kling', 'Kling']];
  // Retoques con IA sobre una foto real: borrar o rellenar partes
  const RET = ['generative edit', 'magic editor', 'generative fill', 'generative expand', 'object eraser ai', 'ai edited'];
  // Programas caseros de imágenes con IA: dejan dentro la orden, los pasos y el modelo
  const casero = t => /\bksampler\b|"class_type"/.test(t) ? 'ComfyUI'
    : /negative prompt:|steps: ?\d+[^]{0,200}sampler:/.test(t) ? 'Stable Diffusion (Automatic1111/Forge)'
    : /\binvokeai\b|sd-metadata|"sd_model_name"/.test(t) ? 'Stable Diffusion' : '';

  function sello(el, clase, [tit, txt]) {
    el.className = 'fo-sello ' + clase; el.textContent = '';
    const b = document.createElement('b'); b.textContent = tit; el.append(b, txt);
  }
  function gps(g) {
    const a = g[2], o = g[4];
    if (!a || !o || a.length < 3 || o.length < 3) return null;
    let lat = a[0] + a[1] / 60 + a[2] / 3600, lon = o[0] + o[1] / 60 + o[2] / 3600;
    if (String(g[1]).toUpperCase() === 'S') lat = -lat;
    if (String(g[3]).toUpperCase() === 'W') lon = -lon;
    return isFinite(lat) && isFinite(lon) && !(lat === 0 && lon === 0) ? {lat, lon} : null;
  }
  function fecha(s) {
    const m = /^(\d{4}):(\d{2}):(\d{2}) (\d{2}):(\d{2})/.exec(s || '');
    if (!m) return null;
    return (EN ? m[2] + '/' + m[3] + '/' + m[1] : m[3] + '/' + m[2] + '/' + m[1]) + T.a + m[4] + ':' + m[5];
  }

  let limpio = null;
  // Lado mayor de la copia limpia. Sobra para mandarla y no cuelga un móvil antiguo.
  const MAX = 4096;
  async function limpiar(file) {
    let bmp;
    try { bmp = await createImageBitmap(file, {imageOrientation: 'from-image'}); }
    catch (e) { bmp = await createImageBitmap(file); }
    const k = Math.min(1, MAX / Math.max(bmp.width, bmp.height));
    const w = Math.max(1, Math.round(bmp.width * k)), h = Math.max(1, Math.round(bmp.height * k));
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const x = c.getContext('2d', {alpha: false});
    x.fillStyle = '#fff'; x.fillRect(0, 0, w, h);
    x.imageSmoothingQuality = 'high';
    x.drawImage(bmp, 0, 0, w, h);
    if (bmp.close) bmp.close();
    const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', 0.92));
    c.width = c.height = 0;
    if (!blob) throw new Error('canvas');
    if (limpio) URL.revokeObjectURL(limpio);
    limpio = URL.createObjectURL(blob);
    $('foLimpia').src = limpio;
    $('foOk').hidden = false; $('foNo').hidden = true;
    let n = $('foNotaJpg');
    if (!n) { n = document.createElement('p'); n.id = 'foNotaJpg'; n.className = 'fo-nota'; $('foLimpia').after(n); }
    n.textContent = T.notaJpg;
  }
  $('foBajar').addEventListener('click', () => {
    if (!limpio) return;
    const a = document.createElement('a'); a.href = limpio; a.download = T.fichero;
    document.body.append(a); a.click(); a.remove();
  });

  $('foIn').addEventListener('change', async () => {
    const err = $('foErr'); err.textContent = '';
    const file = $('foIn').files[0]; if (!file) return;
    if (!/^image\/(jpeg|png|webp)$/.test(file.type)) { err.textContent = T.tipo; return; }
    if (file.size > 40e6) { err.textContent = T.grande; return; }
    const pv = $('foPrev'); if (pv.src) URL.revokeObjectURL(pv.src);
    pv.src = URL.createObjectURL(file); pv.hidden = false;
    // La copia limpia se prepara a la vez que se leen los datos
    const pL = limpiar(file);
    let r = {ex: null, t: ''};
    try {
      // En las JPG los datos van al principio: basta con leer un trozo. Si no llega, se lee entera.
      const jpg = file.type === 'image/jpeg' && file.size > 4e6;
      r = (jpg && leer(new Uint8Array(await file.slice(0, 4e6).arrayBuffer()))) || leer(new Uint8Array(await file.arrayBuffer())) || r;
    } catch (e) {}
    const t = r.t, ex = r.ex;

    $('foR1').hidden = false;
    const cs = casero(t);
    const h = cs ? ['', cs] : IAS.find(([k]) => t.includes(k));
    const retoque = t.includes('compositewithtrainedalgorithmicmedia') || RET.some(k => t.includes(k));
    const esIA = !retoque && (!!h || t.includes('trainedalgorithmicmedia'));
    if (retoque) sello($('foIA'), 'fo-amb', T.retIA);
    else if (esIA) sello($('foIA'), 'fo-rojo', [T.hechaIA[0], (h ? T.nombre(h[1]) : '') + T.hechaIA[1]]);
    else if (t.includes('c2pa') || t.includes('jumb')) sello($('foIA'), '', T.c2pa);
    else sello($('foIA'), '', T.nose);

    $('foR2').hidden = false;
    const d = $('foDatos'); d.textContent = '';
    const filas = [];
    let g = null;
    if (ex) {
      const f1 = fecha(ex.ex[0x9003] || ex.i0[0x0132]); if (f1) filas.push([T.hecha, f1]);
      const mk = [ex.i0[0x010F], ex.i0[0x0110]].filter(Boolean).join(' '); if (mk) filas.push([T.movil, mk]);
      if (ex.i0[0x0131]) filas.push([T.prog, ex.i0[0x0131]]);
      g = gps(ex.gp);
      if (g) filas.push([T.zona, null]);
    }
    if (filas.length) {
      if (g) { const s = document.createElement('div'); sello(s, 'fo-amb', T.ubic); d.append(s); }
      const dl = document.createElement('dl');
      for (const [k, v] of filas) {
        const dt = document.createElement('dt'), dd = document.createElement('dd');
        dt.textContent = k;
        if (v === null) {
          const a = document.createElement('a');
          a.href = 'https://www.openstreetmap.org/#map=9/' + g.lat.toFixed(1) + '/' + g.lon.toFixed(1);
          a.target = '_blank'; a.rel = 'noopener noreferrer'; a.textContent = T.mapa;
          dd.append(a, T.km);
        } else dd.textContent = v;
        dl.append(dt, dd);
      }
      const p = document.createElement('p'); p.className = 'fo-nota'; p.textContent = T.desconfia;
      d.append(dl, p);
    } else {
      const s = document.createElement('div'); sello(s, '', esIA ? T.sinCam : T.sinDatos); d.append(s);
    }

    try { await pL; } catch (e) { $('foOk').hidden = true; $('foNo').hidden = false; $('foNo').textContent = T.noLimpia; }
  });
})();
