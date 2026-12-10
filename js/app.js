/* Arriba: el portal. Abajo: «Zonas iluminadas / Solo vista general» y el modo claro u oscuro. H oculta los controles.
   Cada portal tiene una sola escena: su vista aérea propia (10/12/2026, pedido de Omar). La dirección guarda el portal: #p=flota */
(function () {
  var esc = document.querySelector('.escenario'), selPortal = document.getElementById('gal-portal');
  var ids = AL.orden, prop = AL.propuestas[0];
  var h = new URLSearchParams(location.hash.slice(1));
  var estado = { p: AL.portales[h.get('p')] ? h.get('p') : ids[0] };

  selPortal.innerHTML = ids.map(function (id) { return '<option value="' + id + '">' + AL.portales[id].nombre + '</option>'; }).join('');

  function pintar() {
    AL.limpiar();
    esc.innerHTML = '<div class="lg o-' + prop.id + ' portal-' + estado.p + '"></div>';
    AL.armar(esc.firstChild, AL.portales[estado.p], prop);
    selPortal.value = estado.p;
    history.replaceState(null, '', '#p=' + estado.p + (h.get('z') ? '&z=' + h.get('z') : '') + (h.get('ver') ? '&ver=1' : ''));
    document.title = AL.portales[estado.p].nombre + ' · Austral Group';
  }
  selPortal.addEventListener('change', function () { estado.p = selPortal.value; pintar(); });
  window.addEventListener('hashchange', function () {
    var p = new URLSearchParams(location.hash.slice(1)).get('p');
    if (AL.portales[p] && p !== estado.p) { estado.p = p; pintar(); }
  });

  // Zonas iluminadas o solo la vista general, guardado en el navegador
  var btnZonas = document.getElementById('gal-zonas');
  function zonas(si) {
    document.documentElement.dataset.zonas = si ? 'si' : 'no';
    try { localStorage.setItem('al-login-zonas', si ? 'si' : 'no'); } catch (e) {}
    btnZonas.setAttribute('aria-pressed', si);
    btnZonas.innerHTML = AL.svg('ojo') + '<span>' + (si ? 'Zonas iluminadas' : 'Solo vista general') + '</span>';
    btnZonas.title = si ? 'Cambiar a solo la vista general, sin iluminar los lugares' : 'Volver a iluminar los lugares de la escena';
  }
  var zg = null; try { zg = localStorage.getItem('al-login-zonas'); } catch (e) {}
  zonas(zg !== 'no');
  btnZonas.addEventListener('click', function () { zonas(document.documentElement.dataset.zonas === 'no'); pintar(); });

  // Modo claro u oscuro, guardado en el navegador
  var btnTema = document.getElementById('gal-tema');
  function tema(t) {
    document.documentElement.dataset.tema = t;
    try { localStorage.setItem('al-login-tema', t); } catch (e) {}
    btnTema.innerHTML = AL.svg(t === 'oscuro' ? 'sol' : 'luna') + '<span>' + (t === 'oscuro' ? 'Claro' : 'Oscuro') + '</span>';
    btnTema.setAttribute('aria-label', t === 'oscuro' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
  }
  var tg = null; try { tg = localStorage.getItem('al-login-tema'); } catch (e) {}
  tema(tg || (matchMedia('(prefers-color-scheme: dark)').matches ? 'oscuro' : 'claro'));
  btnTema.addEventListener('click', function () { tema(document.documentElement.dataset.tema === 'oscuro' ? 'claro' : 'oscuro'); });

  // Teclas: P pasa al portal siguiente (Shift + P al anterior), H oculta los controles
  document.addEventListener('keydown', function (e) {
    if (e.target.closest('input, select')) return;
    if (e.key === 'p' || e.key === 'P') { var i = ids.indexOf(estado.p) + (e.shiftKey ? -1 : 1); estado.p = ids[(i + ids.length) % ids.length]; pintar(); }
    else if (e.key === 'h' || e.key === 'H') document.body.classList.toggle('gal-ocultar');
  });

  pintar();
})();
