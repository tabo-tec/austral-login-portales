/* Datos de los dos portales de Austral Group (módulos tomados de las capturas que mandó Bruno, 10/12/2026).
   Los números de «Tu día» son de ejemplo: el login real no muestra datos antes de ingresar. */
window.AL = window.AL || {};

AL.ic = {
  camion: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
  pedido: '<path d="M16 3h5v5"/><path d="M8 3H3v5"/><path d="M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3"/><path d="m15 9 6-6"/>',
  doc: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
  factura: '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/>',
  escudo: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  pago: '<rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/>',
  barco: '<path d="M12 10.189V14"/><path d="M12 2v3"/><path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"/><path d="M19.38 20A11.6 11.6 0 0 0 21 14l-8.188-3.639a2 2 0 0 0-1.624 0L3 14a11.6 11.6 0 0 0 2.81 7.76"/><path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>',
  caja: '<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><path d="m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7"/><path d="m7.5 4.27 9 5.15"/>',
  estante: '<path d="M3 3v18"/><path d="M21 3v18"/><path d="M3 9h18"/><path d="M3 15h18"/><rect x="6" y="4.5" width="4" height="3"/><rect x="13" y="10.5" width="5" height="3"/><rect x="6" y="16.5" width="6" height="3"/>',
  ubicacion: '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
  inventario: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
  codigo: '<path d="M3 5v14"/><path d="M8 5v14"/><path d="M12 5v14"/><path d="M17 5v14"/><path d="M21 5v14"/>',
  grafico: '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
  reloj: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  aviso: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  megafono: '<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
  usuario: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  candado: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  ojo: '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
  flecha: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  atras: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  sol: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  luna: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  hoja: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
  gota: '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>'
};
AL.svg = function (n, cls) {
  return '<svg class="ic ' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (AL.ic[n] || '') + '</svg>';
};

/* Los 10 portales (orden de la galería). Cada uno: nombre, comunicado, 5 lugares (lugar → módulo real del menú,
   de Austral-brain/kb) y, por escena, el punto [x %, y %] de cada lugar medido sobre su imagen (1672 × 941).
   Comunicados: el de Proveedores es del portal real; los demás son de ejemplo (por confirmar con Bruno). */
AL.orden = ['proveedores', 'almacenes', 'flota', 'mantflota', 'produccion', 'calidad', 'mantplanta', 'ventas', 'seguridad', 'colaborador'];
AL.portales = {};
function portal(id, nombre, corto, comunicado, lugares, puntos) {
  var escenas = {};
  Object.keys(puntos).forEach(function (e) {
    // Una escena puede ser la lista de puntos o { p: puntos, panel, foco } cuando su imagen pide otro lado para el cristal
    var d = Array.isArray(puntos[e]) ? { p: puntos[e] } : puntos[e];
    var ruta = 'img/' + id + '-' + e + '.jpg';
    escenas[e] = { img: (window.AL_IMG && window.AL_IMG[ruta]) || ruta, panel: d.panel, foco: d.foco,
      zonas: d.p.map(function (xy, i) { return [xy[0], xy[1], lugares[i][0], lugares[i][1], xy[2], xy[3]]; }) };
  });
  AL.portales[id] = { id: id, nombre: nombre, corto: corto, comunicado: comunicado, escenas: escenas };
}

portal('proveedores', 'Portal de Proveedores', 'Proveedores',
  ['Cierre Contable Ejercicio 2026', 'Revisa la fecha límite para presentar facturas, notas de débito y guías de remisión del año.'],
  [['Muelle', 'Armadores'], ['Planta', 'Informe de trabajo y Alcance Técnico'], ['Andén de recepción', 'Pedidos y Acta de Entrega'], ['Báscula', 'Transportes'], ['Garita de ingreso', 'SSO y Conflicto de Interés']],
  { maqueta: [[38, 13, 10, 8], [82, 14, 10, 13], [58, 50, 13, 12], [56, 74, 8, 11], [87, 70, 6, 11]],
    aerea: [[14, 29], [82, 18], [82, 57], [66, 79], [83, 84]],
    cenital: [[30, 14], [69, 12], [70, 50], [69, 80], [84, 78]],
    mar: [[36, 38], [60, 22], [66, 42], [75, 58], [90, 55]],
    neblina: [[37, 38], [73, 20], [63, 50], [48, 72], [74, 67]] });

