# El Sapo — juego en 3D

Juego del sapo en 3D, hecho con three.js. Lanza argollas a la torre: agujeros del panel, ganchos, la ranura de 200, la boca del sapo y los agujeros de la mesa que bajan a su cajón de color.

**Jugar:** https://rickypjs.github.io/JUEGO-DE-SAPO/

## Modos de juego
Clásico · A meta (1000 / 2000 / 4000, con opción «exacto») · La vuelta · Bingo de cajones · Contrarreloj · Duelo del sapo · Por parejas · Práctica.
**Terna:** la 3.ª argolla (6.ª, 9.ª…) en el mismo sitio y en el mismo turno vale un agujero más: 3 en el 100 = 400, 3 en la ranura = 800, 3 en el sapo = 4000. En Duelo cuenta un sapo más; en La vuelta y el Bingo no aplica.
Tres dificultades: Fácil, Normal y Experto (con viento). De 1 a 4 jugadores.
El récord de cada modo y dificultad se muestra en el menú y durante la partida.

## Jugar en línea con otra persona
1. Abre el juego → **Modos** → pestaña **En línea (2 jugadores)**.
2. Uno pulsa **Crear sala** y comparte el código o el enlace (botón *Compartir enlace*).
3. El otro abre el enlace, o escribe el código y pulsa **Unirme a una sala**.
4. El anfitrión elige el modo (Clásico, A meta, La vuelta, Bingo o Duelo) y pulsa **Jugar**. Cada uno lanza en su turno desde su aparato y ve en vivo la puntería y la argolla del otro. Encima del juego aparecen los dos marcadores, cada uno con el nombre de su jugador, y se resalta el de quien lanza. Los marcadores van fuera del juego, así que no tapan la torre.

La conexión es directa entre los dos aparatos (PeerJS); la salas se anuncian con el servidor público de PeerJS, así que hace falta internet.

## Cómo se juega
Mantén pulsado sobre la torre y arrastra para apuntar. El pulso oscila: suelta cuando esté en el centro verde para que la argolla se desvíe menos. No hay que esperar a que caiga la argolla: puedes lanzar la siguiente enseguida, una tras otra.

## Instalar como app
Abre el enlace de arriba en el celular:
- **Android (Chrome):** menú de 3 puntos → *Instalar app*.
- **iPhone (Safari):** Compartir → *Añadir a pantalla de inicio*.

Después de la primera vez funciona sin internet.

## Si no ves los cambios nuevos
Pulsa el botón **Actualizar** de arriba (junto a Modos, Sonido y Reiniciar): borra la copia guardada en tu aparato y abre la versión más nueva. La versión sale en el título («v7») y abajo del menú.

Si tu copia es anterior a la versión 7 todavía no tiene el botón: abre una sola vez https://rickypjs.github.io/JUEGO-DE-SAPO/actualizar.html : borra la copia guardada en tu aparato y abre la versión nueva. Al abrir el juego, en el menú sale abajo el número de versión.

## Archivos
- `index.html` — el juego completo.
- `three.min.js` — motor 3D (three.js r128).
- `peerjs.min.js` — conexión entre jugadores (PeerJS 1.5.4).
- `fonts/`, `fonts.css` — tipografías incluidas para uso sin conexión.
- `manifest.webmanifest`, `sw.js`, `icon-*.png` — para instalarlo como app.
- `actualizar.html` — borra la copia guardada y abre la versión más nueva.

Ver `THIRD-PARTY-NOTICES.txt` para las licencias de los componentes de terceros.
