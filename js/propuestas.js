/* Las 5 opciones del login (10/12/2026), todas con el formulario de cristal.
   En pantalla: logo, nombre del portal, formulario, un comunicado que se puede cerrar
   y una escena cuyos lugares se iluminan uno por uno (lugar + módulo del portal). */
(function () {
  var limpiezas = [];
  AL.limpiar = function () { limpiezas.forEach(function (f) { f(); }); limpiezas = []; };

  // La escena va en un lienzo con la proporción de la imagen que cubre la pantalla (como background-size: cover),
  // así las zonas, medidas en % de la imagen, caen siempre en su sitio.
  /* Cada lugar se ilumina con su forma real (contorno calculado en herramientas/formas.py): el objeto queda claro
     con un borde de luz y el resto de la foto se oscurece; el borde difuminado es corto para no tocar lo de al lado.
     En reposo, los contornos de los 5 lugares se ven tenues, así se sabe qué se puede iluminar.
     Animación estándar: el foco recorre los lugares, uno cada 3,4 s; se detiene con el mouse encima y se apaga al escribir. */
  var PASO = 3400, W = 1672, H = 941, n = 0;
  function cajaDe(d) {
    var xs = [], ys = [];
    d.replace(/[ML](-?\d+),(-?\d+)/g, function (_, x, y) { xs.push(+x); ys.push(+y); });
    return { x0: Math.min.apply(0, xs), x1: Math.max.apply(0, xs), y0: Math.min.apply(0, ys), y1: Math.max.apply(0, ys) };
  }
  function escena(el, datos, foco, panel, formas) {
    foco = datos.foco || foco; n++;
    var corte = panel === 'der' ? 45 : 70; // la etiqueta se abre hacia el lado libre
    var cont = el.querySelector('.esc'), id = 'm' + n;
    formas = formas || [];
    // Sin líneas: el lugar activo se aclara con una luz de borde suave y el resto se oscurece;
    // en reposo, cada lugar tiene un brillo tenue que respira, para que se sepa dónde pasar el mouse.
    var svg = formas.length ? '<svg class="esc-svg" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" aria-hidden="true">' +
      '<defs><filter id="' + id + 'f" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="14"/></filter>' +
      '<filter id="' + id + 's" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="10"/></filter>' +
      '<mask id="' + id + 'k"><rect width="' + W + '" height="' + H + '" fill="#fff"/><path class="hueco" d="" fill="#000" filter="url(#' + id + 'f)"/></mask></defs>' +
      '<rect class="velo" width="' + W + '" height="' + H + '" mask="url(#' + id + 'k)"/>' +
      '<path class="brillo" d="" filter="url(#' + id + 's)"/>' +
      '<g class="formas" filter="url(#' + id + 's)">' + formas.map(function (d, i) { return '<path class="forma" data-i="' + i + '" d="' + d + '"/>'; }).join('') + '</g>' +
      '</svg>' : '';
    cont.innerHTML = '<div class="esc-lienzo"><img class="esc-img" src="' + datos.img + '" alt="" width="' + W + '" height="' + H + '">' + svg +
      datos.zonas.map(function (z, i) {
        var c = formas[i] ? cajaDe(formas[i]) : { x0: (z[0] - 5) * W / 100, x1: (z[0] + 5) * W / 100, y0: (z[1] - 5) * H / 100, y1: (z[1] + 5) * H / 100 };
        var izq = (c.x0 + c.x1) / 2 / W * 100 > corte;
        var x = (izq ? c.x0 : c.x1) / W * 100, y = (c.y0 + c.y1) / 2 / H * 100;
        return '<button type="button" class="zona' + (izq ? ' izq' : '') + '" data-i="' + i + '" style="left:' + x + '%;top:' + y + '%" aria-label="' + z[2] + ': ' + z[3] + '">' +
          '<span class="zona-info"><b>' + z[2] + '</b><span>' + z[3] + '</span></span></button>';
      }).join('') + '</div>';
    var lienzo = cont.firstChild, AR = W / H, botones = lienzo.querySelectorAll('.zona'), caminos = lienzo.querySelectorAll('.forma');
    var hueco = lienzo.querySelector('.hueco'), borde = lienzo.querySelector('.brillo');
    function ajustar() {
      var Wc = cont.clientWidth, Hc = cont.clientHeight, w = Math.max(Wc, Hc * AR), h = w / AR;
      lienzo.style.width = w + 'px'; lienzo.style.height = h + 'px';
      lienzo.style.left = (Wc - w) * foco[0] + 'px'; lienzo.style.top = (Hc - h) * foco[1] + 'px';
    }
    ajustar();
    var ro = new ResizeObserver(ajustar); ro.observe(cont);

    var actual = -1, reloj = null, espera = null, quieto = false;
    var sinZonas = document.documentElement.dataset.zonas === 'no'; // «Solo vista general»: sin luz por lugar
    function encender(i) {
      if (!formas[i] || sinZonas) return;
      actual = i; hueco.setAttribute('d', formas[i]); borde.setAttribute('d', formas[i]);
      botones.forEach(function (b, k) { b.classList.toggle('activa', k === i); });
      caminos.forEach(function (c, k) { c.classList.toggle('activa', k === i); });
      cont.classList.add('luz-on');
    }
    function apagar() {
      actual = -1; cont.classList.remove('luz-on');
      botones.forEach(function (b) { b.classList.remove('activa'); }); caminos.forEach(function (c) { c.classList.remove('activa'); });
    }
    function detener() { clearInterval(reloj); clearTimeout(espera); reloj = espera = null; }
    function recorrer() {
      detener();
      if (quieto || !formas.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      reloj = setInterval(function () { encender((actual + 1) % formas.length); }, PASO);
    }
    function blanco(e) { return e.target.closest && e.target.closest('.forma, .zona'); }
    cont.addEventListener('mouseover', function (e) { var b = blanco(e); if (!b) return; detener(); encender(+b.dataset.i); });
    cont.addEventListener('mouseout', function (e) {
      var b = blanco(e); if (!b) return;
      var r = e.relatedTarget; if (r && r.closest && r.closest('.forma, .zona')) return;
      detener(); espera = setTimeout(recorrer, 2500);
    });
    cont.addEventListener('click', function (e) { var b = blanco(e); if (!b) return; detener(); encender(+b.dataset.i); });
    lienzo.addEventListener('focusin', function (e) { var b = e.target.closest('.zona'); if (b) { detener(); encender(+b.dataset.i); } });
    // Al escribir en el formulario, la escena se queda quieta y sin foco
    el.addEventListener('focusin', function (e) { if (e.target.closest('.c-panel')) { quieto = true; detener(); apagar(); } });

    var hs = new URLSearchParams(location.hash.slice(1));
    if (hs.get('ver')) { cont.classList.add('depurar'); quieto = true; } // #…&ver=1 marca todos los lugares (para medir)
    if (sinZonas) quieto = true;
    var z = +hs.get('z'); // para capturas: #…&z=3 deja encendido el lugar 3
    if (z) { quieto = true; encender(z - 1); }
    else if (!quieto) { espera = setTimeout(function () { encender(0); recorrer(); }, 1200); }
    limpiezas.push(function () { ro.disconnect(); detener(); });
  }

  function comunicado(el, P) {
    var c = P.comunicado;
    var div = document.createElement('div');
    div.className = 'aviso';
    div.setAttribute('role', 'status');
    div.innerHTML = AL.svg('megafono') + '<p><b>' + c[0] + '.</b> ' + c[1] + '</p>' +
      '<button type="button" class="aviso-x" aria-label="Cerrar el comunicado">×</button>';
    div.querySelector('.aviso-x').addEventListener('click', function () { div.remove(); });
    el.appendChild(div);
  }

  /* Las 5 opciones comparten el armado: escena con zonas + formulario de cristal + comunicado.
     Cada opción define su escena, dónde va el cristal (izq / der / centro) y su tinte. */
  AL.armar = function (el, P, prop) {
    var esc = prop.escena === 'clasica' ? AL.clasica : P.escenas[prop.escena], panel = esc.panel || prop.panel;
    var formas = prop.escena === 'clasica' ? [] : ((AL.formas || {})[P.id] || {})[prop.escena];
    el.innerHTML = '<div class="esc"></div><section class="c-panel pos-' + panel + ' tinte-' + prop.tinte + '"><div class="fm"></div></section>';
    escena(el, esc, prop.foco, panel, formas);
    AL.formulario(el.querySelector('.fm'), P.id);
    comunicado(el, P);
  };

})();