portal('almacenes', 'Portal de Almacenes', 'Almacenes',
  ['Toma de inventarios', 'Revisa el cronograma de conteo de materiales de tu sede.'],
  [['Muelle de embarque', 'Embarques de exportación'], ['Recepción', 'Recepción de Materiales'], ['Racks', 'Stock de Materiales y Toma de Inventarios'], ['Patio de insumos', 'Gestión de vida útil'], ['Despacho', 'Guías de Remisión y Vale de acompañamiento']],
  { maqueta: [[37, 13], [40, 63], [70, 38], [51, 80], [92, 60]],
    aerea: [[22, 22], [67, 36], [84, 42], [30, 67], [71, 80]],
    cenital: [[34, 11], [69, 80], [74, 47], [61, 70], [91, 57]],
    mar: [[36, 37], [75, 64], [75, 40], [65, 58], [92, 47]],
    neblina: [[37, 31], [48, 72], [72, 44], [46, 61], [93, 52]] });

portal('flota', 'Portal de Flota', 'Flota',
  ['Temporada de pesca 2027-I', 'Revisa los turnos de descarga y las órdenes de operación vigentes.'],
  [['Bahía', 'Órdenes de Operaciones'], ['Tanques', 'Control de combustible'], ['Barcos de terceros', 'Compra de Materia Prima'], ['Muelle', 'Gestión de Tripulantes'], ['Chata de descarga', 'Turnos de Descarga']],
  { maqueta: [[12, 19, 7, 8], [62, 16, 8, 11], [43, 36, 9, 10], [80, 63, 9, 9], [63, 52, 11, 10]],
    aerea: [[80, 72], [93, 23], [70, 27], [80, 34], [66, 46]],
    cenital: [[22, 12], [75, 8], [43, 33], [52, 22], [42, 64]],
    mar: [[38, 68], [63, 22], [42, 40], [56, 52], [41, 57]],
    neblina: [[43, 46, 7, 8], [80, 25, 6, 6], [55, 33, 6, 8], [75, 80, 8, 10], [86, 60, 9, 9]] });

portal('mantflota', 'Portal de Mantenimiento de Flota', 'Mantenimiento Flota',
  ['Actas de veda', 'Registra las actas de veda de cada embarcación antes del cierre del mes.'],
  [['Varadero', 'Actas de Veda'], ['Barco amarrado', 'Mantenimiento Autónomo'], ['Taller naval', 'Garantías'], ['Muelle', 'Disponibilidad de Flota'], ['Astillero', 'Presupuestos CAPEX']],
  { maqueta: [[66, 47, 10, 14], [40, 56, 5, 11], [57, 14, 13, 12], [25, 12, 7, 9], [88, 28, 8, 11]],
    aerea: { panel: 'izq', foco: [.75, .5], p: [[69, 50, 8, 13], [42, 60, 4, 10], [55, 18, 12, 10], [36, 15, 5, 9], [90, 30, 8, 11]] },
    cenital: [[60, 72, 6, 14], [41, 60, 5, 13], [62, 20, 12, 16], [38, 12, 6, 10], [84, 60, 6, 16]],
    mar: [[65, 46, 10, 12], [38, 60, 7, 8], [48, 38, 10, 10], [44, 55, 6, 6], [85, 38, 10, 9]],
    neblina: [[66, 30, 6, 8], [50, 58, 9, 11], [88, 50, 10, 13], [78, 88, 8, 7], [95, 27, 5, 6]] });

portal('calidad', 'Portal de Calidad', 'Calidad',
  ['Evaluación de materia prima', 'Recuerda registrar la evaluación de cada descarga de chata.'],
  [['Chata de descarga', 'Evaluación de Materia Prima'], ['Laboratorio', 'Resultados de Análisis'], ['Línea de ensaque', 'Calidad NIR'], ['Rumas de harina', 'Evaluación de Harina (SGS)'], ['Cámaras de frío', 'Congelado']],
  { maqueta: [[82, 78, 10, 10], [48, 50, 7, 10], [60, 35, 9, 10], [25, 17, 6, 5], [82, 18, 10, 12]],
    aerea: { panel: 'izq', foco: [.75, .5], p: [[82, 80, 10, 7], [51, 60, 10, 8], [70, 40, 7, 9], [49, 38, 6, 7], [91, 30, 6, 10]] },
    cenital: [[73, 88, 8, 6], [48, 73, 8, 7], [67, 52, 5, 13], [49, 44, 7, 10], [85, 40, 9, 13]],
    mar: [[90, 80, 8, 6], [50, 59, 12, 8], [69, 46, 7, 7], [42, 45, 8, 5], [93, 38, 6, 10]],
    neblina: [[37, 49, 4, 5], [55, 53, 10, 10], [78, 58, 9, 8], [82, 80, 12, 12], [90, 40, 8, 10]] });

