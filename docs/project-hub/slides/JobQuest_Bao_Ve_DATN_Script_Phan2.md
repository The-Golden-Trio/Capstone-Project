# JobQuest defence script, part 2 (slides 15–29)

Deck: [JobQuest_Bao_Ve_DATN.html](JobQuest_Bao_Ve_DATN.html). About 6:42 at 140 words per minute, 8:32 at a slower pace of 110. Times start when part 2 starts. Bold marks the words to stress. Slides 44–57 are backup for questions and are not in this script; their notes are in the deck.

## Slide 15: Part 2: Solution (0:00)

Part two is our **solution**: the proposed system, and its analysis and design.

## Slide 16: JobQuest at a glance (0:06)

This is the whole system. It has **three processes**: exploring jobs, making content, and evaluating the AI. A **domain expert** writes the job content. AI drafts the scenario, and a second expert reviews it. A **content administrator** publishes it. Then the **explorer** plays a shift, AI judges grade it, and in our design the result opens new levels. A system administrator controls the AI models and the cost.

## Slide 17: What each user group needs (0:35)

Our system serves **four user groups**. The **player** wants to try real job tasks, get fair feedback, and keep the results private. The **expert** wants every fact and score to stay as written. The **content administrator** publishes only reviewed content. The **system administrator** can change AI models and control the cost. And for everyone, AI replies must be fast, no progress is lost, and the game works on a phone.

## Slide 18: A shift: one morning on call (1:05)

So how does a shift work? This is our sample. You are a **back-end engineer**. The order history is slow, and you must send a fix plan before noon. First, **time is limited**, and every action costs time. Second, you **find the truth yourself**. Your team lead blames the database, but the log tells another story. Third, **work interrupts you**. A colleague calls, and you have forty seconds to answer. Fourth, **people remember**. Forget a promise, and they remind you. Last, **you earn the ending**. The lead approves only a safe plan. After the shift, AI grades each part on soft skills, with evidence. In our design, this gives credit, and credit opens the next level.

## Slide 19: Rules that protect the user (1:54)

Our business rules **protect the user**. In most jobs, the first level needs no experience. Higher levels need real skill, never money. Results never go to employers. And we show the hard side of each job. JobQuest is **free**, and sponsors have no say in the content. We also **tell users** what AI writes and grades.

## Slide 20: Four research problems (2:18)

We have four research problems. Can AI write scenarios that are **true to the job**? Can AI **grade like an expert**? How does a work day become a **fair shift**? And how can the story **adapt, but stay true**? In our approach, experts set the facts, our engine decides what happens, and AI only writes and judges. We first tested a simple keyword grader. Its agreement with our own levels was **0.30**, and we need at least 0.70.

## Slide 21: Each difficulty shapes the design (2:52)

Each difficulty shapes our design. One AI judge can be wrong, so we use **three judges from three model families**. Experts have little time, so AI prepares a draft. And JobQuest is free, so each session has a **cost limit**. A screen cannot show every job, so we **start with IT**. And we cannot prove career impact yet. That needs a long-term study.

## Slide 22: Every scenario needs expert review (3:19)

Now, the analysis and design. This is the life of a scenario. One expert writes it, and **a different expert reviews it**. Then an administrator builds the game, and the author plays it. **Only published scenarios reach players**. Today, the prototype works up to the draft game. We have no industry experts yet, so our sample shift is our own draft.

## Slide 23: Technology chosen by nine criteria (3:45)

We chose each technology by **nine criteria**. With **NestJS**, the browser and the server share the same game rules. **PostgreSQL** protects important rules inside the database. And **our own gateway** lets us change the AI provider.

## Slide 24: Save first, call AI later (4:00)

Our architecture is a **modular monolith**: one codebase, two processes. Follow the numbers. The API **saves the answer first**, then puts a job in the queue. A worker takes the job, calls the AI, stores the result, and sends it to the player. If the AI fails, the answer is already safe. The server decides every score, and each run is an event log. With 500 virtual users on one laptop, and a stand-in AI, 95 percent of requests finished within **17.2 milliseconds**.

## Slide 25: AI works, code controls (4:36)

We did not train a model. **Existing models** write and grade, and **our code controls them**. Qwen writes the lines, but it **never sees the scoring keys**. Models from Anthropic, OpenAI, and Google are the three judges. They answer yes or no, and every yes needs evidence. Our code checks it, and takes the middle level. In a small pilot, all **454 quotes** from the middle-tier judges were real. So the evidence is real, but the grades still need experts. JobQuest is **AI-native**: without AI, colleagues cannot answer, so the shift pauses and keeps your progress.

## Slide 26: How data leaves Vietnam (5:17)

The AI providers are abroad, so privacy matters. In our design, accounts and answers stay **in Vietnam**. Before each AI call, the worker replaces known personal details, and sends only what the task needs. We still treat every call as a **cross-border transfer**. Real users can join only after consent and a legal assessment.

## Slide 27: UI/UX: choose, work, see the result (5:40)

Now, the interface. An optional **quiz**, without AI, suggests where to start. The player **chooses a job** on the Galaxy Map, **works a shift** with a clock, a chat, and work documents, and then **reads the report**. If the AI stops, the screen says so, and progress is kept.

## Slide 28: UI/UX: a separate app for staff (6:01)

Staff have their own app. The administrator chooses an author and a different reviewer. Then the expert edits the AI draft. Both apps share **one design system**, and a new job gets its own theme without new code.

## Slide 29: System design, working prototype (6:18)

Our design has 53 use cases, 19 modules, and 113 data entities. **Ten are built**, four are partly built, and all **1,100** unit and component tests pass. But staff drafts cannot reach players yet. One big question remains: **do our AI judges agree with real experts?** We plan to test that. Next, we show what we have built.
