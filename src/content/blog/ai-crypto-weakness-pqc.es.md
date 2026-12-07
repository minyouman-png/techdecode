---
title: "La IA encontró grietas en las matemáticas del cifrado: no hay peligro inmediato, ¿por qué se acelera la criptografía poscuántica?"
description: "Anthropic halló con un Claude inédito resultados sobre criptografía de retículos y, junto a OpenAI, debilidades en parte del cifrado de internet. Qué es real, qué es exageración y qué hacer ahora."
date: 2026-12-07T11:00:00
lang: es
key: ai-crypto-weakness-pqc-2026-12
author: menew
category: ai
---

Las noticias de seguridad de la semana pasada giraron casi en torno a una sola historia: **"La IA encontró debilidades en el cifrado de internet".** Si solo lees el titular, parece que las apps bancarias y de mensajería están a punto de caer. Si lees los comunicados reales y la cobertura de los principales medios, el panorama cambia. **Hoy no hay ningún cifrado roto.** Eso sí, el reloj para sustituir el cifrado que tarde o temprano habrá que cambiar se ha acelerado de forma notable. Este artículo ordena por fechas lo anunciado durante la semana, filtra las afirmaciones exageradas y explica qué conviene hacer ahora.

> Aclaración: MeNew Soft usa herramientas de IA, entre ellas Claude, para crear sus apps y juegos. Este artículo no toma partido por ninguna empresa; contrasta los comunicados con la cobertura de varios medios.

## Qué pasó en una semana

| Fecha | Quién | Qué |
|---|---|---|
| 30 de noviembre | Anthropic | Publicó **cuatro artículos teóricos sobre criptografía de retículos** elaborados con ayuda de un modelo Claude inédito |
| 1 de diciembre | Principales medios | Primeras noticias (CNBC, Malwarebytes y otros), todas subrayando que "no es una amenaza inmediata" |
| 2 de diciembre | NSA, CISA y Oficina del Director Nacional de Ciberseguridad de EE. UU. | Advirtieron del riesgo que supone para el cifrado la capacidad de la IA para resolver problemas matemáticos e instaron a migrar a criptografía poscuántica |
| 3 de diciembre | NIST (EE. UU.) | Afirmó que sigue confiando en sus propios estándares de criptografía poscuántica (según la prensa) |
| 5 de diciembre | Comunicado conjunto de OpenAI y Anthropic | Al probar modelos aún no lanzados, **cada una encontró por separado debilidades en parte del cifrado de internet** y lo notificó al Gobierno de EE. UU. |

### ① 30 de noviembre: el resultado teórico de Anthropic