portal('mantplanta', 'Portal de Mantenimiento de Planta', 'Mantenimiento Planta',
  ['Avisos pendientes', 'Revisa los avisos de mantenimiento asignados a tu sede.'],
  [['Equipos de planta', 'Avisos'], ['Taller', 'Consulta ODM'], ['Camioneta de mantenimiento', 'Asignación de trabajos'], ['Chata y tubería', 'Parámetros de Descarga'], ['Caseta de mantenimiento', 'Técnicos por Sede']],
  { maqueta: [[55, 30, 12, 10], [75, 57, 10, 10], [93, 62, 4, 5], [82, 85, 10, 7], [49, 70, 6, 7]],
    aerea: { panel: 'izq', foco: [.75, .5], p: [[58, 30, 12, 9], [80, 58, 8, 10], [90, 65, 4, 5], [80, 85, 10, 7], [48, 68, 6, 7]] },
    cenital: [[58, 30, 12, 10], [68, 62, 9, 9], [77, 73, 3, 5], [68, 90, 9, 5], [43, 70, 5, 8]],
    mar: [[55, 35, 12, 8], [72, 60, 10, 9], [92, 67, 4, 4], [75, 85, 11, 6], [49, 64, 6, 6]],
    neblina: [[55, 38, 12, 8], [70, 58, 10, 10], [88, 63, 4, 4], [77, 82, 11, 7], [44, 66, 6, 7]] });

portal('ventas', 'Portal de Ventas', 'Ventas',
  ['Cierre de pedidos nacionales', 'Confirma los pedidos del mes antes del cierre de despacho.'],
  [['Carguío', 'Pedido Nacional'], ['Almacén y tanques', 'Reportes CHI'], ['Muelle de embarque', 'Shipment Simulator'], ['Patio de despacho', 'Reporte de Entrega'], ['Oficinas', 'Indicadores Power BI']],
  { maqueta: [[50, 51, 7, 8], [44, 22, 8, 10], [85, 25, 10, 12], [72, 84, 9, 6], [85, 58, 9, 10]],
    aerea: { panel: 'izq', foco: [.75, .5], p: [[47, 57, 5, 8], [45, 22, 6, 10], [86, 25, 9, 14], [62, 88, 10, 6], [80, 67, 10, 9]] },
    cenital: [[52, 72, 4, 8], [45, 28, 7, 12], [91, 40, 5, 20], [55, 90, 10, 5], [70, 80, 7, 8]],
    mar: [[51, 57, 6, 7], [40, 28, 10, 10], [86, 30, 10, 12], [64, 88, 10, 5], [85, 68, 10, 9]],
    neblina: [[45, 58, 5, 8], [38, 22, 8, 10], [82, 30, 9, 12], [65, 84, 9, 6], [82, 62, 10, 9]] });

portal('seguridad', 'Portal de Seguridad Patrimonial', 'Seguridad Patrimonial',
  ['Programación de visitas', 'Registra las visitas de la semana antes de su llegada.'],
  [['Garita', 'Gestión de ingresos'], ['Estacionamiento de visitas', 'Programación de visitas'], ['Carguío', 'Control de PPTT'], ['Carretera', 'Custodia de Transporte'], ['Muro perimétrico', 'Reportes de Inspección']],
  { maqueta: [[63, 57, 7, 7], [44, 62, 5, 9], [76, 38, 10, 8], [88, 64, 8, 10], [40, 32, 4, 8]],
    aerea: { panel: 'izq', foco: [.75, .5], p: [[61, 66, 6, 8], [46, 72, 5, 8], [70, 42, 9, 8], [88, 58, 6, 14], [45, 19, 3, 6]] },
    cenital: [[70, 77, 5, 6], [50, 82, 5, 8], [64, 54, 10, 6], [91, 60, 4, 18], [44, 30, 4, 8]],
    mar: [[70, 58, 6, 7], [60, 62, 5, 5], [64, 44, 10, 8], [90, 35, 5, 8], [91, 52, 4, 8]],
    neblina: [[74, 61, 6, 6], [57, 63, 5, 6], [65, 48, 10, 8], [93, 38, 5, 10], [36, 30, 4, 9]] });

