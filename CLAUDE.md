# Web del Ateneo Don Bosco Handball

Sitio del club de handball de Bernal (Quilmes, Buenos Aires). Sin framework, sin build,
sin dependencias. Se publica solo con hacer push a `main` (Cloudflare Workers).

## Estructura

```
datos.js              ← TODO el contenido editable: el único archivo a tocar
index.html            ← la web completa (publicada el 20/9/2026)
manifest.webmanifest  ← datos de la app instalable
sw.js                 ← service worker (caché offline)
iconos/               ← escudo.svg (el escudo oficial, se usa en las tres páginas) e
                        íconos de la app (192, 512 y 180 px, generados desde el SVG)
fotos/                ← imágenes de la galería; fotos/sponsors/ los logos del muro;
                        fotos/rivales/ los escudos de los rivales (<nombre-en-minusculas>.png)
CLAUDE.md             ← este archivo
worker.js             ← backend mínimo: mails, votos de la MVP y prode en la base D1
migraciones/          ← esquema de la base (tablas `contactos`, `votos_mvp` y `prode`)
wrangler.jsonc        ← configuración de Cloudflare (Worker + base D1 `adb-contactos`)
plan-sponsoreo.html   ← plan de sponsoreo 2027, sin enlazar ni indexar (lee datos.js)
recetas.md            ← pedidos tipo para Claude Code
herramientas/         ← scripts de mantenimiento (sincronizar FeMeBal, planteles, logos,
                        íconos) y cómo correr el entorno local. Ver su README. No se publica.
```

## Reglas al editar

1. **Todo el contenido variable vive en `datos.js`.** Fixture, staff, categorías,
   sponsors, beneficios, álbumes de fotos, números del media kit y contacto.
   Lo comparten las dos páginas (`plan-sponsoreo.html` toma de ahí el
   contacto y las cifras), así que un cambio ahí impacta en todas. El teléfono se
   muestra desde `contacto.tel`: no escribirlo a mano en el HTML.
   Si el cambio es de contenido, se toca `datos.js` y ningún otro archivo.

2. **No agregar dependencias.** Nada de React, Tailwind, npm ni CDN de librerías.
   El sitio tiene que seguir funcionando abriendo el archivo con doble clic.

3. **No usar `localStorage` ni `sessionStorage`.** El estado vive en memoria.

4. **Colores:** siempre por variable CSS, nunca hardcodeados.
   `--tinta` #0A1428 · `--azul` #152A54 · `--rosa` #F2B7CF · `--rosa-vivo` #E4568F ·
   `--hueso` #F5F2ED. Son los del escudo; no inventar colores nuevos.

5. **Tipografías:** `Anton` para títulos, `Archivo` para texto. No sumar familias.

6. **Todo botón o link que sea espacio de sponsor lleva `data-track="nombre-del-evento"`.**
   Es lo que después se le reporta al sponsor. Si agregás un espacio nuevo, agregá el
   atributo.

7. **Fotos:** exportadas a 1600 px de ancho, JPG calidad 80 o WebP, bajo 300 KB.
   Nunca subir archivos de cámara sin comprimir: rompen la velocidad del sitio.
   Toda `<img>` de la galería lleva `loading="lazy"` y un `alt` descriptivo en castellano.

8. **Si cambia algo de `index.html`, subir `VERSION` en `sw.js`** (adb-v1 → adb-v2).
   Si no, los teléfonos que ya la tienen instalada siguen viendo la versión vieja.

9. **Accesibilidad:** contraste suficiente, foco visible, y todo lo que sea interactivo
   tiene que funcionar con teclado.

10. **Contactos:** todo formulario que pida mail lo manda a `POST /api/suscribir`
    (`worker.js`), que lo guarda en la base D1 `adb-contactos`. Nunca mandar mail,
    teléfono ni nombre a Google Analytics: `track()` recibe solo el nombre del evento.
    Si un formulario nuevo pide mail, sumar su `origen` a la lista `ORIGENES` del Worker
    y ponerle el campo trampa `<input class="trampa" name="web">`. Un cambio de esquema
    va en un archivo nuevo en `migraciones/` y se aplica con
    `npx wrangler d1 migrations apply adb-contactos --remote` antes de hacer push.

## Tono de los textos

Castellano rioplatense, voseo, en frases cortas. Nada de lenguaje corporativo ni de
signos de exclamación en cadena. El lema del club es *sensus pertinendi*: sentido de
pertenencia. Los textos hablan de la tribuna, de las familias y del barrio, no de
"experiencias" ni de "soluciones".

