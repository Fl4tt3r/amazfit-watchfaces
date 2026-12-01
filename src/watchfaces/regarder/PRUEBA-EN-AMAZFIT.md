# Regarder Sin Anillo — compilación para probar

Esta versión mantiene el estilo y la tipografía Inter de la esfera original, elimina las marcas exteriores de los fondos modificados, agranda los datos y amplía especialmente la hora digital. La interfaz y los nombres de las opciones de edición están traducidos al español.

## Compilar en Windows

1. Instala Node.js LTS desde https://nodejs.org/ (incluye npm).
2. Descomprime el ZIP del proyecto en una carpeta local.
3. Con conexión a Internet, ejecuta `build-regarder-windows.bat` con doble clic.
4. Busca el paquete generado en `src\watchfaces\regarder\dist`.
5. Instálalo mediante un método compatible con tu modelo y versión de Zepp OS. No fuerces la instalación si la herramienta indica que el paquete no corresponde al dispositivo.

## Importante

Este entorno no pudo ejecutar Zeus CLI ni validar un paquete instalable. La compilación debe realizarse en un PC con Windows y conexión a Internet. El proyecto declara plataforma redonda (`r`) y diseño de 480 px; confirma la compatibilidad con el Amazfit Active Max antes de instalarlo.
