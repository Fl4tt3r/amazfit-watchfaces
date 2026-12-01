# Regarder Sin Anillo — esfera personalizada

Esfera minimalista personalizable para relojes Zepp OS redondos.

## Cambios respecto de la versión original

- Se quitaron las marcas/anillo exterior de los fondos modificados.
- Se conservaron el estilo, la tipografía Inter y la disposición general.
- Se agrandaron los widgets de información: textos secundarios de 18 a 20 px y principales de 24 a 28 px.
- La hora digital tiene un widget especial más grande: 38 px para la hora y 20 px para el texto secundario.
- Se mantienen cuatro espacios de información configurables desde la edición de la esfera.
- Se añadieron opciones de BioCharge, tiempo de recuperación, preparación (readiness), alarma y reloj mundial.
- Se conserva el modo AOD (pantalla siempre encendida).

## Información configurable

Fecha, pasos, hora digital, batería, sueño, calorías, frecuencia cardíaca, PAI total, clima, salida/puesta del sol, BioCharge, tiempo de recuperación, preparación, alarma, reloj mundial o espacio vacío.

La disponibilidad de algunos datos depende del modelo de reloj y de la versión de Zepp OS.

## Compilar en Windows

1. Instala Node.js LTS desde https://nodejs.org/ (incluye npm).
2. Descomprime el ZIP en una carpeta local.
3. Con conexión a Internet, ejecuta `build-regarder-windows.bat`.
4. Revisa la carpeta `src/watchfaces/regarder/dist` y utiliza el paquete generado para tu dispositivo.
5. Instálalo únicamente mediante un método compatible con tu modelo y versión de Zepp OS.

## Compatibilidad

El proyecto declara una plataforma redonda (`r`) y un diseño de 480 px. La compatibilidad concreta con el Amazfit Active Max debe confirmarse con una compilación válida y el método de instalación adecuado. No fuerces la instalación si la herramienta indica que el paquete no corresponde al dispositivo.

## Créditos

Basado en el proyecto Regarder de novvember: https://github.com/novvember/amazfit-watchfaces
