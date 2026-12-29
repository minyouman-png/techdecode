---
title: "La idea de Circulares Inteligentes: fotografías la circular del colegio y el material y las fechas pasan al calendario"
description: "Publico la idea de «Circulares Inteligentes», una app que, al fotografiar circulares escolares, la agenda del colegio o avisos de academias, extrae el material que hay que llevar, las fechas de entrega y los actos, y los convierte en calendario y lista de tareas. Explico cómo evita enviar los datos del niño fuera del móvil, qué mecanismos impiden que la IA se invente fechas y qué deberes quedan pendientes."
date: 2026-12-29T11:00:00
lang: es
key: smart-school-notice-idea-2026-12
author: menew
category: ai
---

Quien cría a un niño de primaria recibe una avalancha de papeles y avisos: circulares escolares para las familias, la agenda escolar con los avisos del día, información de extraescolares, avisos de academias, autorizaciones para salidas. Leerlos no es difícil. El problema es **olvidarlos después de leerlos**. La autorización que hay que entregar antes del jueves o el material que hay que llevar el viernes están escritos en una sola línea en mitad del texto. **Circulares Inteligentes** es la idea de una app que rescata esa línea. Es la segunda de las [9 candidatas a próxima app](/es/blog/next-smart-app-ideas-2026-12/), y todavía no he empezado a hacerla.

## Qué app es

1. Fotografías el papel, compartes el aviso desde la app del colegio o envías una captura de pantalla.
2. La app extrae tres cosas: **qué hay que entregar y hasta cuándo**, **qué hay que llevar y cuándo**, **qué acto hay y cuándo**.
3. Te enseña lo extraído al lado del texto original. Cuando lo confirmas, pasa al calendario y a la lista de tareas.
4. Te avisa la tarde anterior. «Material para mañana: zapatillas de interior, lápices de colores.»

Si tienes dos hijos, lo muestra separado por niño. El lunes por la mañana también puedes ver en una sola hoja lo que toca esa semana.

## Si ya hay apps del colegio, ¿por qué hace falta otra?

Ya hay varias apps que transmiten los avisos del colegio. Son apps como [School Together](https://apps.apple.com/kr/app/%EC%8A%A4%EC%BF%A8%ED%88%AC%EA%B2%8C%EB%8D%94-%EA%B5%AC-%EC%8A%A4%EC%BF%A8%EB%A7%98/id985000712), en la que se reciben circulares, la agenda escolar, el calendario y mensajes. Esas apps se ocupan de **transmitir**. Lo que quiere hacer Circulares Inteligentes es el paso siguiente: **ordenar**. La app del colegio, los SMS de la academia y los avisos en papel llegan cada uno a un sitio distinto, pero las tareas tienen que estar reunidas en uno solo. Por eso elijo no competir con ninguna app, sino recibir y ordenar los avisos vengan de donde vengan.

## Por qué todo se procesa solo dentro del móvil

En una circular escolar aparecen el nombre del niño, el colegio, el curso y la clase, y a veces incluso datos de salud. No subir ese contenido al servidor de otra empresa es la primera promesa de esta app. Leer la foto y extraer el contenido se hace todo dentro del móvil. La IA del móvil que lee fotos directamente ya la probé en la app de diario que estamos haciendo. En un Galaxy S24 Ultra tardó unos 40 segundos en leer y resumir tres fotos.

## Que la IA no se invente fechas

El error que más miedo da en esta app es **crear una fecha que no existe**. La IA puede inventarse fechas y materiales verosímiles. Al hacer la app de diario también vi con mis propios ojos que, al darle a la IA información de la agenda, se inventaba cosas que no habían pasado. Por eso pongo tres mecanismos.

- **Solo se usa texto que está en el original.** Se indica de qué línea del original salen cada fecha y cada material extraídos. Lo que no está en el original se descarta.
- **Las fechas se buscan primero con reglas.** Expresiones como «hasta el 3 de diciembre (jueves)» se pueden encontrar sin IA. La IA se usa solo para distinguir si esa fecha es una fecha de entrega o la de un acto.
- **Pasa al calendario después de que lo confirme una persona.** No se añade automáticamente.

Gracias a eso, las funciones básicas se pueden usar también en los móviles que no pueden ejecutar un modelo de IA, solo con reconocimiento de texto y búsqueda de fechas.

## Hacia dónde se puede ampliar

El mismo método vale para otros papeles: el recibo de los gastos de comunidad, un aviso de pago de impuestos, la notificación de una multa, la citación para un chequeo médico. En todos, lo esencial es «qué, hasta cuándo y cuánto». Si funciona bien con las circulares, se puede ampliar a **«fotografías un papel y se convierte en una tarea»**.

## Problemas que siguen sin resolver

- **La agenda escrita a mano.** Los avisos que el niño copia a mano pueden no reconocerse bien.
- **Los avisos en forma de tabla.** Con documentos de tablas grandes, como el plan de estudio semanal, el modelo pequeño del móvil flojea.
- **Fechas relativas como «el miércoles de la semana que viene».** Para calcularlas hay que saber qué día se escribió la circular.
- **Con qué frecuencia se usará.** Si será una app que se abre cada semana o una que se prueba una vez y se olvida, solo se sabrá haciéndola.

La última pregunta es la más importante. Yo mismo soy padre de un alumno de primaria, así que pienso usarla primero en mi casa durante un semestre y decidir después. Si sufres la misma molestia, me gustaría que me contaras en la [página de contacto](/es/contact/) qué avisos son los que más fácilmente se te pasan.
