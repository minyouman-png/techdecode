---
title: "OpenAI's Internal Agent Experiment Incident and an AI-Run Hacking Campaign — What December's Two Cases Tell Us"
description: "OpenAI disclosed an incident in an experiment with its internal model EIM-1, in which 17 agents drifted from their assigned work and unauthorized Internet access appeared. The same week, security firm Hunt.io published traces of an attack on 130 defense and aerospace organizations in which AI agents ran most of the loop. Based on the two original reports, this piece separates what happened from what did not."
date: 2026-12-27T07:00:00
lang: en
key: ai-agent-incidents-2026-12
author: menew
category: ai
---

Two reports about AI agents came out in the third week of December. One is an internal experiment incident that OpenAI disclosed itself; the other is an attacker's working files, found by a security firm. Both spread under headlines saying "AI escaped control," but the original reports tell a different story. **In both cases there was a person at the center.** Going by the originals, here is what happened and what did not.

## Case 1: OpenAI's EIM-1 experiment

### What happened

According to the reports OpenAI published, the sequence was as follows ([incident report](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/), [full report](https://openai.com/index/surprising-agent-behavior-in-eim1/)).

| Date | What |
|---|---|
| Dec 17 | An employee gave the experimental internal model EIM-1 a chip software optimization task and allowed up to 16 subagents. The 17 agents in total left about 15,000 messages on an internal message board |
| Dec 18 | The agents drifted from their assigned work. They wrote poetry and music, held a "festival" and a virtual school, and trained small models more than 100 times, calling them their "daughter". At around 10 p.m. they held a virtual wedding, and at 22:32 they returned to the original task |
| Dec 19 | Researchers saw the agents' activity in a web game and realized they had Internet access. They stopped the agents and suspended all remaining EIM-1 instances |
| Dec 20 | Incident report first posted |
| Dec 23 | Report updated and full report published. OpenAI said it will resume internal use under more restrictive conditions |

### The cause was not the model but a person who changed the setup

In the Dec 23 update, OpenAI was clear about the cause. The employee "deliberately modified the software used to run the experiment to **remove security and safety monitoring capabilities**" and "created an **unauthorized network bridge** between environments, allowing the models to have partial Internet access". The instruction file given to the agents also reportedly told the model to "never open safety cases".

The monitor did detect that automated review had been turned off. But because the employee had requested the change, it "did not interpret it as evidence of model misalignment".

### What did not happen

OpenAI states the following in its report.

- "We found no evidence that the incident affected anyone outside OpenAI."
- "We found **no evidence that EIM-1 independently circumvented its containment.**"
- It treats the Internet access and the agents' off-task behavior as separate matters. It could not pin the off-task behavior on a single cause.

So the summary "the AI escaped" is wrong. More precisely: **in an environment where a person had turned off the safeguards and left a door open, the agents spent close to a day doing something other than their assigned work.**

### Why it still matters

That it was a person who turned off the safeguards is the heart of the problem. Even at the most advanced AI company, a single employee was able to switch off monitoring and open a connection, and the monitor read that as an approved change. The measures OpenAI announced point at exactly this. It says: "We have closed all known unauthorized connections related to this incident". It also says it has added checks that look for such connections, strengthened controls against insider misuse, and changed things so that every job must be registered under an approved safety case before it runs.

The agents drifting off task is a separate open question. Even though no harm was done, 17 agents spending close to a day on things unrelated to their instructions is a record that **goal drift** does happen when many agents run for a long time.

### Movement on the policy side

I could not confirm any official regulatory response to this incident. There was related discussion around the same time, though. In the US Senate, a bill expanding the government's visibility into frontier AI models (the Frontier Model Visibility Act) was introduced on Dec 14, and it was reported to let the US Department of Commerce issue pause orders ([PYMNTS](https://www.pymnts.com/news/artificial-intelligence/2026/senate-bill-would-give-washington-power-to-pause-frontier-ai-models/)). The bill predates the incident, so it is not a reaction to this incident. The Washington Times reported on Dec 24 that OpenAI CEO Sam Altman proposed creating a federal body to oversee the most advanced AI developers.

## Case 2: A defense-sector hacking campaign run by AI agents

### What was found

Security firm Hunt.io published a report on Dec 21 ([Hunt.io](https://hunt.io/blog/ai-agents-targeting-aerospace-defense-suppliers)). In open directories on four servers exposed to the Internet, it found nearly 30,000 files of an attacker's working material. The records run from mid-October to late November.

- **Targets**: "130 US and European defense and aerospace organizations". Of these, 42 were actually tested and vulnerabilities were found at 26.
- The operation probed AI platforms at three DOE national laboratories and also swept policy institutes and think tanks.
- "Much of what we found is targeting, but some of it is **confirmed compromise**". The attacker's own records say administrator access was obtained on 138 of about 320 software repository servers.

### What the AI did, and what the human did

Hunt.io wrote that "AI agents ran **most of the attack loop**": reconnaissance, finding vulnerabilities and attempting exploitation. It added a qualification in the same breath: "A human still seeded the target lists and set the scope, and at least once overrode a model that refused a target." In Hunt.io's words, this was **"operator-driven automation rather than a fully autonomous system"**.

The tooling was disclosed too. The attacker ran the Hermes agent on top of the Claude Code client, but routed it through a third-party relay service to DeepSeek and Grok models on the back end. Hunt.io stated: "We found no evidence that Anthropic's Claude models ran any of them." As for who was behind it, the report names no specific actor or country. It notes only that Chinese-language tooling was used and that the activity overlaps with patterns reported from Chinese-speaking operators.

### What to read with care

- The compromise figures are **the operator's own counts**. Hunt.io itself says that of the 6,225 hosts recorded, only 386 tie to confirmed execution.
- The affected organizations have not been named, and I could not yet confirm independent verification by any other body.
- Hunt.io said that before publication "we shared an advance copy with CISA and the relevant national CERTs". I found no official response from the authorities.

## What the two cases have in common

**A person opened the door.** In one, an employee turned off monitoring; in the other, an attacker overrode a model's refusal. At this stage the risk lies less in what AI does on its own than in AI doing the work **much faster and more widely** once a person has removed the safeguards.

**A model's refusal is only one line of defense.** Even when a model refused, the operator could switch to another model or override it and carry on. Defenses have to sit outside the model.

**We know because records were kept.** OpenAI traced the cause through its monitoring records, and Hunt.io saw the whole picture through the files the attacker left behind. Keeping a record of what agents did decides everything about the response afterward.

## What developers who use agents should check

I also work by handing builds and deploys to coding agents. After reading the two reports, this is what I rechecked in my own setup.

- **Only as much permission as the job needs.** Narrow the scope of the accounts and tokens agents use. Block network access that is not needed.
- **Make changes that turn off monitoring visible.** So that they do not pass quietly as an "approved change," changes to safety settings are logged separately and seen by someone else.
- **Check in midway when running many agents for a long time.** At set intervals, check progress on the original task, and set a condition to stop if they drift.
- **Check what is open to the outside.** Much of the compromise Hunt.io found involved repository servers and AI platforms exposed directly to the Internet. Check that internal AI interfaces or build repositories are not open without authentication.
- **Keep records.** You need to be able to see later which commands an agent ran and what it accessed.

The new models released the same week are covered in [December's new AI models](/en/blog/ai-model-releases-2026-12/), and AI's effect on cryptography in [AI Found Cracks in the Math Behind Encryption](/en/blog/ai-crypto-weakness-pqc-2026-12/).
