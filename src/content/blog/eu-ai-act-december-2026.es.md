---
title: "Desde el 2 de diciembre la UE prohíbe la IA para «desnudar» fotos: qué deben revisar los desarrolladores de apps e IA"
description: "Desde el 2 de diciembre, la Ley de IA de la UE prohíbe la IA de desnudos sin consentimiento y de abuso sexual infantil, y acaba la prórroga para marcar el contenido generado por IA."
date: 2026-12-07T09:00:00
lang: es
key: eu-ai-act-december-2026
author: menew
category: regulation
---

El 2 de diciembre entró en vigor una nueva fase de la regulación de la inteligencia artificial de la Unión Europea (UE). Esta vez el alcance es limitado y claro: prohíbe por completo **la IA que crea imágenes sexuales de personas sin su consentimiento**, las llamadas apps para "desnudar" fotos (*nudify*). Ese mismo día, la obligación de marcar como "creado por IA" el contenido generado por IA empezó a aplicarse también a los servicios que ya estaban en el mercado. Si desarrollas una app con generación de imágenes o lanzas un servicio de IA para usuarios de otros países, conviene que lo revises al menos una vez.

> Este artículo recoge información general a partir de fuentes públicas y no constituye asesoramiento jurídico. Antes de aplicarlo a un servicio real, consúltalo con un profesional.

## Qué se prohíbe a partir de ahora

La modificación "Ómnibus Digital sobre IA" (Reglamento (UE) 2026/1744), publicada en el Diario Oficial en julio de este año, añadió dos supuestos al artículo 5 de la Ley de IA, el de las "prácticas de IA prohibidas". Se aplican desde el 2 de diciembre ([regulation-ai.eu](https://www.regulation-ai.eu/en/omnibus/)).

| Disposición | Qué se prohíbe |
|---|---|
| Art. 5, apartado 1, letra ba) | La IA que genera o manipula, sin el consentimiento de la persona, **imágenes, vídeos o audios realistas que muestren desnudos o actos sexuales** de una persona real identificable |
| Art. 5, apartado 1, letra bb) | La IA que genera o manipula **material de abuso sexual infantil**, aunque no se trate de una persona real |

El consentimiento debe ser **libre, específico, informado, inequívoco y explícito.** Las ediciones que no aumentan la exposición, como desenfocar, recortar, corregir el color o aumentar la resolución, no se consideran "manipulación".

### A quién afecta

- **Proveedores (la empresa que lo crea):** evidentemente, las apps cuyo fin es crear ese tipo de imágenes. Pero también las que, sin tener ese fin, **producen ese resultado de forma reiterada sin necesidad de grandes modificaciones técnicas y no cuentan con salvaguardas adecuadas.** Las medidas para corregir los usos indebidos denunciados también cuentan como salvaguardas.
- **Responsables del despliegue (quien lo usa en su actividad profesional):** les afecta si lo usan con el fin de crear ese tipo de imágenes.
- Los particulares que lo usan con fines puramente personales no entran en el ámbito de la Ley de IA. En su lugar, se aplican otras leyes, como el código penal de cada país.
- La excepción para el código abierto tampoco se aplica a estas prohibiciones.

### Multas

