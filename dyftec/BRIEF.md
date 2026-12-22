# Briefing de la web nueva de dyftec

Preparado el 21/12/2026 a partir del Manual de Identidad del grupo, la propuesta de marca (pitch de diciembre), el ICP, los buyer persona, el customer journey y la web actual.

## 1. La empresa en breve

- dyftec S.L. es una empresa tecnológica de Gijón (Asturias), fundada en 2018.
- Desarrolla software para gestionar activos y su mantenimiento. Su plataforma, **dyMap**, conecta activos, documentación e intervenciones en una estructura común.
- Trabaja para tres ámbitos: sanidad, industria y proyectos o fabricación. **Sanidad es el prioritario.**
- Se vende por suscripción mensual (SaaS), no por licencia.
- Servicio completo: consultoría, desarrollo, implantación, formación y soporte.

## 2. Qué cambia con la marca nueva

| | Antes | Ahora |
|---|---|---|
| Logo | Rombo azul con círculo verde y letra anticuada | Cinta continua en degradado y `dyftec` en minúsculas |
| Significado de DyF | Apellidos del fundador | Desarrollo y Fiabilidad |
| Papel | Proveedor de software | Aliado del cliente |
| Mensaje | Funciones y pantallas | Lo que gana el cliente |
| A quién | «Empresas grandes» | Organizaciones con activos complejos, de cualquier tamaño |
| Discurso | El mismo para todos | Uno para cada persona que decide la compra |

**Idea que la web debe transmitir:** dyftec ya es fiable; ahora tiene que notarse.

## 3. Esencia y mensajes

- **Claim principal:** «Dar estructura a lo que mantiene todo en marcha.»
- **Promesa de marca:** «Ingenio para cuidar lo que importa.»
- **Uso propuesto:** el claim principal en la portada y la promesa en el cierre o en Nosotros. Ver el punto 1 de la sección 9.
- **De apoyo:** «Tecnología que acompaña.» · «Conectamos lo que importa.» · «Seguimos avanzando.»
- **Manifiesto:** «No gestionamos activos. Gestionamos inteligencia.»
- **Sanidad:** «dyftec, tecnología que cuida la salud.»
- **Propósito:** convertir datos aislados en conocimiento útil y protegido.
- **Misión:** con dyMap, conectar activos, documentación e intervenciones en una estructura común que simplifica el mantenimiento.
- **Visión:** ser referente en gestión inteligente de recursos en la Industria 4.0 y en sectores donde la trazabilidad es crítica, como el sanitario.

**Valores**
- **Orden:** la información dispersa se convierte en una estructura clara y accesible.
- **Contexto:** cada dato se vincula con su activo, su ubicación y su historia.
- **Continuidad:** el conocimiento técnico permanece aunque cambien las personas.
- **Cercanía:** soluciones adaptadas a cada organización y un soporte humano.

## 4. Tono

Claro, riguroso, cercano y útil. Frases cortas, datos concretos y términos técnicos solo cuando aportan.

- **Sí:** «dyMap vincula cada equipo con su historial de mantenimiento.» «Te explicamos qué hace la herramienta y también sus límites.»
- **No:** «La solución definitiva que revolucionará tu empresa.» «Garantizamos cero averías.»
- Sin promesas absolutas, superlativos ni jerga de moda.
- Por eso no se usa en la web el claim «Control total, eficiencia garantizada», aunque aparezca en el pitch.

## 5. Identidad visual

**Logo**
- El símbolo es una sola cinta que dibuja la d y se entrelaza con la y y la f: datos que se conectan sin cortes.
- Cabecera: `dyftec-horizontal-color` sobre fondo claro; `dyftec-horizontal-blanco` sobre fondo oscuro o foto oscurecida.
- Isotipo solo: favicon, avatar y app.
- Tamaño mínimo en pantalla: horizontal 160 px de ancho, vertical 96 px, isotipo 32 px.
- Deja aire alrededor. No lo gires, inclines, recolorees ni le añadas textos.
- dyMap y los sectores se nombran con texto en la tipografía de marca. No tienen logo propio.
- El original es una imagen pequeña ampliada. Se ve bien en cabecera y pie; no lo uses a más de unos 600 px de ancho.

