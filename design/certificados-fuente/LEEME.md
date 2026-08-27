# Certificados originales

Los PDF tal como los descargó Gabriel. Viven acá y no en `public/` para que no
se publiquen: son 1,7 MB que nadie descarga desde el sitio.

De acá salen los PNG de `public/certificados/`, con este tratamiento:

- Los de Alura vienen apaisados impresos sobre hoja vertical, así que se rotan
  90° y se les recorta el 5% del margen, que es donde Chrome mete el encabezado
  y el pie de impresión. El recorte es por geometría y no por color: las
  plantillas de Alura van de azul oscuro a turquesa claro, y cualquier umbral
  de luminosidad recortaba mal alguna.
- Los de IBM y Coursera ya vienen bien orientados: solo se les quita el blanco.
- Todos terminan con el lado mayor en 900px.
