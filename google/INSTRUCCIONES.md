# Recibir aportes con foto (Google, gratis y sin registro para quien aporta)

Los aportes que la gente envía desde la página se guardan en **tu** Google Drive y en **tu** planilla de Google Sheets. Quien aporta no necesita cuenta. Cada aporte aparece en el mapa apenas se envía.

## Configuración (una sola vez, unos 10 minutos)

1. Crear una planilla nueva en [sheets.new](https://sheets.new) y ponerle de nombre `Geomática Verde - Aportes`.
2. En la planilla: **Extensiones > Apps Script**.
3. Borrar lo que aparece en el editor y pegar todo el contenido de `Codigo.gs`. Guardar (ícono de disquete).
4. Arriba, elegir la función `preparar` y tocar **Ejecutar**. Google pide permisos: **Revisar permisos**, elegir tu cuenta, **Avanzado > Ir a… (no seguro)** y **Permitir**. (El aviso aparece porque el script es tuyo y no está verificado por Google.)
5. **Implementar > Nueva implementación**. En el engranaje elegir **Aplicación web**.
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier usuario**
   - Tocar **Implementar** y copiar la **URL de la aplicación web** (termina en `/exec`).
6. En el repositorio, abrir `js/datos.js` y pegar esa URL en `aportesURL: '...'`. Guardar con **Commit changes**.

Listo: en la página aparece la sección **Aportá un dato**.

## Ocultar o revisar aportes

Abrir la planilla, hoja **Aportes**. Cada aporte llega con **Aprobado = SI** y se ve en el mapa. Para ocultar uno, cambiarlo a **NO** o borrar la fila.

Si se prefiere revisar antes de publicar, en `Codigo.gs` cambiar `APROBAR_AUTOMATICO = true` por `false` y publicar una nueva versión (ver abajo). Las fotos quedan en la carpeta de Drive `Geomática Verde - Aportes`.

## Si se cambia el código del script

Después de editar `Codigo.gs`: **Implementar > Gestionar implementaciones > editar (lápiz) > Versión: Nueva versión > Implementar**. Así se mantiene la misma URL.