**Color** (valores en `tokens.css`)
- Proporción: 60 % blanco roto, 30 % azul noche, 10 % acentos.
- El degradado va solo en el símbolo y en elementos gráficos, como filetes o fondos.
- Turquesa y orquídea no tienen contraste para texto sobre blanco (2,2:1 y 2,9:1). Sobre azul noche sí (7,8:1 y 6,0:1).

**Tipografía:** Poppins para titulares, Inter para textos e interfaz.

**Ambiente:** en `referencias/` están la portada y el cierre del Manual. Muestran el aire que se busca: azul noche, retícula fina, luces de color y filete en degradado.

**No usar** nada de la identidad verde y azul «DyfTec» con el lema «Desarrollo y Fiabilidad Tecnológica», ni Exo 2. No son de esta marca.

## 6. A quién habla la web

**Cliente ideal:** la organización que tiene muchos activos o activos complejos y hoy los lleva con Excel o herramientas poco integradas. El tamaño no es el criterio: una empresa de diez personas que mantiene cientos de equipos encaja. Incluye hospitales, clínicas, empresas que mantienen tecnología médica, industria e infraestructuras.

**Quién decide en un hospital** (perfiles ficticios de trabajo; no se nombran en la web)

| Perfil | Papel | Qué le preocupa | Qué debe encontrar en la web |
|---|---|---|---|
| Javier, jefe de Electromedicina | Promueve la compra | Equipos sin historial, auditorías, el Excel no llega | Cómo se localiza un equipo, su historial y sus preventivos |
| Elena, directora financiera | Decide el gasto | Coste total, costes ocultos | Precios claros, qué incluye cada plan, ahorro de tareas |
| David, responsable TIC | Puede vetar | Integración con el HIS, seguridad, ENS y RGPD | Página o ficha técnica: integración, despliegue y datos |

**Recorrido de compra y papel de la web**
1. Una avería o una auditoría destapa el problema. La web tiene que aparecer en la búsqueda.
2. Exploran y comparan. Buscan fichas técnicas y saber si se conecta con lo que ya tienen.
3. Evalúan. Piden demo y esperan una respuesta rápida.
4. Compran. En la sanidad pública hay licitación y pasan más de 6 meses.
5. Implantan. Preocupan la migración desde Excel y la formación.
6. Usan y renuevan. Cuenta el soporte.

## 7. Contenido del producto (de la web actual)

**Plataforma**
- Modelo de activos: sedes, edificios, salas, sistemas y equipos, con jerarquía clara.
- Mantenimiento preventivo, correctivo y regulado, con contratos, repuestos, tiempos y evidencias.
- Integración con ERP, BI, portales y sistemas clínicos.

**Capacidades**
- Activos e instalaciones: clasificación, ciclo de vida, criticidad.
- GMAO: órdenes de trabajo, incidencias, repuestos y carga de trabajo.
- Documentación unida al activo: manuales, certificados, referencias UDI y expedientes.
- Informes: disponibilidad, tiempos de respuesta, cumplimiento y recursos.

**Cumplimiento:** preparación de auditorías ISO, sistemas integrados de gestión y trazabilidad para requisitos UDI o MDR donde aplique. dyftec ayuda a cumplir; no digas que certifica.

**Sectores**
- Sanidad: parque electromédico, UCI, quirófanos.
- Industria: líneas de producción, utilidades, activos críticos de planta.
- Proyectos y fabricación: reformas complejas, fabricación de equipos, llave en mano.

**Qué gana cada uno**
- Hospital: equipos disponibles y revisados, trazabilidad para cumplir la normativa, conexión con el HIS y el ERP.
- Industria: todos los activos a la vista, menos costes de gestión, menos tareas manuales y errores.

