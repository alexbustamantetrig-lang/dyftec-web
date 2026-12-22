# dyftec · propuesta de web

Propuesta académica de rediseño de la web de dyftec S.L. con su marca nueva. **No es la web oficial** y no se publica en dyftec.com.
La página lleva `noindex` para que no salga en Google.

## Páginas (español)
- `index.html`: Inicio (portada, problema, cómo funciona dyMap, ejemplo, sectores, personas, cómo trabajamos y demo).
- `dymap.html`: plataforma, capacidades, cumplimiento y ficha técnica para el responsable TIC.
- `sanidad.html`, `industria.html`, `proyectos-fabricacion.html`: sectores.
- `precios.html`: planes, comparativa y preguntas frecuentes.
- `nosotros.html`: manifiesto, propósito, valores, hitos y forma de trabajar.
- `contacto.html`: solicitud de demo y datos de contacto.

## Archivos
- `styles.css`: estilos. Colores y letras salen de `dyftec/tokens.css` (Manual de Identidad).
- `main.js`: cabecera, menú de móvil, ejemplo de activos, pestañas y formulario de muestra.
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
- El ejemplo de activos usa **datos inventados** y lo dice en pantalla. No es una captura de dyMap.
- El formulario es **de muestra**: comprueba los campos pero no envía nada.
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
10. Personas, cargos y fotos del equipo para Nosotros.
9. Si *facility management* entra como sector.

## Siguiente fase
Versión en inglés.
