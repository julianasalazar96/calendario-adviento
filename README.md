# Calendario de Adviento ❤️

Página web estática con 15 sorpresas (10 al 24 de diciembre de 2026).

## Editar los regalos

Abre `regalos.js` en cualquier editor de texto o código. Cada objeto corresponde a un día:

- `title`: título de la sorpresa.
- `message`: mensaje que verá tu novia.
- `image`: ruta de una imagen, por ejemplo `imagenes/foto-10.jpg`.
- `link`: enlace opcional a una canción, video, playlist, etc.
- `linkText`: texto que aparecerá en el enlace.

Para agregar fotos:
1. Crea una carpeta llamada `imagenes` junto a `index.html`.
2. Copia allí tus fotos.
3. En el día correspondiente escribe la ruta, por ejemplo `image: "imagenes/nosotros.jpg"`.

Guarda los cambios. Si ya publicaste la página, vuelve a subir los archivos actualizados para que se reflejen en el enlace.

## Probar en tu computador

La forma más sencilla es abrir `index.html` en el navegador. Si el navegador bloquea algo, ejecuta un servidor local desde esta carpeta:

```bash
python -m http.server 8000
```

Luego visita `http://localhost:8000`.

## Publicar en internet con GitHub Pages

1. Crea una cuenta en GitHub si no tienes una.
2. Crea un repositorio nuevo, por ejemplo `calendario-adviento`.
3. Sube `index.html`, `styles.css`, `app.js`, `regalos.js` y la carpeta `imagenes` si la usas.
4. En el repositorio entra a **Settings → Pages**.
5. En **Build and deployment**, selecciona **Deploy from a branch**.
6. Elige la rama `main` y la carpeta `/ (root)`, y guarda.
7. GitHub te dará un enlace público para compartir.

## Importante sobre el bloqueo por fecha

La página usa la zona horaria `America/Bogota` y bloquea las casillas futuras en la interfaz. Es un calendario sorpresa casual, no un sistema de seguridad: alguien con conocimientos técnicos podría alterar el reloj del dispositivo o el código del navegador. Para un bloqueo resistente a manipulaciones se necesitaría un backend que valide la fecha en un servidor.

## Cambiar el año

En `regalos.js`, cambia `year: 2026` al año que corresponda. También actualiza el año visible en `index.html`.
