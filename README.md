# dyftec · propuesta de web

Propuesta académica de rediseño de la web de dyftec S.L. con su marca nueva. **No es la web oficial** y no se publica en dyftec.com.
La página lleva `noindex` para que no salga en Google.

## Páginas
Español en la raíz e inglés en `en/` (mismos nombres de archivo). El botón EN/ES de la cabecera lleva a la misma página en el otro idioma.

### Español
- `index.html`: Inicio (portada con el hospital en 3D que enseña en 5 pasos cómo se llega a un equipo, «con Excel / con dyMap», cómo lo ordena dyMap, sala de UCI en 3D, sectores, quién decide, cómo trabajamos y demo por correo).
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
- En la web no aparece ningún dato sin confirmar: lo que no publica dyftec se ha quitado. Teléfono y dirección completa salen del Manual de Identidad de dyftec.
- Los textos en inglés siguen los nombres de la web actual de dyftec en inglés (Workshop, Business, Group; *concurrent users*, *created users*).

## Pendiente de confirmar con dyftec (no sale en la web)
1. Que el teléfono (+34 985 262 001) y la dirección del Manual siguen vigentes.
2. Nube o servidores propios, y cumplimiento de ENS y RGPD (se quitó de la ficha técnica).
3. Tiempo de respuesta a una solicitud de demo.
4. Cómo y en cuánto tiempo se migra desde Excel.
5. Permanencia y coste de implantación y formación (se quitaron esas preguntas frecuentes).
6. Si se puede contar el piloto con un hospital público.
7. Certificaciones (Velneo, IT Specialist – Cybersecurity).
8. Nombre exacto del reconocimiento de 2020 del Cluster TIC Asturias.
9. Capturas reales de dyMap y logo en SVG o AI.
10. Personas del equipo (la sección «El equipo» se quitó hasta tenerlas).
11. Si *facility management* entra como sector.
12. Cómo se amplían los usuarios creados.
13. Si dyftec quiere atender por WhatsApp.

## Cómo se genera
Las páginas interiores y la carpeta `en/` se generaron con dos scripts de apoyo a partir de `index.html`. Si se cambia un texto en español, hay que cambiarlo también en `en/`.