Infringir una prohibición puede costar **hasta 35 millones de euros o el 7 % de la facturación anual mundial.** Incumplir la obligación de marcar el contenido generado (artículo 50) puede costar hasta 15 millones de euros o el 3 %. Para las pymes existe un régimen especial que aplica la menor de las dos cantidades ([regulation-ai.eu](https://www.regulation-ai.eu/en/blog/ai-act-2-december-2026-obligations-by-role/)).

## La prórroga que también terminó ese día: la marca de "creado por IA"

El artículo 50, apartado 2, de la Ley de IA obliga a la IA generativa que produce imágenes, vídeo, audio o texto a incluir en sus resultados una **marca legible por máquina y detectable** (marcas de agua, metadatos, etc.). Los servicios lanzados a partir del 2 de agosto de este año tenían esta obligación desde el primer día. Los que ya estaban disponibles en la UE antes de esa fecha tenían de plazo hasta el 2 de diciembre, y **esa prórroga ya ha terminado.** Las funciones de asistencia que no alteran sustancialmente la entrada, como la corrección ortográfica, quedan exentas.

## ¿Afecta también a los desarrolladores de fuera de la UE?

Puede afectarles. La Ley de IA no se fija en dónde tiene su sede la empresa, sino en **si ha comercializado el sistema en el mercado de la UE o si sus resultados se usan en la UE.** El artículo 2 de la ley original, aprobada en 2024, incluye a los proveedores establecidos fuera de la UE cuando comercializan o ponen en servicio sistemas de IA en la UE. Si publicaste una app en Google Play para todo el mundo, ten en cuenta que los usuarios de la UE también pueden descargarla. Aunque la app sea gratuita, si se ofrece como parte de una actividad comercial se considera "comercializada".

Si tu app tiene funciones de generación de imágenes o vídeo, revisa al menos lo siguiente:

1. **Si es posible subir la foto de una persona real y modificar su cuerpo.** Aunque no sea intencionado, si ese resultado se produce de forma reiterada, necesitas mecanismos para impedirlo.
2. **Un canal de denuncias y un procedimiento para gestionarlas.** Recibir las denuncias de uso indebido y corregirlas forma parte en sí de las salvaguardas a las que se refiere la ley.
3. **La marca en los resultados generados.** Comprueba si dejas constancia en los metadatos o con una marca de agua de que se trata de contenido generado por IA.
4. Si adaptarte a la normativa de la UE te resulta demasiado costoso, **excluir los países de la UE de la distribución** también es una opción realista.

Las apps de MeNew Soft no tienen funciones de generación de imágenes. Aun así, cuando añadamos funciones de IA en el futuro, pienso consultar primero esta tabla.

## Lo que se ha aplazado: las obligaciones de la IA de alto riesgo

Esa misma modificación retrasó el calendario de otras obligaciones. Las de la **"IA de alto riesgo"**, la que tiene un gran impacto en las personas, como en la contratación de personal, la evaluación de solvencia crediticia o la educación, pasan de agosto de 2026 al **2 de diciembre de 2027.** La IA integrada en productos regulados, como productos sanitarios o automóviles, se aplaza al **2 de agosto de 2028.** Lo que se aplica ya son las "prohibiciones" y la "marca"; las obligaciones más pesadas llegarán dentro de uno o dos años.

## Qué hacen otros países

- **Reino Unido:** el ministro de Comercio, Jonathan Reynolds, se mostró contrario el 6 de diciembre, en una entrevista con la BBC, a las peticiones de aprobar una nueva ley de IA, con el argumento de que podría impedir que el Reino Unido acceda a la IA más avanzada que se desarrolla en el extranjero ([Crypto Briefing](https://cryptobriefing.com/uk-government-rejects-new-ai-regulation/)). Es la dirección opuesta a la de la UE.
- **Corea del Sur:** en enero de este año entró en vigor la "Ley Básica de IA", que estableció un marco para la IA de alto impacto y la obligación de etiquetar la IA generativa. No prohíbe usos concretos en bloque como hace la UE.

## Conclusión

Esta medida de la UE, más que una regulación amplia, se parece a **un ataque de precisión contra un daño muy concreto: los delitos sexuales con deepfakes.** A la mayoría de los desarrolladores de apps no les afecta. Pero en cuanto añades una función de generación de imágenes, la situación cambia. Decir "no era nuestra intención" no basta: lo que se examina es si había salvaguardas y si se gestionaban las denuncias. El centro de gravedad de la regulación se está desplazando de "qué pretendías crear" a **"qué podía salir de ahí y si lo impediste".**

### Fuentes

- [regulation-ai.eu — Digital Omnibus on AI: Regulation (EU) 2026/1744](https://www.regulation-ai.eu/en/omnibus/)
- [regulation-ai.eu — AI Act, 2 December 2026: obligations by role](https://www.regulation-ai.eu/en/blog/ai-act-2-december-2026-obligations-by-role/)
- [i10x — AI Regulation This Week (Nov 30 to Dec 6, 2026)](https://i10x.ai/news/ai-regulation-this-week-eu-nudify-ban-second-circuit-dec-6-2026)
- [Crypto Briefing — UK government prioritises AI growth, rejects calls for new AI laws](https://cryptobriefing.com/uk-government-rejects-new-ai-regulation/)
- [EUR-Lex — Regulation (EU) 2024/1689 (AI Act)](https://eur-lex.europa.eu/eli/reg/2024/1689/oj)