portal('colaborador', 'Portal del Colaborador', 'Colaborador',
  ['Vacaciones 2027', 'Revisa tu programación de vacaciones y solicita tus fechas.'],
  [['Entrada del personal', 'Gestión de asistencia'], ['Comedor', 'Gestión Alimentaria'], ['Estacionamiento', 'Pase Vehicular'], ['Oficinas', 'Reserva de Estación de Trabajo'], ['Área de descanso', 'Vacaciones']],
  { maqueta: [[68, 74, 8, 7], [78, 52, 10, 9], [44, 50, 6, 9], [55, 28, 10, 9], [84, 30, 10, 6]],
    aerea: { panel: 'izq', foco: [.75, .5], p: [[64, 82, 8, 6], [72, 57, 10, 9], [42, 55, 5, 9], [52, 30, 10, 10], [80, 32, 9, 6]] },
    cenital: [[70, 85, 8, 6], [74, 65, 8, 9], [47, 52, 5, 12], [55, 30, 7, 9], [85, 35, 6, 6]],
    mar: [[68, 73, 10, 8], [82, 52, 9, 7], [43, 54, 5, 7], [51, 38, 10, 8], [82, 37, 9, 5]],
    neblina: [[63, 78, 9, 7], [80, 58, 10, 8], [42, 58, 5, 9], [49, 38, 10, 8], [82, 40, 9, 6]] });

portal('produccion', 'Portal de Producción', 'Producción',
  ['Plan de veda', 'Revisa el plan de mantenimiento de planta durante la veda.'],
  [['Planta de harina y aceite', 'Producción CHI'], ['Planta de congelado', 'Producción CHD'], ['Pozas y cocinas', 'Control de Proceso'], ['Almacén de planta', 'Requerimiento Planta'], ['Sector en veda', 'Plan de Veda']],
  { maqueta: [[52, 18, 10, 10], [85, 33, 8, 9], [45, 48, 10, 9], [67, 70, 8, 10], [91, 70, 5, 13]],
    aerea: { panel: 'izq', foco: [.75, .5], p: [[50, 18, 9, 9], [80, 32, 8, 9], [42, 46, 9, 9], [70, 72, 8, 9], [93, 72, 6, 12]] },
    cenital: [[65, 15, 12, 9], [88, 45, 7, 13], [44, 32, 8, 9], [54, 82, 10, 9], [82, 86, 7, 9]],
    mar: [[60, 26, 10, 9], [83, 42, 8, 8], [48, 55, 12, 7], [69, 80, 7, 8], [93, 80, 6, 13]],
    neblina: [[66, 30, 10, 8], [82, 47, 8, 7], [48, 55, 12, 7], [68, 77, 7, 8], [92, 78, 6, 12]] });


AL.orden = AL.orden.filter(function (id) { return AL.portales[id]; });

/* Las 4 escenas (10/12/2026, noche). Omar sacó las de render 3D (Maqueta y Neblina) y sumó la Clásica:
   foto real de Austral (kit de marca, Foto-VISION) igual para todos los portales, sin lugares que iluminar. */
AL.clasica = { img: (window.AL_IMG && window.AL_IMG['img/clasica.jpg']) || 'img/clasica.jpg', zonas: [] };
AL.propuestas = [
  { n: 1, id: 'clasica', escena: 'clasica', panel: 'izq', tinte: 'azul', foco: [.6, .5], nombre: 'Clásica', idea: 'Foto real de una embarcación de Austral en el mar.' },
  { n: 2, id: 'aerea', escena: 'aerea', panel: 'centro', tinte: 'claro', foco: [.5, .5], nombre: 'Vista aérea', idea: 'Foto aérea de la operación al amanecer.' },
  { n: 3, id: 'cenital', escena: 'cenital', panel: 'izq', tinte: 'claro', foco: [.75, .5], nombre: 'Vista cenital', idea: 'La operación vista desde arriba, como un plano real.' },
  { n: 4, id: 'mar', escena: 'mar', panel: 'izq', tinte: 'claro', foco: [.35, .5], nombre: 'Desde el mar', idea: 'Dron sobre el mar al atardecer, mirando la operación.' }
];
