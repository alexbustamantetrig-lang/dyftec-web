# dyftec · propuesta de web

Propuesta académica de rediseño de la web de dyftec S.L. con su marca nueva. **No es la web oficial** y no se publica en dyftec.com.
La página lleva `noindex` para que no salga en Google.

## Páginas (español)
- `index.html`: Inicio (portada con el hospital en 3D, «con Excel / con dyMap», cómo lo ordena dyMap, sala de UCI en 3D, sectores, quién decide, cómo trabajamos y demo por correo).
- `dymap.html`: plataforma, capacidades, cumplimiento y ficha técnica para el responsable TIC.
- `sanidad.html`, `industria.html`, `proyectos-fabricacion.html`: sectores.
- `precios.html`: planes, calculadora, comparativa y preguntas frecuentes.
- `nosotros.html`: manifiesto, propósito, valores, hitos y forma de trabajar.
- `contacto.html`: demo por correo y datos de contacto.

## Archivos
- `styles.css`: estilos. Colores y letras salen de `dyftec/tokens.css` (Manual de Identidad).
- `main.js`: cabecera, menú de móvil, «con Excel / con dyMap», pestañas, correo de demo y calculadora de precios.
- `escena-portada.js`: portada en 3D. Un hospital despiezado por plantas; al bajar se separan y la cinta de la marca baja hasta un equipo.
- `escena-sala.js` y `sala.js`: box de UCI en 3D. Cada equipo se pulsa y enseña su etiqueta, historial y documentos. Debajo hay una lista de botones con lo mismo (móvil, teclado o si no hay 3D).
- `vendor/`: three.js r170 y OrbitControls (licencia MIT en `vendor/three-LICENSE.txt`). Va dentro del repositorio para no depender de un CDN.
- `img/`: isotipo a tamaño web y logo de Gijón Impulsa (aviso de cofinanciación).
- `dyftec/`: brief, tokens, logos y referencias del cliente. No se toca.

## Verla en GitHub Pages
1. En GitHub: *Settings → General → Danger Zone → Change visibility → Public* (Pages gratis solo funciona en repositorios públicos).
2. *Settings → Pages → Build and deployment*: *Deploy from a branch*, rama `claude/laughing-gauss-56v7wr` (o `main` si se fusiona) y carpeta `/ (root)` → *Save*.
3. En uno o dos minutos sale la dirección: https://alexbustamantetrig-lang.github.io/dyftec-web/

## Verla en local
```
python3 -m http.server 5490
```
y abre http://localhost:5490

## Notas
- La sala y sus equipos usan **datos inventados** y lo dicen en pantalla. No es una captura de dyMap.
- La demo **no envía nada**: arma el correo y lo abre en el programa de correo de quien visita (`mailto:`), o copia el texto.
- La calculadora usa la tarifa publicada en dyftec.com y lo marca como estimación sin impuestos.
- Lo que está en amarillo en la página es `[POR CONFIRMAR]`.

## [POR CONFIRMAR] con dyftec
1. Teléfono (+34 985 262 001 según el Manual) y dirección completa (Edificio Impulsa, 33203).
2. Despliegue en la nube o en servidores propios, y cumplimiento de ENS y RGPD.
3. Tiempo de respuesta a una solicitud de demo.
4. Certificaciones (Velneo, IT Specialist – Cybersecurity): vigencia y titular.
5. Si se puede contar el piloto con un hospital público (sin nombrarlo).
6. Nombre exacto del reconocimiento de 2020 del Cluster TIC Asturias.
7. Capturas reales de dyMap y logo en SVG o AI.
8. Preguntas frecuentes de Precios: permanencia, coste de implantación y formación, migración desde Excel.
9. Personas, cargos y fotos del equipo para Nosotros.
10. Si *facility management* entra como sector.
11. Cómo se amplían los usuarios creados (topes de 9, 18 y 54) al añadir usuarios.
12. Si dyftec quiere atender por WhatsApp, y con qué número.

## Siguiente fase
Versión en inglés.
