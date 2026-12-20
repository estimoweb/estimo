// Últimos avisos de INCIBE. La lista la actualiza GitHub cada día (tools/avisos_incibe.py).
// Solo se muestran el título, la fecha y el enlace a INCIBE. Si la lista no carga, la sección no aparece.
(function () {
  var caja = document.getElementById('incibe');
  if (!caja) return;
  var en = document.documentElement.lang === 'en';
  var ruta = en ? '../listas/incibe.json' : 'listas/incibe.json';
  var MESES = en
    ? ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
    : ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  function fecha(iso) {
    var p = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ''));
    if (!p) return '';
    var d = +p[3], m = MESES[+p[2] - 1], a = p[1];
    if (!m) return '';
    return en ? d + ' ' + m + ' ' + a : d + ' de ' + m + ' de ' + a;
  }
  function seguro(u) {
    return typeof u === 'string' && /^https:\/\/www\.incibe\.es\/(?:index\.php\/)?ciudadania\/avisos\/[a-z0-9\-]+$/.test(u);
  }
  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt) e.textContent = txt;
    return e;
  }
  fetch(ruta, { cache: 'no-cache' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (j) {
      if (!j || !Array.isArray(j.avisos)) return;
      var lista = j.avisos.filter(function (a) { return a && typeof a.t === 'string' && seguro(a.u); }).slice(0, 6);
      if (!lista.length) return;
      var ul = caja.querySelector('ul');
      var hoy = Date.now();
      lista.forEach(function (a) {
        var li = el('li');
        var link = el('a', null, a.t);
        link.href = a.u;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        var meta = el('span', 'cuando', fecha(a.f));
        var t = Date.parse(a.f);
        if (t && hoy - t < 15 * 864e5) li.appendChild(el('b', 'nuevo', en ? 'New' : 'Nuevo'));
        li.appendChild(link);
        li.appendChild(meta);
        ul.appendChild(li);
      });
      var act = caja.querySelector('.act');
      if (act && j.actualizado) act.textContent = (en ? 'List checked automatically on ' : 'Lista comprobada automáticamente el ') + fecha(j.actualizado) + '.';
      caja.hidden = false;
    })
    .catch(function () {});
})();
