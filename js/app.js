/* Arriba: el portal. Abajo: la escena (1 a 4), «Esta es la correcta», el resumen y el modo claro u oscuro. H oculta los controles.
   En cada portal se marca «Esta es la correcta»; el resumen junta la elección de los 10 portales.
   La dirección guarda la vista: #p=flota&o=3 */
(function () {
  var esc = document.querySelector('.escenario'), tabs = document.querySelector('.gal-tabs');
  var selPortal = document.getElementById('gal-portal');
  var btnElegir = document.getElementById('gal-elegir'), btnResumen = document.getElementById('gal-resumen');
  var ids = AL.orden;
  var estado = { o: 1, p: ids[0] };
  var h = new URLSearchParams(location.hash.slice(1));
  if (+h.get('o') >= 1 && +h.get('o') <= AL.propuestas.length) estado.o = +h.get('o');
  if (AL.portales[h.get('p')]) estado.p = h.get('p');

  // Elecciones guardadas en el navegador: { proveedores: 2, flota: 4, … }
  var CLAVE = 'al-login-eleccion-v2', eleccion = {};
  try { eleccion = JSON.parse(localStorage.getItem(CLAVE)) || {}; } catch (e) {}
  function guardar() { try { localStorage.setItem(CLAVE, JSON.stringify(eleccion)); } catch (e) {} }

  selPortal.innerHTML = ids.map(function (id, i) {
    return '<option value="' + id + '">' + AL.portales[id].nombre + '</option>';
  }).join('');

  function pintarTabs() {
    var elegida = eleccion[estado.p];
    tabs.innerHTML = AL.propuestas.map(function (p) {
      return '<button class="gal-tab" role="tab" type="button" data-o="' + p.n + '"' +
        ' aria-selected="' + (p.n === estado.o) + '">' + p.nombre +
        (elegida === p.n ? AL.svg('check', 'gal-ok') + '<span class="vh">(elegida)</span>' : '') + '</button>';
    }).join('');
    var es = elegida === estado.o;
    btnElegir.setAttribute('aria-pressed', es);
    btnElegir.innerHTML = AL.svg('check') + (es ? 'Elegida' : 'Esta es la correcta');
    var n = ids.filter(function (id) { return eleccion[id]; }).length;
    btnResumen.textContent = 'Resumen ' + n + '/' + ids.length;
  }

  function pintar() {
    AL.limpiar();
    var prop = AL.propuestas[estado.o - 1];
    esc.innerHTML = '<div class="lg o-' + prop.id + ' portal-' + estado.p + '"></div>';
    AL.armar(esc.firstChild, AL.portales[estado.p], prop);
    selPortal.value = estado.p;
    pintarTabs();
    history.replaceState(null, '', '#p=' + estado.p + '&o=' + estado.o + (h.get('z') ? '&z=' + h.get('z') : ''));
    document.title = AL.portales[estado.p].corto + ' · ' + prop.nombre + ' · Login Austral';
  }

  tabs.addEventListener('click', function (e) { var t = e.target.closest('[data-o]'); if (t) { estado.o = +t.dataset.o; pintar(); } });
  selPortal.addEventListener('change', function () { estado.p = selPortal.value; pintar(); });
  btnElegir.addEventListener('click', function () {
    if (eleccion[estado.p] === estado.o) delete eleccion[estado.p]; else eleccion[estado.p] = estado.o;
    guardar(); pintarTabs();
  });

  // Resumen: portal → opción elegida, con copia en texto para mandarlo por Teams
  var dlg = document.getElementById('resumen'), lista = document.getElementById('resumen-lista');
  function textoResumen() {
    return 'Login Austral · escena elegida por portal\n' + ids.map(function (id, i) {
      var o = eleccion[id];
      return (i + 1) + '. ' + AL.portales[id].nombre + ': ' + (o ? AL.propuestas[o - 1].nombre : 'sin elegir');
    }).join('\n');
  }
  function pintarResumen() {
    lista.innerHTML = ids.map(function (id) {
      var o = eleccion[id];
      return '<li><button type="button" data-ir="' + id + '">' + AL.portales[id].nombre + '</button>' +
        (o ? '<span class="r-op">' + AL.propuestas[o - 1].nombre + '</span>' : '<span class="r-no">Sin elegir</span>') + '</li>';
    }).join('');
  }
  btnResumen.addEventListener('click', function () { pintarResumen(); dlg.showModal(); });
  document.getElementById('resumen-x').addEventListener('click', function () { dlg.close(); });
  lista.addEventListener('click', function (e) {
    var b = e.target.closest('[data-ir]'); if (!b) return;
    estado.p = b.dataset.ir; if (eleccion[estado.p]) estado.o = eleccion[estado.p];
    dlg.close(); pintar();
  });
  document.getElementById('resumen-copiar').addEventListener('click', function () {
    var b = this, t = textoResumen();
    function listo() { b.textContent = 'Copiado'; setTimeout(function () { b.textContent = 'Copiar el resumen'; }, 1800); }
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(listo, function () { prompt('Copia el resumen:', t); });
    else prompt('Copia el resumen:', t);
  });
  document.getElementById('resumen-borrar').addEventListener('click', function () {
    if (!confirm('¿Borrar las elecciones de los 10 portales en este navegador?')) return;
    eleccion = {}; guardar(); pintarResumen(); pintarTabs();
  });

  // Modo claro u oscuro, guardado en el navegador
  var btnTema = document.getElementById('gal-tema');
  function tema(t) {
    document.documentElement.dataset.tema = t;
    try { localStorage.setItem('al-login-tema', t); } catch (e) {}
    btnTema.innerHTML = AL.svg(t === 'oscuro' ? 'sol' : 'luna') + '<span>' + (t === 'oscuro' ? 'Claro' : 'Oscuro') + '</span>';
    btnTema.setAttribute('aria-label', t === 'oscuro' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
  }
  var guardado = null; try { guardado = localStorage.getItem('al-login-tema'); } catch (e) {}
  tema(guardado || (matchMedia('(prefers-color-scheme: dark)').matches ? 'oscuro' : 'claro'));
  btnTema.addEventListener('click', function () { tema(document.documentElement.dataset.tema === 'oscuro' ? 'claro' : 'oscuro'); });

  // Zonas iluminadas o solo la vista general, guardado en el navegador
  var btnZonas = document.getElementById('gal-zonas');
  function zonas(si) {
    document.documentElement.dataset.zonas = si ? 'si' : 'no';
    try { localStorage.setItem('al-login-zonas', si ? 'si' : 'no'); } catch (e) {}
    btnZonas.setAttribute('aria-pressed', si);
    btnZonas.innerHTML = AL.svg('ojo') + '<span>' + (si ? 'Zonas iluminadas' : 'Solo vista general') + '</span>';
    btnZonas.title = si ? 'Cambiar a solo la vista general, sin iluminar los lugares' : 'Volver a iluminar los lugares de la escena';
  }
  var zGuardado = null; try { zGuardado = localStorage.getItem('al-login-zonas'); } catch (e) {}
  zonas(zGuardado !== 'no');
  btnZonas.addEventListener('click', function () { zonas(document.documentElement.dataset.zonas === 'no'); pintar(); });

  function presentar() { document.body.classList.toggle('gal-ocultar'); }
  // Teclas: 1 a 4 cambian de escena, P pasa al portal siguiente (Shift + P al anterior), H oculta la barra
  document.addEventListener('keydown', function (e) {
    if (e.target.closest('input, select') || dlg.open) return;
    if (+e.key >= 1 && +e.key <= AL.propuestas.length) { estado.o = +e.key; pintar(); }
    else if (e.key === 'p' || e.key === 'P') {
      var i = ids.indexOf(estado.p) + (e.shiftKey ? -1 : 1);
      estado.p = ids[(i + ids.length) % ids.length]; pintar();
    }
    else if (e.key === 'h' || e.key === 'H') presentar();
  });

  // Si alguien pega otro enlace (#p=…&o=…) en la misma pestaña, se muestra ese portal y esa escena
  window.addEventListener('hashchange', function () {
    var q = new URLSearchParams(location.hash.slice(1)), o = +q.get('o'), p = q.get('p');
    if (o === estado.o && p === estado.p) return;
    if (o >= 1 && o <= AL.propuestas.length) estado.o = o;
    if (AL.portales[p]) estado.p = p;
    pintar();
  });

  pintar();
})();
