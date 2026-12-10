/* Formulario común de los dos portales: ingresar y olvido de contraseña (código y contraseña nueva).
   Es un prototipo: no guarda ni envía nada. Código de prueba: 482913. */
(function () {
  var S = function (n, c) { return AL.svg(n, c); };

  function campo(id, label, tipo, icono, extra) {
    return '<label class="fm-campo" for="' + id + '"><span class="fm-lbl">' + label + '</span>' +
      '<span class="fm-in">' + S(icono) + '<input id="' + id + '" name="' + id + '" type="' + tipo + '" ' + (extra || '') + '>' +
      (tipo === 'password' ? '<button type="button" class="fm-ver" aria-label="Mostrar u ocultar la contraseña">' + S('ojo') + '</button>' : '') +
      '</span></label>';
  }

  AL.formulario = function (host, portal, opts) {
    opts = opts || {};
    var P = AL.portales[portal];
    var uid = 'f' + Math.random().toString(36).slice(2, 7);

    var pantallas = {
      ingresar: function () {
        return '<form class="fm-form" novalidate data-p="ingresar">' +
          '<h1 class="fm-portal">' + P.nombre + '</h1>' +
          campo(uid + 'u', 'Usuario', 'text', 'usuario', 'autocomplete="username" placeholder="Tu usuario"') +
          campo(uid + 'c', 'Contraseña', 'password', 'candado', 'autocomplete="current-password" placeholder="••••••••"') +
          '<p class="fm-err" role="alert"></p>' +
          '<button class="fm-btn" type="submit">Ingresar ' + S('flecha') + '</button>' +
          '<button type="button" class="fm-link fm-olv" data-ir="olvido">¿Olvidaste tu contraseña?</button>' +
          '</form>';
      },
      olvido: function () {
        return '<form class="fm-form" novalidate data-p="olvido">' + volver('ingresar') +
          '<h1 class="fm-tit">Recupera tu contraseña</h1><p class="fm-txt">Escribe tu usuario y te enviaremos un código de 6 dígitos al correo registrado.</p>' +
          campo(uid + 'ou', 'Usuario', 'text', 'usuario', 'autocomplete="username" placeholder="Tu usuario"') +
          '<p class="fm-err" role="alert"></p><button class="fm-btn" type="submit">Enviar código ' + S('flecha') + '</button></form>';
      },
      codigo: function () {
        var cajas = ''; for (var i = 0; i < 6; i++) cajas += '<input class="fm-dig" inputmode="numeric" maxlength="1" aria-label="Dígito ' + (i + 1) + '" id="' + uid + 'd' + i + '">';
        return '<form class="fm-form" novalidate data-p="codigo">' + volver('olvido') +
          '<h1 class="fm-tit">Revisa tu correo</h1><p class="fm-txt">Escribe el código de 6 dígitos que te enviamos. Vence en 10 minutos.</p>' +
          '<div class="fm-digs">' + cajas + '</div><p class="fm-demo">Código de prueba: 482913</p>' +
          '<p class="fm-err" role="alert"></p><button class="fm-btn" type="submit">Validar código ' + S('flecha') + '</button></form>';
      },
      nueva: function () {
        return '<form class="fm-form" novalidate data-p="nueva">' +
          '<h1 class="fm-tit">Crea tu nueva contraseña</h1><p class="fm-txt">Mínimo 8 caracteres, con una mayúscula y un número.</p>' +
          campo(uid + 'n1', 'Contraseña nueva', 'password', 'candado', 'autocomplete="new-password"') +
          campo(uid + 'n2', 'Repite la contraseña', 'password', 'candado', 'autocomplete="new-password"') +
          '<p class="fm-err" role="alert"></p><button class="fm-btn" type="submit">Guardar contraseña ' + S('flecha') + '</button></form>';
      },
      lista: function () {
        return '<div class="fm-form fm-centro" data-p="lista"><span class="fm-okic">' + S('check') + '</span>' +
          '<h1 class="fm-tit">Contraseña actualizada</h1><p class="fm-txt">Ya puedes ingresar al ' + P.nombre + ' con tu nueva contraseña.</p>' +
          '<button class="fm-btn" type="button" data-ir="ingresar">Volver a ingresar ' + S('flecha') + '</button></div>';
      },
      entrando: function () {
        return '<div class="fm-form fm-centro" data-p="entrando"><span class="fm-spin" aria-hidden="true"></span>' +
          '<h1 class="fm-tit">Bienvenido al ' + P.nombre + '</h1><p class="fm-txt">Estamos cargando tus módulos…</p>' +
          '<button class="fm-link" type="button" data-ir="ingresar">Volver al login</button></div>';
      }
    };
    function volver(a) { return '<button type="button" class="fm-volver" data-ir="' + a + '">' + S('atras') + ' Volver</button>'; }

    function ir(nombre) {
      host.innerHTML = pantallas[nombre]();
      host.dataset.pantalla = nombre;
      var f = host.querySelector('input:not([type=checkbox])'); if (f && nombre !== 'ingresar') f.focus();
      if (opts.onPantalla) opts.onPantalla(nombre);
    }

    host.addEventListener('click', function (e) {
      var b = e.target.closest('[data-ir]'); if (b) { e.preventDefault(); ir(b.dataset.ir); return; }
      var v = e.target.closest('.fm-ver');
      if (v) { var i = v.parentNode.querySelector('input'); i.type = i.type === 'password' ? 'text' : 'password'; }
      if (e.target.closest('[data-reg]')) { e.preventDefault(); var err = host.querySelector('.fm-err'); err.className = 'fm-err fm-info'; err.textContent = 'En el portal real aquí se abre la solicitud de registro de proveedor.'; }
    });
    host.addEventListener('input', function (e) {
      if (e.target.classList.contains('fm-dig')) {
        e.target.value = e.target.value.replace(/\D/g, '');
        if (e.target.value && e.target.nextElementSibling) e.target.nextElementSibling.focus();
      }
    });
    host.addEventListener('keydown', function (e) {
      if (e.target.classList.contains('fm-dig') && e.key === 'Backspace' && !e.target.value && e.target.previousElementSibling) e.target.previousElementSibling.focus();
    });
    host.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = e.target, p = f.dataset.p, err = f.querySelector('.fm-err');
      var vals = [].map.call(f.querySelectorAll('input:not([type=checkbox])'), function (i) { return i.value.trim(); });
      function mal(t) { err.className = 'fm-err'; err.textContent = t; }
      if (p === 'ingresar') { if (!vals[0] || !vals[1]) return mal('Escribe tu usuario y tu contraseña.'); ir('entrando'); }
      if (p === 'olvido') { if (!vals[0]) return mal('Escribe tu usuario.'); ir('codigo'); }
      if (p === 'codigo') { if (vals.join('') !== '482913') return mal('El código no es correcto. Revisa el correo o pide uno nuevo.'); ir('nueva'); }
      if (p === 'nueva') {
        if (vals[0].length < 8 || !/[A-Z]/.test(vals[0]) || !/\d/.test(vals[0])) return mal('La contraseña necesita 8 caracteres, una mayúscula y un número.');
        if (vals[0] !== vals[1]) return mal('Las dos contraseñas no coinciden.');
        ir('lista');
      }
    });

    ir('ingresar');
    return { ir: ir };
  };
})();