Según [CNBC](https://www.cnbc.com/2026/12/01/anthropic-ai-math-security-shortcut.html), Anthropic explicó que un modelo Claude interno ayudó a encontrar un **algoritmo cuántico teórico**. Ese algoritmo puede resolver de forma más eficiente que antes los problemas matemáticos en los que se basan dos estándares poscuánticos de EE. UU.: **ML-KEM**, para el intercambio de claves, y **ML-DSA**, para la firma digital.

Lo importante viene después. Según el [resumen de Malwarebytes](https://www.malwarebytes.com/blog/ai/2026/12/can-ai-break-post-quantum-encryption-heres-what-anthropic-found), con los tamaños de clave que se usan en la práctica este método es **mucho más lento que los ataques ya conocidos.** Tampoco acelera los ataques con ordenadores convencionales. CIRG, un grupo de criptógrafos externos que revisó los artículos de antemano, consideró que el ataque "se queda muy lejos" de romper los estándares del NIST. Aun así, recomendó **"seguir con la transición a la criptografía poscuántica"** y añadió que el ataque podría mejorarse en poco tiempo.

En resumen: **se tambaleó un poco la confianza a largo plazo en el cifrado construido sobre una base matemática concreta, los "retículos estructurados".** No se rompió nada.

### ② 2 de diciembre: la advertencia del Gobierno de EE. UU.

Según [Digital Today](https://www.digitaltoday.co.kr/en/view/135618/openai-anthropic-find-new-weakness-in-internet-encryption-why-alarm-if-no-immediate-risk) y [Breach News](https://breachnews.com/research/anthropic-openai-ai-cryptography-weaknesses/), la NSA, la CISA y la Oficina del Director Nacional de Ciberseguridad de la Casa Blanca advirtieron de la amenaza para el cifrado que surge a medida que crece la capacidad de la IA para resolver problemas matemáticos. Insistieron especialmente en el ataque de **"recolectar ahora, descifrar después" (harvest now, decrypt later)**: guardar hoy los mensajes cifrados que circulan y descifrarlos más adelante con tecnología más potente. Cuanto más tiempo deba mantenerse en secreto una información, antes hay que cambiar su cifrado.

### ③ 5 de diciembre: comunicado conjunto de OpenAI y Anthropic

Aquí la historia suma otro capítulo. En un comunicado conjunto, las dos empresas explicaron que, en los últimos meses, al probar modelos aún no lanzados, **cada una encontró por separado debilidades en parte del cifrado que se usa en internet.** El comunicado se resume en tres frases clave:

- Las debilidades **estaban en las propias matemáticas desde siempre.**
- **No suponen una amenaza inmediata para el público en general.**
- **No afectan a los estándares poscuánticos publicados por el NIST.** Según el comunicado, los nuevos estándares se apoyan en otros principios matemáticos y no comparten esas debilidades. Tampoco tienen relación con los artículos sobre retículos del 30 de noviembre.

Leído al revés, significa que las debilidades están **en el cifrado clásico que hoy se usa de forma generalizada.** Por eso la conclusión del comunicado es "migrar cuanto antes a los nuevos estándares".

Según explicaron, las dos empresas notificaron de inmediato las debilidades al Gobierno de EE. UU. y acordaron con él qué publicar y cuándo. Anunciaron que completarán la migración de sus propios sistemas a criptografía poscuántica **en el primer semestre de 2027**, cuando el plan original era hacerlo "dentro de unos años". También dijeron que, antes de lanzar nuevos modelos, probarán su capacidad para atacar el cifrado e incorporarán salvaguardas para que no ayuden a desarrollar nuevos ataques contra los cifrados de uso generalizado.

## Lo que hay que tomar con pinzas

Entre lo publicado esa misma semana, mucho fue más allá de los hechos.

- **No se ha revelado "qué cifrado se debilitó".** Las dos empresas no dieron el nombre de ningún algoritmo ni publicaron artículos ni demostraciones de ataques reales. Los textos que afirman que "RSA está roto" o que "las curvas elípticas (P-256) están rotas" son rumores sin confirmar. Breach News también los califica de no verificados.
- **Titulares como "caos en la seguridad" o "código rojo"** no casan con el "no es una amenaza inmediata" del cuerpo de esas mismas noticias.
- **Los anuncios que te urgen a comprar ya productos "a prueba de cuántica"** se pueden ignorar. Malwarebytes da el mismo consejo.

## Entonces, ¿qué hay que hacer ahora?

**Los usuarios de a pie** no tienen mucho que hacer. Ni el banco, ni la mensajería, ni las contraseñas se han vuelto peligrosos hoy.

1. **Mantén actualizados** el sistema operativo, el navegador y las apps. El cambio de cifrado acaba llegando a través de las actualizaciones.
2. Usa una contraseña distinta para cada servicio y, si es posible, activa las **llaves de acceso (passkeys) y la verificación en dos pasos.**
3. Trata como phishing cualquier SMS o correo que diga "tu cifrado ha sido roto".

**Para empresas y desarrolladores**, es el momento de pasar esto de "algún día" a **"algo que hay que meter en la planificación".**

1. **Empieza por hacer un inventario de qué cifrado usas y dónde:** VPN, certificados TLS, firma de código, firmware e incluso los chips de seguridad de los dispositivos.
2. Donde esté disponible, activa el **modo híbrido** que combina el intercambio de claves clásico con ML-KEM (por ejemplo, X25519MLKEM768). Los principales navegadores y CDN ya lo admiten.
3. **Lo primero son los dispositivos de larga vida y los datos que se guardan mucho tiempo.** Un dispositivo IoT que va a durar diez años o la información que debe seguir siendo secreta durante años, como los historiales médicos y financieros, son el blanco de "recolectar ahora, descifrar después".
4. Pregunta a los proveedores de tus equipos y servicios por su **calendario de migración a criptografía poscuántica.**

## Conclusión

Lo esencial de este episodio no es que "la IA haya roto el cifrado". Es que **la IA ha empezado a cambiar la velocidad de la investigación matemática y, por eso, también se adelanta el calendario para sustituir el cifrado.** Las propias empresas de IA han reducido a menos de un año una transición que se suponía que llevaría varios. El Gobierno de EE. UU. también ha pedido oficialmente que se den prisa. No hay motivo para asustarse hoy. Pero los desarrolladores tienen ahora unos deberes que llevaban tiempo aplazando.

### Fuentes

- [CNBC — Anthropic says cryptography standards are vulnerable, but it poses no immediate threat (2026-12-01)](https://www.cnbc.com/2026/12/01/anthropic-ai-math-security-shortcut.html)
- [Malwarebytes — Can AI break post-quantum encryption? Here's what Anthropic found](https://www.malwarebytes.com/blog/ai/2026/12/can-ai-break-post-quantum-encryption-heres-what-anthropic-found)
- [Breach News — Anthropic and OpenAI confirm AI models found weaknesses in internet cryptography](https://breachnews.com/research/anthropic-openai-ai-cryptography-weaknesses/)
- [Digital Today — OpenAI, Anthropic find new weakness in internet encryption](https://www.digitaltoday.co.kr/en/view/135618/openai-anthropic-find-new-weakness-in-internet-encryption-why-alarm-if-no-immediate-risk)
- [Anthropic — Joint statement on recent advances in cryptography](https://www.anthropic.com/news/joint-statement-cryptography)
- [CIRG — Statement 1](https://cirg.org/statements/1)
