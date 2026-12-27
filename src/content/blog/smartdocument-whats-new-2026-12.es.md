---
title: "SmartDocument: todas las novedades de diciembre — la IA del propio móvil resume y corrige tus documentos (1.2 a 1.4.1)"
description: "SmartDocument, la app de documentos para Android, se actualizó cuatro veces en diciembre. Resumen con IA en el dispositivo sin enviar el documento a ningún sitio, corrección por chat, conversión entre PDF e imágenes, comprimir, proteger y dividir PDF, 30 plantillas y una búsqueda en Excel que recorre todas las hojas: las novedades, con capturas."
date: 2026-12-27T10:00:00
lang: es
key: smartdocument-whats-new-2026-12
author: menew
category: ai
---

**SmartDocument** es una app de documentos para Android que hice yo mismo y publiqué en Google Play. Encuentra automáticamente los archivos de Hangul, Word, Excel, PowerPoint y PDF que hay en el móvil, los reúne y permite leerlos, editarlos y enviarlos desde una sola app. En diciembre publiqué cuatro actualizaciones. El cambio más importante es que **la IA resume y corrige los documentos sin enviarlos fuera del móvil**. Aquí resumo de una vez todo lo que ha cambiado desde la 1.2.0 del 10 de diciembre hasta la 1.4.1 del 21 de diciembre.

El uso básico está explicado aparte, en la [guía de SmartDocument](/es/blog/smartdocument-guide-2026/). Este artículo trata solo de las funciones nuevas.

## De un vistazo

| Versión | Publicación | Novedades |
|---|---|---|
| 1.2.0 | 10 de diciembre | Resumen con IA en el dispositivo (Gemini Nano), comprimir, proteger con contraseña y dividir PDF, colección de plantillas, guardar en el formato antiguo de Hangul (HWP) |
| 1.3.0 | 14 de diciembre | Resumen con IA antes de abrir el documento (bocadillos de cómic), corregir párrafos con IA, descarga de un modelo de IA para móviles sin Nano |
| 1.4.0 | 18 de diciembre | Resumen con IA dentro del documento + corrección por chat, PDF ↔ imágenes, conexión con IA en la nube (opcional) |
| 1.4.1 | 21 de diciembre | Búsqueda en Excel mejorada (todas las hojas, salto directo a la celda encontrada) |

## 1. Resumen con IA sin enviar el documento a ningún sitio

Si dudas antes de pedirle a una IA que resuma un acta o un contrato, es por una sola razón: el documento se sube al servidor de otra empresa. La IA que SmartDocument usa por defecto funciona **solo dentro del móvil**. El resumen sale incluso en modo avión.

- **Los móviles que traen Gemini Nano** (como el Galaxy Z Fold7) lo usan directamente, sin descargar nada.
- **Los móviles con 12 GB de memoria o más y sin Nano** tienen las mismas funciones tras descargar una vez el modelo de IA (2,3 GB).

El resumen se puede pedir desde dos sitios. En la lista de documentos, pulsa **«Resumen con IA»** en el menú del archivo y, antes de abrirlo, la app te muestra de qué trata con bocadillos de cómic. Si has recibido varios archivos, no hace falta abrirlos uno por uno. Con el documento abierto, pulsa el botón de resumen con IA de la parte superior.

La velocidad depende del móvil y de la longitud del documento. Estos son los tiempos que medí yo mismo. En un Fold7 con Gemini Nano, un acta de una página tardó entre 10 y 16 segundos, y un documento largo, entre 16 y 24. En un Galaxy S24 Ultra, que usa el modelo descargado, un documento corto tardó unos 27 segundos y uno largo de 24 KB, entre 80 y 90. Es más lento que la IA en la nube, pero el documento no sale del móvil.

Al ser un modelo pequeño, también tiene límites. En los documentos largos resume sobre todo la primera parte, y flojea con documentos llenos de tablas y con las traducciones. Si un resumen sale raro, avísame con «Informar de un problema con este resumen», en la misma pantalla.

## 2. Corregir el documento por chat

Desde la 1.4.0, justo debajo del resumen, puedes **corregir el documento por chat.** Dile algo como «cambia la fecha al 5 de marzo» o «haz el primer párrafo más cortés» y la IA te enseña los cambios en una tarjeta. El texto que se elimina aparece tachado en rojo y el nuevo, en color. El documento real solo cambia cuando lo revisas y pulsas **«Poner en el documento»**, y después todavía puedes deshacerlo.

<p style="text-align:center"><img src="/blog-assets/smartdocument-1-4/chat_es.jpg" alt="Pantalla de resumen con IA: arriba, un recuadro amarillo con el resumen; debajo, tras pedir 'haz el primer párrafo más cortés', una tarjeta que muestra la frase cambiada tachada en rojo" loading="lazy" style="width:100%;max-width:340px;border-radius:14px;border:1px solid rgba(128,128,128,.35)"></p>

Las peticiones que solo sustituyen texto, como «cambia A por B», no pasan por la IA: se sustituye exactamente ese texto y nada más. Es una medida para evitar que la IA toque partes que no debe.

También puedes seleccionar un párrafo en la pantalla de edición y pulsar **«Editar con IA»** (1.3.0). Se elige entre Ortografía, Más corto, Más fácil, Más cortés y Al inglés. Sirve para pulir una sola frase justo antes de enviar un correo o un escrito oficial.

## 3. Convertir entre PDF e imágenes

- **PDF → imágenes**: cada página se convierte en una imagen. El JPG se guarda directamente en la galería; elige PNG si el texto tiene que verse nítido, o ZIP para enviar muchas páginas de una vez. También puedes escoger solo las páginas que necesitas. Los documentos de Word y de Hangul se convierten en imágenes de la misma manera.
- **Imágenes → PDF**: elige fotos de la galería, de los archivos o de la cámara y júntalas en un solo PDF. También puedes «compartir» fotos desde otra app y elegir SmartDocument.