**Precios publicados** (al mes, sin impuestos; comprobar en https://dyftec.com/es/pricing.html antes de publicar)

| | Taller | Empresa | Grupo |
|---|---|---|---|
| Precio | 49 € | 249 € | A medida |
| Usuarios a la vez / creados | 3 / 9 | 6 / 18 | 18 / 54 |
| Almacenamiento | 1 GB | 5 GB | Ampliado |
| Oficios y almacenes | 1 y 1 | Ilimitados | Ilimitados |
| Movilidad | +30 € | Incluida | Incluida |
| Personalizador de informes | +50 € | Incluido | Incluido |
| Multi-idioma | +30 € | +30 € | Incluido |
| Contabilidad (España) | +30 € | +30 € | Incluida |
| Usuario adicional a la vez | 5 € | 10 € | A medida |
| Multiempresa | No | No | Incluida |

**Hitos:** 2018, fundación en Gijón · 2020, reconocimiento del Cluster TIC Asturias en el sector sanitario · 2023, dyMap finalista en ANCES Open Innovation.

## 8. La web

**Qué conservar de la actual**
- Español e inglés.
- Acceso a clientes: https://dyftec.com/intranet/
- Formulario de demo (Mailjet): https://s6syl.mjt.lu/wgt/s6syl/0j41/form?c=80837b47
- Aviso legal y privacidad: https://dyftec.com/es/legal-privacy.html
- El aviso de cofinanciación del Ayuntamiento de Gijón por Hannover Messe 2026. Suele ser obligatorio, así que no se quita sin preguntar a dyftec.
- Las direcciones actuales, o redirecciones desde ellas, para no perder posición en Google.

**Qué mejorar**
- Hoy es una sola página larga que habla de funciones. La nueva empieza por el problema del cliente.
- Falta una página propia para hospitales y contenido para el responsable TIC.
- Falta contar quién es dyftec.
- Junto al formulario parece haberse quedado visible una nota interna sobre la casilla de privacidad. No la copies.

**Estructura propuesta** (el menú sale del Manual, más Precios)
1. **Inicio:** claim, problema, cómo lo resuelve dyMap, sectores, valores y petición de demo.
2. **dyMap:** plataforma, capacidades, integración y seguridad.
3. **Sectores:** Sanidad con página propia; Industria; Proyectos y fabricación.
4. **Precios:** tabla de planes y preguntas frecuentes.
5. **Nosotros:** historia, valores, forma de trabajar.
6. **Contacto:** formulario de demo y datos.

**Acción principal en toda la web:** «Solicitar demo». Secundaria: «Ver cómo funciona dyMap».

## 9. Por confirmar

Trabaja con lo indicado mientras no se diga otra cosa.

1. **Claim de portada.** El Manual dice «Dar estructura a lo que mantiene todo en marcha»; el pitch usa «Ingenio para cuidar lo que importa». Se usa el del Manual.
2. **Colores y tipografía.** El pitch usó tonos algo distintos y Exo 2 con DM Sans. Mandan los del Manual.
3. **«Más de 27 años de experiencia».** Es la trayectoria del fundador en TIC, no la edad de la empresa, que es de 2018. No escribas «empresa con 27 años».
4. **Piloto con un hospital público.** Existe según el Libro de Marca, pero no se sabe si se puede contar. No nombres el hospital.
5. **Certificaciones** (Desarrollador Certificado Velneo, IT Specialist – Cybersecurity): confirmar vigencia y quién es el titular.
6. **ENS, RGPD y despliegue en la nube o en servidores propios:** pedir a dyftec qué cumple y qué ofrece hoy. No afirmarlo antes.
7. **Contacto.** La web legal da Los Prados 166, Gijón, y comercial@dyftec.com. El Manual añade Edificio Impulsa, 33203 y el teléfono +34 985 262 001. Confirmar teléfono y dirección completa.
8. **Fotos e imágenes de dyMap.** No hay. Pedir capturas reales; mientras tanto, esquemas o huecos marcados, nunca capturas inventadas que parezcan reales.
9. **Logo vectorial.** Pedir el SVG o AI original si existe.
