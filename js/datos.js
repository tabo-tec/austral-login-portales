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
  { aerea: [[32, 30, 6, 3], [68, 22, 14, 9], [58, 38, 10, 6], [43, 55, 6, 9], [72, 65, 10, 10]] });

portal('almacenes', 'Portal de Almacenes', 'Almacenes',
  ['Toma de inventarios', 'Revisa el cronograma de conteo de materiales de tu sede.'],
  [['Oficina de embarques', 'Embarques de exportación'], ['Recepción', 'Recepción de Materiales'], ['Racks', 'Stock de Materiales y Toma de Inventarios'], ['Patio de insumos', 'Gestión de vida útil'], ['Despacho', 'Guías de Remisión y Vale de acompañamiento']],
  { aerea: [[62, 58, 3, 5], [69, 60, 10, 6], [90, 52, 9, 14], [94, 72, 5, 4], [82, 65, 4, 7]] });

portal('flota', 'Portal de Flota', 'Flota',
  ['Temporada de pesca 2027-I', 'Revisa los turnos de descarga y las órdenes de operación vigentes.'],
  [['Embarcación zarpando', 'Órdenes de Operaciones'], ['Tanques', 'Control de combustible'], ['Barcos de terceros', 'Compra de Materia Prima'], ['Muelle', 'Gestión de Tripulantes'], ['Chata de descarga', 'Turnos de Descarga']],
  { aerea: [[35, 63, 7, 7], [74, 38, 4, 4], [25, 38, 12, 4], [60, 37, 5, 2], [56, 49, 6, 3]] });

portal('mantflota', 'Portal de Mantenimiento de Flota', 'Mantenimiento Flota',
  ['Actas de veda', 'Registra las actas de veda de cada embarcación antes del cierre del mes.'],
  [['Varadero', 'Actas de Veda'], ['Barco amarrado', 'Mantenimiento Autónomo'], ['Taller naval', 'Garantías'], ['Muelle', 'Disponibilidad de Flota'], ['Travel lift', 'Presupuestos CAPEX']],
  { aerea: [[50, 46, 6, 6], [62, 44, 7, 7], [92, 45, 6, 12], [60, 75, 14, 8], [76, 40, 16, 18]] });

portal('calidad', 'Portal de Calidad', 'Calidad',
  ['Evaluación de materia prima', 'Recuerda registrar la evaluación de cada descarga de chata.'],
  [['Bahía de descarga', 'Evaluación de Materia Prima'], ['Laboratorio', 'Resultados de Análisis'], ['Línea de ensaque', 'Calidad NIR'], ['Rumas de harina', 'Evaluación de Harina (SGS)'], ['Cámaras de frío', 'Congelado']],
  { aerea: [[45, 29, 6, 2], [70, 63, 18, 12], [80, 30, 8, 12], [44, 47, 10, 6], [73, 22, 6, 8]] });

portal('mantplanta', 'Portal de Mantenimiento de Planta', 'Mantenimiento Planta',
  ['Avisos pendientes', 'Revisa los avisos de mantenimiento asignados a tu sede.'],
  [['Equipos de planta', 'Avisos'], ['Taller', 'Consulta ODM'], ['Camioneta de mantenimiento', 'Asignación de trabajos'], ['Bombas y tuberías', 'Parámetros de Descarga'], ['Caseta de mantenimiento', 'Técnicos por Sede']],
  { aerea: [[42, 40, 10, 12], [87, 50, 8, 15], [94, 65, 4, 4], [38, 72, 9, 6], [62, 63, 9, 11]] });

portal('ventas', 'Portal de Ventas', 'Ventas',
  ['Cierre de pedidos nacionales', 'Confirma los pedidos del mes antes del cierre de despacho.'],
  [['Carguío', 'Pedido Nacional'], ['Almacén y tanques', 'Reportes CHI'], ['Muelle de embarque', 'Shipment Simulator'], ['Patio de despacho', 'Reporte de Entrega'], ['Oficinas', 'Indicadores Power BI']],
  { aerea: [[75, 57, 4, 3], [91, 40, 7, 8], [63, 52, 9, 10], [84, 57, 4, 4], [92, 57, 6, 5]] });

portal('seguridad', 'Portal de Seguridad Patrimonial', 'Seguridad Patrimonial',
  ['Programación de visitas', 'Registra las visitas de la semana antes de su llegada.'],
  [['Garita', 'Gestión de ingresos'], ['Estacionamiento de visitas', 'Programación de visitas'], ['Control de salida', 'Control de PPTT'], ['Carretera', 'Custodia de Transporte'], ['Muro perimétrico', 'Reportes de Inspección']],
  { aerea: [[55, 42, 9, 8], [77, 43, 6, 4], [63, 49, 5, 4], [42, 68, 14, 12], [91, 40, 5, 13]] });

portal('colaborador', 'Portal del Colaborador', 'Colaborador',
  ['Vacaciones 2027', 'Revisa tu programación de vacaciones y solicita tus fechas.'],
  [['Entrada del personal', 'Gestión de asistencia'], ['Comedor', 'Gestión Alimentaria'], ['Estacionamiento', 'Pase Vehicular'], ['Oficinas', 'Reserva de Estación de Trabajo'], ['Área de descanso', 'Vacaciones']],
  { aerea: [[80, 58, 9, 5], [95, 56, 4, 5], [65, 52, 8, 5], [82, 40, 10, 9], [88, 75, 8, 8]] });

portal('produccion', 'Portal de Producción', 'Producción',
  ['Plan de veda', 'Revisa el plan de mantenimiento de planta durante la veda.'],
  [['Secadores', 'Producción CHI'], ['Planta de congelado', 'Producción CHD'], ['Pozas y cocinas', 'Control de Proceso'], ['Almacén de planta', 'Requerimiento Planta'], ['Tanques y equipos', 'Plan de Veda']],
  { aerea: [[63, 52, 13, 8], [18, 17, 9, 5], [44, 21, 9, 3], [83, 78, 13, 12], [46, 31, 6, 5]] });


AL.orden = AL.orden.filter(function (id) { return AL.portales[id]; });

/* Una sola escena por portal (10/12/2026, noche): su vista aérea propia, distinta en cada portal
   (sede, hora y ángulo diferentes). Se quitaron Clásica, Cenital y Desde el mar, y con ellas el selector. */
AL.propuestas = [
  { n: 1, id: 'aerea', escena: 'aerea', panel: 'izq', tinte: 'claro', foco: [.7, .5], nombre: 'Vista aérea', idea: 'Vista aérea propia de cada portal.' }
];