<p style="text-align:center"><img src="/blog-assets/smartdocument-1-4/pdfimg_es.jpg" alt="Ventana para guardar un PDF como imágenes: botones JPG a la galería (recomendado), PNG texto más nítido y Un archivo ZIP" loading="lazy" style="width:100%;max-width:340px;border-radius:14px;border:1px solid rgba(128,128,128,.35)"></p>

Sirve para subir como foto a un chat de grupo un aviso en PDF, o para entregar varias fotos de recibos en un único PDF. Si el PDF tiene contraseña, la introduces en ese momento y se convierte.

## 4. Comprimir, proteger y dividir PDF, y las plantillas

En la 1.2.0 aumentaron las herramientas de PDF.

- **Comprimir PDF**: reduce el tamaño de los PDF con muchas fotos. Un archivo de 1,2 MB con el que hice la prueba se quedó en 323 KB. Sirve cuando topas con el límite de tamaño de los adjuntos del correo.
- **Poner contraseña a un PDF**: lo bloquea con cifrado AES-256. Sirve para enviar archivos con datos personales, como la documentación de la regularización anual del impuesto sobre la renta.
- **Dividir PDF**: lo divide página a página o por intervalos de páginas. Sirve para enviar solo 3 páginas de un documento de 30.
- **Colección de plantillas**: incluye 30 plantillas en 4 idiomas, 12 de ellas en coreano: currículum, carta de presentación, carta de renuncia, reconocimiento de deuda, recibo, acta de reunión y otras. Rellenas unos pocos campos y se genera un documento de Hangul, Word o PDF. Los modelos legales son orientativos, así que recomiendo que un profesional revise los contratos importantes.
- **Guardar en el formato antiguo de Hangul (HWP)**: los documentos nuevos y los resultados de las conversiones se pueden guardar no solo en HWPX, sino también en el antiguo formato HWP. Sirve para entregarlos en sitios que solo aceptan HWP, como organismos públicos o centros de enseñanza.

## 5. La búsqueda en Excel ahora encuentra de verdad (1.4.1)

Me dijeron: «He abierto un Excel y la búsqueda no funciona». Al mirarlo vi que sí encontraba el texto, pero **la celda encontrada quedaba fuera de la pantalla.** La app no se desplazaba hasta las columnas de la derecha y solo buscaba en la hoja que se estaba viendo. En la 1.4.1 lo cambié así:

- Busca en todas las hojas.
- Salta directamente a la celda encontrada, tanto en horizontal como en vertical, y cambia de hoja si está en otra.
- Muestra cuántas coincidencias hay y dónde estás ahora (hoja y celda), y se pasa de una a otra con ▲▼.
- Encuentra los números aunque los escribas sin separadores. Si escribes 31234567, aparece 31,234,567. También encuentra el texto aunque los espacios no coincidan.
- Si la celda está oculta por un filtro o porque la fila o la columna está oculta, la deja a la vista.

## 6. IA en la nube, solo si tú quieres

La IA del móvil flojea con los documentos largos, las tablas y las traducciones. Para esas tareas puedes **conectar una IA en la nube con tu propia clave de API** (1.4.0). En «IA en la nube (opcional)», dentro de Ajustes, elige entre OpenAI, Gemini y Claude, o introduce tú mismo la dirección de un servidor compatible con OpenAI.

<p style="text-align:center"><img src="/blog-assets/smartdocument-1-4/cloud_es.jpg" alt="Pantalla IA en la nube (opcional) de Ajustes: interruptor Usar IA en la nube, Servicio, Modelo, Clave de API y Probar conexión" loading="lazy" style="width:100%;max-width:340px;border-radius:14px;border:1px solid rgba(128,128,128,.35)"></p>

Hay tres cosas que conviene saber.

- **Por defecto está desactivada.** Si no la activas, los documentos no salen del móvil.
- Aunque la actives, el texto del documento y tu petición solo se envían a la empresa que hayas elegido cuando usas la IA en la nube. La primera vez que envías algo aparece una ventana de consentimiento.
- La clave de API se guarda cifrada en el almacenamiento seguro del móvil. El coste lo cobra esa empresa a tu clave.

## Preguntas frecuentes

**¿Hay que pagar por las funciones de IA?** La IA del móvil es gratuita. La IA en la nube cuesta lo que cobre por su API la empresa que conectes.

**¿La IA funciona en mi móvil?** Funciona en los móviles que traen Gemini Nano o que tienen 12 GB de memoria o más. En los demás, los menús de IA no aparecen o solo se puede usar la IA en la nube. El resto de funciones (lectura, edición, herramientas de PDF, plantillas) funciona en cualquier móvil.

**¿Y si lo que corrige la IA está mal?** La IA no cambia el documento directamente. Primero te enseña los cambios, y solo se aplican cuando pulsas «Poner en el documento». Después también puedes deshacerlo.

**¿Funciona en iPhone?** De momento solo existe para Android.

## Instalación y actualización

Si ya la usas, basta con actualizarla en Play Store. Si es la primera vez, instálala desde el siguiente enlace.

**[Instalar SmartDocument desde Play Store (gratis)](https://play.google.com/store/apps/details?id=com.menewsoft.smartdocument)**

Las funciones también se presentan en la [página de SmartDocument](/en/apps/smartdocument/). Si algún documento no se abre o un resumen sale raro, avísame desde la [página de contacto](/es/contact/) y lo tendré en cuenta en la próxima actualización.
