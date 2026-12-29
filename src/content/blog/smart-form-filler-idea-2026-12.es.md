---
title: "La idea de Formularios Inteligentes: ¿y si el móvil rellenara por ti los huecos de las solicitudes en Hangul (hwp)?"
description: "Publico la idea de «Formularios Inteligentes», una app para dejar de escribir el nombre, la dirección y el teléfono en cada solicitud. Explico cómo busca y rellena los huecos de formularios en Hangul, Word y PDF, por qué el número de identidad no sale del móvil, por qué los archivos de Hangul son difíciles y qué problemas siguen sin resolver."
date: 2026-12-29T10:00:00
lang: es
key: smart-form-filler-idea-2026-12
author: menew
category: ai
---

La solicitud de actividades extraescolares del colegio, una autorización para la oficina municipal, los papeles de incorporación a una empresa. El formulario cambia, pero lo que se escribe es casi siempre lo mismo: nombre, fecha de nacimiento, dirección, teléfono, número de cuenta. **Formularios Inteligentes** es la idea de una app para acabar con esa repetición. Es la primera de las [9 candidatas a próxima app](/es/blog/next-smart-app-ideas-2026-12/), y aquí cuento cómo la imagino antes de empezar a hacerla.

## Qué app es

1. Guardas tus datos una sola vez. Si tienes familia, los de cada persona van por separado.
2. Abres el formulario que has recibido: Hangul (hwp o hwpx), Word, PDF o la foto de un papel. Hangul es el procesador de textos habitual en las administraciones públicas y los centros de enseñanza de Corea, y hwp es su formato.
3. La app busca los huecos y te enseña qué va a poner en cada uno. «Nombre y apellidos → Hong Gildong», «Dirección → ciudad de ○○ …».
4. Lo revisas, pulsas y sale el archivo relleno. Lo envías tal cual o lo imprimes.

Lo que la app rellena **se enseña siempre antes de ponerlo.** Es el mismo principio que sigue la corrección con IA de [SmartDocument](/en/apps/smartdocument/). Un documento oficial se devuelve por una sola letra mal puesta.

## Por qué todo se procesa solo dentro del móvil

En una solicitud van el número de identidad, la dirección de casa y el número de cuenta. Son los datos que más reparo da subir a una IA en la nube. Formularios Inteligentes trata tanto tus datos como el archivo del formulario solo dentro del móvil. En esta app, «sin subir nada» no es un adorno: es la razón misma para usarla.

## Por qué los formularios de Hangul son difíciles

Ya existen servicios que rellenan formularios en PDF con IA. Un ejemplo es la [función de IA para rellenar formularios de WPS](https://www.wps.com/feature/ko-KR/ai-form-filler/). Pero en Corea los formularios de las administraciones y los colegios son, en su mayoría, archivos de Hangul, y no he encontrado ninguna app que rellene en el móvil formularios de Hangul (dentro de lo que busqué en diciembre de 2026).

Hay un motivo. En un archivo de Hangul, aunque cambies una sola letra, el formato del párrafo, la estructura de celdas de las tablas y la información de saltos de línea tienen que seguir cuadrando entre sí. Si la IA reescribe el archivo entero, es fácil que se rompan las tablas o que aparezca un aviso de archivo dañado. Nosotros tomamos otro camino. El [editor web de Hangul](/apps/hwp/) de MeNew Soft **deja intacta la estructura del archivo original y solo sustituye el texto que ha cambiado.** Formularios Inteligentes usa el mismo método. La IA solo decide «qué va en esta casilla», y de modificar el archivo se encarga un editor ya probado.

## Lo que hace la IA y lo que no hace

- **Lo que hace**: lee el nombre de la casilla y lo empareja con el dato tuyo que corresponde. Reconoce que «Nombre y apellidos», «Nombre» y «Solicitante» son la misma casilla.
- **Lo que no hace**: no se inventa el contenido. Las casillas para las que no tiene datos tuyos las deja en blanco y te pregunta.

Las casillas evidentes, como «Nombre y apellidos», se pueden emparejar sin IA, solo con una lista de palabras. Por eso pienso hacer que las funciones básicas funcionen también en los móviles que no pueden ejecutar un modelo de IA.

## Problemas que siguen sin resolver

- **Firma y sello.** Poner una firma manuscrita se puede, pero hay muchos sitios que no aceptan firmas electrónicas.
- **Casillas de verificación y círculos.** El «marque con un ○ lo que corresponda» tiene una forma distinta en cada formulario y es difícil de encontrar automáticamente.
- **Fotos de papel.** Al superponer texto sobre una foto, es fácil que las líneas no coincidan. Al principio es más seguro tratar solo formularios en archivo.
- **El formato hwp antiguo.** Hay que convertirlo a hwpx, rellenarlo y volver a guardarlo en hwp. Hay que comprobar formulario por formulario si el aspecto se mantiene en ese proceso.

## Cómo empezar

No voy a hacer enseguida una app aparte: quiero probarlo primero como **un solo botón, «Rellenar con mis datos», dentro de SmartDocument.** Si empiezo por las 30 plantillas que ya incluye, sabemos dónde está cada casilla y no hay forma de equivocarse. Después lo amplío a formularios hechos por otros.

Si entre los formularios que usas a menudo hay alguno del que pienses «ojalá este se rellenara solo», me gustaría que me lo contaras en la [página de contacto](/es/contact/). Empezaré las pruebas por ese formulario.
