---
title: "Los nuevos modelos de IA de diciembre: Claude Opus 5.6 y Sonnet 5.6, GPT-Ada, Gemini Helium y Mistral 5, precios y características"
description: "Entre el 14 y el 21 de diciembre, las grandes empresas de IA lanzaron nuevos modelos uno tras otro: Claude Opus 5.6 y Sonnet 5.6 de Anthropic, GPT-Ada de OpenAI solo para empresas invitadas, Gemini Helium de Google para procesamiento masivo y Mistral 5 con pesos abiertos. Precios, características y puntos a tener en cuenta en una tabla, según los anuncios oficiales."
date: 2026-12-27T08:00:00
lang: es
key: ai-model-releases-2026-12
author: menew
category: ai
---

En una sola semana de final de año llegó una avalancha de modelos de IA. Del 14 al 21 de diciembre, Anthropic, OpenAI, Google, Mistral y DeepSeek fueron anunciando los suyos. Aquí ordeno para qué sirve cada modelo, cuánto cuesta la API y qué matices de los anuncios es fácil pasar por alto, tomando como referencia la página oficial de cada empresa. Conviene leer teniendo presente que todas las cifras de rendimiento son **valores publicados por las propias empresas**.

## De un vistazo

| Modelo | Empresa | Anuncio | Precio API (por 1M de tokens, entrada/salida) | En una línea |
|---|---|---|---|---|
| Claude Opus 5.6 | Anthropic | 21 de diciembre | $4 / $20 | Modelo de gama más alta, mismo precio que su predecesor |
| Claude Sonnet 5.6 | Anthropic | 21 de diciembre | $2 / $10 | Modelo por defecto para usuarios gratuitos |
| GPT-Ada | OpenAI | 21 de diciembre (según la prensa) | No publicado | Solo empresas y centros de investigación aprobados |
| Gemini Helium | Google | 18 de diciembre | $1.50 / $7.50 | Para procesamiento masivo y agentes en paralelo |
| Mistral 5 Flash / Nano | Mistral | 17 de diciembre | $0.21 / $0.60, $0.105 / $0.30 | Vista previa con pesos abiertos |
| DeepSeek V4.1 Flash | DeepSeek | 14 de diciembre | Sin cambios | Añade llamadas a herramientas en paralelo |

## Claude Opus 5.6 y Sonnet 5.6

Anthropic anunció los dos modelos a la vez el 21 de diciembre ([Anthropic](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)).

- **El precio no cambia.** Opus 5.6 cuesta $4 de entrada y $20 de salida, y Sonnet 5.6, $2 de entrada y $10 de salida, igual que sus predecesores.
- **Modo rápido**: el fast mode de Opus 5.6 cuesta $8 / $40 y es hasta 2,5 veces más rápido. Se ofrece primero en Google Cloud; en la plataforma de Claude figura como «próximamente».
- **Dónde se usan**: la plataforma de Claude, AWS, Google Cloud y Microsoft Foundry. Los ID de modelo son `claude-opus-5-6` y `claude-sonnet-5-6`. Los planes de pago tienen ambos, y Sonnet 5.6 es el modelo por defecto para los usuarios gratuitos.
- **Cifras publicadas por Anthropic** (Opus 5.6 frente a 5.5): FrontierCode 2.0, 57,6% frente a 47,3%; Terminal-Bench 4.1, 73,0% frente a 69,2%.

Lo que es fácil pasar por alto son las salvaguardas. Anthropic dice en el anuncio que ha determinado que, sin salvaguardas, Opus 5.6 alcanza su umbral de riesgo biológico (CB-2). Por eso, las peticiones relacionadas con biología que quedan bloqueadas se derivan a un modelo anterior. Un cambio parecido se aplica a algunas consultas de criptografía y teoría de números, y a las consultas sobre el preentrenamiento de LLM. Según la estimación de Anthropic, afecta a menos del 0,1% de todas las sesiones, pero quien use la API en estos campos debe saber que **el modelo que responde puede variar según la petición**.

## GPT-Ada de OpenAI y el programa Voyager

