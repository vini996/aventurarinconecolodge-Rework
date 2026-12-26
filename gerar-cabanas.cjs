// Gera as páginas de cada cabaña (cabana-*.html) a partir de:
//   cabanas-data.json  (textos, características e lista de fotos de cada cabaña)
//   modelo-cabana.html (o desenho da página)
// E atualiza as listas de cabañas em cabanas.html, index.html, reservas.html e sitemap.xml
// (as partes entre os marcadores <!--CABANAS-...--> e <!--/CABANAS-...-->).
// Uso:  node gerar-cabanas.cjs
const fs = require('fs');
const path = require('path');
const R = (f) => fs.readFileSync(path.join(__dirname, f), 'utf8');
const W = (f, s) => fs.writeFileSync(path.join(__dirname, f), s, 'utf8');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const cabanas = JSON.parse(R('cabanas-data.json'));
const modelo = R('modelo-cabana.html');

const ICONOS = {
  puerta: '<path d="M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17M4 21h16M14 12.5v.01"/>',
  cama: '<path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-8v5M7 11.5v.01"/>',
  personas: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 5.2a3 3 0 0 1 0 5.6M21 20c0-2.6-1.6-4.8-4-5.6"/>',
  bano: '<path d="M4 12h16v2a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-2zM6 12V6a2 2 0 0 1 3.5-1.3M7 19l-1 2M17 19l1 2"/>'
};
const ETIQUETA = { ext: 'Exterior de la cabaña', int: 'Interior de la cabaña', dormitorio: 'Dormitorio de la cabaña',
  terraza: 'Terraza de la cabaña', cocina: 'Cocina de la cabaña', piscina: 'Piscina de la cabaña', sala: 'Sala de la cabaña' };

function pagina(c, i) {
  const prev = cabanas[(i - 1 + cabanas.length) % cabanas.length];
  const sig = cabanas[(i + 1) % cabanas.length];
  const specs = c.specs.map(([ic, t]) =>
    '    <div class="cabana-spec"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' +
    (ICONOS[ic] || ICONOS.puerta) + '</svg><span>' + esc(t) + '</span></div>').join('\n');
  const detalle = c.detalle.map((p) => '    <p>' + esc(p) + '</p>').join('\n');
  const galeria = c.fotos.map((f) =>
    '    <img loading="lazy" decoding="async" src="assets/cabanas/' + c.slug + '/' + f.f + '" alt="' +
    esc((ETIQUETA[f.tipo] || 'Cabaña') + ' ' + c.nombre) + '">').join('\n');
  const capacidad = (c.specs.find(([ic]) => ic === 'personas') || [0, ''])[1];
  const datos = {
    nombre: esc(c.nombre), slug: c.slug, specs, detalle, galeria,
    tagline: esc(capacidad ? 'Cabaña para ' + capacidad.replace(/^(\d+) personas?$/, '$1 ' + (capacidad.startsWith('1 ') ? 'persona' : 'personas')) + ' en Aventura Rincón Ecolodge.' : c.resumen),
    descripcion: esc(c.detalle[0].slice(0, 155)),
    prev_slug: prev.slug, prev_nombre: esc(prev.nombre), next_slug: sig.slug, next_nombre: esc(sig.nombre)
  };
  return modelo.replace(/\{\{(\w+)\}\}/g, (m, k) => (k in datos ? datos[k] : m));
}

function tarjeta(c, i) {
  return '    <a class="cabin-card reveal reveal-delay-' + ((i % 3) + 1) + '" href="cabana-' + c.slug + '.html">\n' +
    '      <div class="cabin-card-inner">\n' +
    '        <div class="cabin-img"><img loading="lazy" decoding="async" src="assets/cabanas/' + c.slug + '/01.jpg" alt="Cabaña ' + esc(c.nombre) + '"></div>\n' +
    '        <div class="cabin-brilho"></div>\n' +
    '        <div class="cabin-info"><h3>' + esc(c.nombre) + '</h3><p>' + esc(c.resumen) + '</p><span class="cabin-ver">Ver detalles →</span></div>\n' +
    '      </div>\n    </a>';
}

function reemplazar(archivo, marca, contenido) {
  const re = new RegExp('(<!--' + marca + '-->)[\\s\\S]*?(<!--/' + marca + '-->)');
  const txt = R(archivo);
  if (!re.test(txt)) { console.log('  (sem marcador ' + marca + ' em ' + archivo + ')'); return; }
  W(archivo, txt.replace(re, (m, a, b) => a + '\n' + contenido + '\n    ' + b));
}

cabanas.forEach((c, i) => W('cabana-' + c.slug + '.html', pagina(c, i)));
reemplazar('cabanas.html', 'CABANAS-LISTA', cabanas.map(tarjeta).join('\n'));
reemplazar('index.html', 'CABANAS-LISTA', cabanas.filter((c) => c.home).map(tarjeta).join('\n'));
reemplazar('reservas.html', 'CABANAS-OPCIONES', cabanas.map((c) => '          <option>' + esc(c.nombre) + '</option>').join('\n'));
reemplazar('sitemap.xml', 'CABANAS-SITEMAP', cabanas.map((c) => '  <url><loc>https://SEU-DOMINIO.com/cabana-' + c.slug + '.html</loc></url>').join('\n'));
console.log(cabanas.length + ' páginas de cabaña geradas.');