Cuando el texto lo manda el club, se publica con sus palabras. Se pueden sumar datos que
salen de `datos.js` (goleadoras, posiciones, cuándo es la próxima), pero no frases de
color ni remates propios: el club pidió sacar uno ("el partido de menos goles del año, y
el que más valía", 16/11/2026) porque se notaba escrito por una IA.

## Animaciones y temática

El sitio usa animaciones propias, sin librerías. Tres cuidados que ya costaron errores:

- **Nunca dejar el estado final atrás de una animación.** Lo que se ve de base tiene que ser el
  estado completo (barra entera, tarjeta visible, fila rosa); la animación solo lo recorre. Si se
  arranca invisible y la animación no corre, queda invisible para siempre.
- **`requestAnimationFrame` y `IntersectionObserver` no corren si el navegador no está pintando**
  (pestaña de fondo, panel oculto). No apoyar en ellos nada que tenga que terminar en un estado
  correcto: para eso va un `setTimeout` de respaldo, o mirar la geometría, que no depende de la
  pintura. Sí sirven para prender una animación, porque si no corren tampoco hay nada que ver.
- **Pero una animación de entrada que arranca en `opacity:0` se congela ahí.** No alcanza con
  agregarle la clase desde un `requestAnimationFrame`: si el rAF corre y la pintura no avanza, la
  animación queda parada en su primer fotograma y el panel no se ve nunca (le pasó al popup de la
  fiesta). La clase se le saca con el `animationend` y, de respaldo, con un `setTimeout` que se
  programa en el mismo momento en que se agregó: sin la clase, el elemento vuelve a su estado de
  base, que es el completo.
- **Todo se apaga con `prefers-reduced-motion`**, y lo que crea nodos ni los crea.

`DATOS.festejo` tira chispas sobre el tablero de la portada hasta su fecha `hasta`; el bloque
`marcador` de una nota las tira con `festejo:true`. `DATOS.tema` pinta la temática de temporada
entre `desde` y `hasta`. La de navidad: una guirnalda colgando de la barra de arriba y otra en
el canto de cada sección, nieve en una sola capa fija para toda la página, y nieve acumulada en
los botones y en los cantos del tablero y del popup. Todo con los colores del escudo. Para verla
fuera de fecha: `?tema=navidad` en la dirección. Las guirnaldas fuera de pantalla se pausan (son
once secciones: si titilan todas a la vez el teléfono anima cosas que nadie ve). La nieve va a
`z-index:5`, debajo de la barra (60) y del lector (100), así que no nieva sobre una nota.

La capa de nieve la arma `nevar(donde, cuantos)`, que la usan la temática (para toda la página) y
el popup. El popup necesita la suya porque va a `z-index:110` y tapa la de la página con su propio
fondo. En el celular no se la arma: el panel ocupa casi toda la pantalla, los copos quedarían en un
margen de pocos píxeles y serían treinta animaciones que nadie mira. `hayNavidad()` dice si está la
temática **y** además se pueden animar cosas: el atributo `data-tema` se pone igual con
`prefers-reduced-motion` (de ahí salen los colores y la nieve acumulada, que son quietos).

Cuatro cosas de la temática que costaron una pasada de más, y que valen para cualquier efecto
que se agregue:

- **Nada de bordes duros.** Un disco opaco de color hueso al 55 % sobre el azul da un punto gris
  y parece polvo. El copo es un núcleo blanco que se desvanece, con el halo exterior azulado: ese
  halo es lo único que se ve sobre las secciones color hueso, donde un copo blanco no existe.
- **Un copo con una sola animación es lluvia.** Son dos elementos: el de afuera cae y el de
  adentro se hamaca. Y van en tres capas de profundidad (chicos, apagados y lentos atrás; grandes,
  brillantes y desenfocados adelante), porque todos iguales se leen como una grilla de puntos.
- **Lo que se dibuja sobre un botón tiene que estar recortado por el botón.** La nieve acumulada
  va en un `::after` con el botón en `overflow:hidden`, si no se sale del pill y queda una tira
  flotando con el fondo asomando debajo. La forma va por `mask` y el color por debajo, así el
  manto puede sombrearse a sí mismo (blanco arriba, azul abajo) en vez de ser un relleno liso.
- **Un patrón que se repite no puede cortar sus propias figuras.** Los grumos del manto se dibujan
  dentro de una baldosa de 124 px: el que asoma por el borde queda cortado al ras y deja un
  escalón vertical a la vista cada 124 px. Lo mismo vale para el hilo de la guirnalda, que se
  dibuja como tres panzas a lo ancho y le pasa a cada luz, en `--baja`, la altura de esa misma
  curva: con el hilo recto y las luces en fila parece una regla con puntos.

**Contraste:** el rosa vivo sobre fondo claro da 3,1-3,5:1, así que va solo en títulos grandes,
bordes y fondos. El texto chico que era rosa vivo es `--azul` y los botones rosa llevan texto
`--tinta`. Antes de dar por terminado un cambio de color, medirlo.

## Decisiones tomadas (no volver a preguntar)

- La web completa se publicó el 20/9/2026 (antes `index.html` era una página de espera con
  cuenta regresiva y la web vivía en `web.html`, ya borrado).
- Los sponsors del muro son acuerdos 2026 agrupados por categoría; el plan de niveles es
  para 2027. Los 15 sponsors sin beneficio y los rubros repetidos quedan como legado 2026.
- La promo "diez comercios sin cargo" se sacó. No hay cantidad fija de fechas de local:
  se cuentan desde el fixture.
- El fixture por plantel se queda (entró al plan como acción a la carta). Prode y MVP por
  plantel, con el sponsor rotando entre las marcas del muro.
- Nombres de planteles como los usa el club (Primera damas, Tercera damas, Cuarta
  caballeros, Cadetas, Juniors); `division` guarda el nombre de FeMeBal.
- Grafías del cuerpo técnico según las listas del club: Szczur, Christian Gull.
- Minis e Infantiles no entran en nada por nombre (formativas).
- De Cadetas para abajo (Minis, Infantiles, Menores, Cadetas) no hay competencia entre jugadoras,
  por decisión del coordinador: `competencia:false` en `datos.js` saca al plantel de la votación
  de la figura, del prode y de las goleadoras. MVP, prode y goleadoras van de Juveniles en
  adelante.

## Sincronización automática

Hay una tarea programada de Claude Code, "Sincronizar FeMeBal y Maxi", que corre viernes,
sábado, domingo y lunes a las 22 y hace sola toda la actualización semanal: resultados,
tablas, planillas (dorsales, goles y goles por fecha), Maxihandball, verificación en el
navegador y push. Corre solo si la app de Claude está abierta; si no, se ejecuta cuando se
abre. **Falta correrla una vez a mano con "Run now"** (sección Scheduled de la barra lateral)
para que queden aceptados los permisos: la primera corrida quedó catorce horas esperando una
confirmación y no publicó nada.

## Cosas que todavía faltan

- El fixture, los horarios, los resultados y las tablas de posiciones salen de FeMeBal (femebal.com/tournament-tracker,
  Torneo Metropolitano Clausura: Mayores 1º y 3º división femenino, división C de Infantiles
  a Junior, 4º división masculino). Para actualizarlo, ver "Sincronizar con FeMeBal" en
  recetas.md. Maxihandball no está en FeMeBal: juega la Liga Maxi Handball (timbo.futbol) y se
  sincroniza con `herramientas/maxi-actualizar.js` (fixture con reprogramaciones, sede y tabla).
  El torneo de cada plantel se busca **por el título que muestra al abrirlo**, no por la posición
  de la tarjeta: la liga le agrega torneos a una categoría cuando quiere (los Super 8, el Apertura
  del año siguiente) y los índices se corren, lo que rompió la sincronización el 27/11 y otra vez
  el 14/12/2026. El índice que está en `TORNEOS` es solo una pista para no abrir seis torneos al
  pedo; si el torneo se movió, el script lo encuentra igual y avisa el número nuevo por pantalla.
  Cuando el club pase a jugar el Apertura hay que cambiar ahí los títulos (y la Primera ya no es
  1º División: FeMeBal la tiene en Liga de Honor Plata).
- Iniciación son grupos para quienes arrancan (11-13, 14-15 y 16-17 años), lunes y miércoles;
  no compiten. Horarios de entrenamiento según la planilla "Temporada 2026" (Horarios.jpeg,
  septiembre 2026).
- Logos: los 39 de la temporada 2026 ya están en `fotos/sponsors/` (exportados de los PDF
  de la carpeta de diseño `6. SPONSORS 2026/`, que está ignorada en git y no se publica).
  Si llega un logo nuevo, va ahí en PNG transparente, azul sobre fondo claro, y se
  carga en `logo` dentro de `tiers`.
- Aviso del club: `aviso` en `datos.js` pinta una barra rosa arriba de todo (etiqueta, texto y un
  botón que abre el detalle), se puede cerrar y no guarda nada, así que vuelve en la próxima
  visita. Desaparece sola pasada la fecha `hasta`. Hoy anuncia la Rifa 2026 (hasta el 30/11) con
  el texto que el club aprobó para el público: el que circuló por WhatsApp con las cantidades por
  familia y las fechas de rendición es interno y no va a la web.
- Popup del club: `popup` en `datos.js` abre un panel grande y centrado a los pocos segundos de
  entrar, armado como la placa que publica el club (encabezado, la fecha enorme, el horario, los
  puntos y un botón que abre la noticia). Se cierra con la cruz, con "Más tarde", con Escape o
  tocando afuera; mientras está abierto el tabulador no se va de adentro. Como no se guarda nada,
  vuelve en la próxima visita, así que es para un anuncio puntual y con fecha de vencimiento
  (`hasta`), no para algo permanente: para eso está la barra de `aviso`. No se abre si la
  dirección ya trae un `#` (esa persona entró a algo concreto y taparle la pantalla es una
  molestia). Para verlo fuera de fecha: `?popup=1`. Hoy anuncia la fiesta de fin de año
  (viernes 18/12, 19 hs, en el patio del club).
- Club de Beneficios: está escondido con `mostrarBeneficios: false` en `datos.js` (sección,
  menú, pie y tarjeta de la portada). Acordar cada beneficio con su comercio y pasarlo a true.
- Números reales del media kit (jugadores, familias, fechas de local).
- Link de la comunidad de WhatsApp.
- MVP y prode se guardan en D1 (`GET/POST /api/mvp` y `/api/prode`): una cookie anónima
  por persona, solo la fecha vigente de cada plantel. Antes de borrar una fecha de la MVP,
  el Worker copia el conteo a la tabla `figuras` (una fila por jugadora votada). No se
  publica en la web: es el registro del club, por si la CM se atrasa en subir el resultado.
  Se consulta con "Ver las figuras que quedaron guardadas" de recetas.md.
  La MVP cierra el viernes a las 20; el
  prode, cuando empieza el partido. Planteles de LISTAS PRESENTISMO 2026.xlsx (ignorado en
  git) más quienes jugaron dos o más partidos según las planillas de FeMeBal. `dorsales` y
  `goles` por jugadora salen de esas planillas (`herramientas/femebal-dorsales.js`); la lista
  de la MVP se ordena por dorsal. Minis e Infantiles son formativas: `jugadoras: []`, no entran
  en nada que sea por nombre. Menores, Cadetas y Juveniles muestran nombres cortos
  (`nombresCortos: true`).
  Si el club pasa a alguien de un plantel a otro, se la saca de `jugadoras` donde ya no está y
  se la suma donde ahora juega, y se la anota en `FUERA` de `femebal-dorsales.js`: si no, el
  script la vuelve a agregar en cada sincronización, porque jugó esos partidos. Los goles que
  hizo con el plantel anterior se quedan ahí (es lo que pasó). Jazmín Alarcón pasó de la Tercera
  a la Primera el 28/10/2026 y sigue jugando en Juniors; Iván Piscopo entró a la Cuarta.
- Planteles: los nombres son los del club (Primera damas, Tercera damas, Cuarta caballeros) y
  cada uno lleva `division`, el nombre de FeMeBal, que se muestra en la tabla de posiciones.
  Minis, Infantiles, Menores, Cadetas, Juveniles y Juniors son la tira de
  inferiores (mismas fechas y lugar, cada una a su hora). Cada partido puede llevar `h`
  (hora propia) y `g` (resultado "nuestros-de ellos"). Faltan: el horario de Minis, y decidir qué sponsor presenta cada plantel nuevo (sin
  `sponsor`, el marcador no muestra presentador). Un partido puede llevar `sinHora:true` (la liga
  no lo programó: se muestra "hora a confirmar"), `sinFecha:true` (le sacaron el día y todavía no
  lo reprogramaron: se muestra "fecha a confirmar" y no cuenta como próximo partido) y `sede`
  ("a confirmar" o el nombre del lugar). El número de fecha sale de la posición en `partidos`,
  porque los torneos de FeMeBal vienen en orden; los del Maxi se ordenan por día (la liga
  reprograma seguido, y una reprogramación puede correr un partido detrás de uno de ronda
  posterior), así que cada uno lleva `n` con la ronda que dice la liga.
- Maxihandball: el plantel y los dorsales salen de la lista del club (22 jugadoras); los goles,
  de la tabla de goleadoras de la liga. Julieta Zárate juega (lo confirmó el club el 28/10/2026):
  usa cualquier camiseta libre, así que se le puso la 10. Es la misma Julieta Zárate que figura
  como asistente de infantiles y que saca fotos para el club como JZ Audiovisuales.
  La liga no publica planillas por partido: en Maxi no hay goles por fecha ni ficha de partido.
- Escudos de rivales en `fotos/rivales/<nombre-del-rival-en-minusculas>.png` (44 de FeMeBal
  y 13 de Maxi). Un rival nuevo se ve con su inicial hasta que se cargue el archivo.
- Novedades: `noticias` en `datos.js`, una entrada por nota (slug, fecha, etiqueta, foto de tapa y
  un `cuerpo` de bloques: texto, destacado, foto, video de YouTube o link). Se ven como tarjetas y
  se abren en un lector; cada una tiene su link propio `#n/<slug>` para mandar por WhatsApp. Las
  fotos van en `fotos/noticias/` con las mismas reglas que la galería. Los videos de YouTube cargan
  recién cuando se tocan. Sin noticias, la sección y su link del menú no aparecen.
  **Toda nota lleva una foto de partido o de jugadores, en alta.** Si el club no manda una, se
  elige del banco: `fotos/<plantel>/` tiene las fechas ya exportadas de cada fotógrafa. Mejor una
  del plantel del que habla la nota; si no hay, una del club que sirva (una ronda antes del
  partido vale para un resumen). La tapa se recorta desde arriba, así que la foto tiene que
  funcionar en su franja superior. El escudo sobre fondo azul es el último recurso, no la opción.
  Los videos tienen que estar en YouTube (aunque sea "no listado"): las historias de Instagram
  duran 24 horas y piden cuenta, así que no sirven para la web.
- Galería: un álbum por categoría y adentro una entrada por fecha (rival, condición, fotógrafo,
  fotos), porque no siempre saca fotos la misma persona. Entran con `herramientas/fotos-galeria.js`
  desde `fotos/Partidos/<Plantel>/<fecha> <fotógrafo>/` (originales, ignoradas). Los Instagram de
  los fotógrafos van en `galeria.fotografos`. El álbum por fecha
  con sponsor queda para el plan 2027.
- Los sponsors del muro son acuerdos 2026, anteriores al plan; el plan de niveles
  arranca en 2027. Hasta entonces el muro sigue agrupado por categoría.
- El newsletter mensual se escribe en `herramientas/newsletter/<AAAA-MM>.html` (estilos en línea,
  para pegar como cuerpo del mail). El de septiembre 2026 ya está hecho y sirve de molde.
- Elegir la herramienta para mandar los mails (Brevo, MailerLite o similar) e importarle
  el CSV de contactos. Hasta entonces la lista solo se acumula en D1. Al 18/09/2026 la
  base tenía 0 contactos reales (el flujo está probado en producción): falta difundir el
  formulario; una opción es pedir el mail al votar en la MVP o el prode.
- Sede de un partido: cada categoría juega una fecha en la Casa del Handball (el estadio de
  FeMeBal) siendo local. Va como `sede` en el partido y en `herramientas/femebal-correcciones.json`
  (junto con cambios de localía u hora confirmados por el club) para que la sincronización no lo pise.
- Sponsors que presentan cada plantel: solo Primera damas (Franco Liontix), Tercera damas
  (Supermercado Magdalena) y Cuarta caballeros (Ladran Sancho) tienen; los demás no muestran
  presentador.
- El `url` de cada marca es su Instagram y sale de los posteos de agradecimiento del club;
  antes de cargarlo se entra al perfil para confirmar que existe y que es el comercio. Al
  26/09/2026 van 32 de 45. Sin url, el logo no es un link. Falta averiguar el usuario de Vale
  Trelles (@lic.kine.valetrelles_ no abre) y el de Grupo Uno (@grupouno____ tampoco).
- Las cuatro placas del fixture (Instagram) nunca llegaron como archivo; ya no hacen falta
  porque los escudos salieron de FeMeBal.

## Antes de dar por terminado un cambio

Abrir el `index.html` en el navegador y verificar que el marcador de la portada calcula
bien el próximo partido, que cada pestaña del fixture pinta sus 15 fechas y que
el visor de fotos abre y cierra con Escape.

Entre temporadas no hay próximo partido, y hay dos lugares que de base muestran algo que no
existe: el tablero de la portada (los guiones y el reloj en cero del HTML) y el prode (los dos
casilleros, el botón y la línea del sponsor). Los dos tienen su rama para ese caso —el tablero
muestra el último resultado jugado, el prode se apaga— y esas ramas tienen que seguir pisando
el estado de base. Si se toca alguno de los dos, probarlo también sin partidos por delante
(por ejemplo borrando los `partidos` de todos los planteles en una copia). La MVP no hace falta:
la cierra el Worker el viernes siguiente al partido a las 20, así que se apaga sola.