OpenAI no abrió su nuevo modelo a todo el mundo. **Voyager** es un programa que da primero las nuevas capacidades a empresas y centros de investigación, y **GPT-Ada** es su primer modelo. Se solicita mediante un formulario de registro de interés, y el acceso se concede según el problema que se quiera resolver ([OpenAI](https://openai.com/index/voyager/)). Entre los socios que aparecen en la página oficial están AMD, Shopify y Epic Games.

Lo que dio que hablar fue el caso del diseño de chips. OpenAI afirma que el núcleo RISC-V diseñado por GPT-Ada arranca Linux y supera una prueba de memoria **en simulación**. Con el esfuerzo de razonamiento máximo, el 90% de los diseños cumplió los tres criterios, y el rendimiento estimado de los diseños que pasaron fue, de media, 5,0 veces el del núcleo de referencia, según la empresa.

Hay que leerlo con cuidado. No se fabricó un chip real: es un resultado verificado por comparación con un simulador de referencia. Además, según VentureBeat, no se puede usar en ChatGPT ni en la API pública ([VentureBeat](https://venturebeat.com/technology/openai-unveils-powerful-new-model-gpt-ada-for-math-chip-and-game-design-but-only-available-to-selected-enterprises-in-new-voyager-program)). Tampoco se ha publicado el precio. Para el desarrollador individual es, por ahora, un modelo que solo se ve en las noticias.

La dirección merece atención. Se está asentando la fórmula de no lanzar al público general el modelo más potente y **darlo solo a quienes pasan una evaluación**. Esa misma semana, Google también abrió una versión de Helium especializada en seguridad solo a cuentas aprobadas.

## Google Gemini Helium

Google anunció Gemini Helium el 18 de diciembre ([Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/)). No apunta a la carrera por el máximo rendimiento, sino a ejecutar **mucho, barato y rápido**. Google lo describe como un modelo para procesamiento masivo, subagentes en paralelo y tareas cotidianas.

- El precio es de $1.50 de entrada y $7.50 de salida, con un contexto de 1 millón de tokens.
- Google afirma que, con su configuración de razonamiento por defecto, iguala la mejor puntuación de inteligencia de Hydrogen, el modelo superior, usando más de un 40% menos de tokens de salida.
- Se está desplegando por fases en la API de Gemini, AI Studio, la app de Gemini y otros productos.

Lo del 40% menos de tokens de salida es una afirmación que repercute directamente en la factura y en la velocidad, así que vale la pena comprobarla uno mismo. Hay un texto de un desarrollador que lo probó con cinco tareas de TypeScript y obtuvo, al contrario, un 3,4% más de tokens de salida. Es una prueba personal con una muestra pequeña, pero indica que solo midiendo se sabe si en mi trabajo se reducen de verdad.

## Mistral 5 y DeepSeek: el lado de los modelos abiertos

**Mistral 5 Flash y Nano** salieron el 17 de diciembre como vista previa con pesos abiertos ([Mistral](https://mistral.ai/news/mistral-5/), [TechCrunch](https://techcrunch.com/2026/12/17/mistral-takes-aim-at-chinas-open-ai-dominance-with-two-new-models/)). Según la prensa, tienen un contexto de 1 millón de tokens, aceptan texto e imágenes, y el precio de la API es de $0.21 / $0.60 para Flash y $0.105 / $0.30 para Nano. Al parecer se desarrollaron junto con Nvidia. TechCrunch interpreta el lanzamiento como dirigido a un mercado de modelos con pesos publicados que lideran las empresas chinas.

**DeepSeek** publicó V4.1 Flash el 14 de diciembre. Se añadieron las llamadas a herramientas en paralelo y el precio sigue igual ([documentación de DeepSeek](https://api-docs.deepseek.com/updates)).

Para quien ejecuta modelos por su cuenta en equipos de casa o de la empresa, estas noticias son más prácticas. Lo que he vivido ejecutando modelos locales en un Mac mini lo dejé escrito en [Ejecutar un LLM local en un Mac mini](/es/blog/mac-mini-local-llm-2026/).

## Lo que le queda al desarrollador

**Los precios no bajaron; la oferta se dividió en ramas.** Los modelos de gama más alta mantuvieron su precio, y por debajo se ha definido con claridad una capa «para procesamiento masivo». Entre los $1.50 / $7.50 de Helium y los $0.21 / $0.60 de Mistral 5 Flash hay una diferencia de más de siete veces. Una configuración que envía todas las peticiones al mejor modelo ya es difícil de justificar por coste.

**Los modelos más potentes están detrás de una puerta.** GPT-Ada solo lo usan las organizaciones aprobadas, y Opus 5.6 deriva a un modelo anterior las peticiones de ciertos campos. Puede abrirse una distancia entre la mejor puntuación del material de lanzamiento y el resultado que obtengo cuando llamo al modelo.

**Los benchmarks son solo un punto de partida.** Todas las cifras de esta vez las midieron las propias empresas. Antes de cambiar de modelo, medirlo uno mismo con unas cuantas tareas propias es la comprobación más barata y segura.

Los incidentes con agentes de IA de esa misma semana los traté aparte en [el incidente interno de OpenAI y el hackeo ejecutado por agentes de IA](/es/blog/ai-agent-incidents-2026-12/). El panorama de la competencia entre modelos a fecha de octubre está en [Claude vs ChatGPT vs Gemini, boletín de octubre de 2026](/es/blog/ai-model-race-2026-10/).
