# JobQuest defence script, part 2: solution (slides 15–25)

Deck: [JobQuest_Bao_Ve_DATN.html](JobQuest_Bao_Ve_DATN.html). 619 words, about 5:02 at 130 words per minute with a short pause at each slide. Times start when this part starts. Bold marks the words to stress. The script of all three parts is in [JobQuest_Bao_Ve_DATN_Script_Day_Du.md](JobQuest_Bao_Ve_DATN_Script_Day_Du.md).

## Slide 15: Part 2: Solution (0:00)

Part two is our **solution**.

## Slide 16: JobQuest at a glance (0:03)

JobQuest has **three processes**. We create content, explore jobs and evaluate AI. One **domain expert** writes the scenario with AI support. Another reviews it. The **content administrator** adds characters and backgrounds, builds the game and publishes it after testing. AI colleagues respond as the **explorer** completes tasks.

## Slide 17: What each user group needs (0:27)

We serve **four user groups**. The **player** wants realistic tasks, fair feedback and higher levels. The **domain expert** defines the facts and scoring criteria. The **content administrator** uploads artwork, assigns characters and turns approved scenarios into playable shifts. The **system administrator** manages accounts, AI models and costs. Our quality goals are fast replies, no lost progress, private results and play on a phone.

## Slide 18: Where the job data comes from (0:57)

Our job data combines three kinds of sources. **O\*NET**, from the US, gives work activities. **ESCO**, from Europe, gives the skills. **Vietnamese sources**, like job ads and salary reports, give local pay. We merge similar jobs, match them with skills, and adapt them to Vietnam. The result is **221 job profiles**, 22 in IT, which experts must still check.

## Slide 19: Players explore, play and grow (1:26)

What is in the game? First, you **explore careers**, with a Galaxy Map, a quick quiz, job profiles, and career paths. Second, you **play a work shift**: time is limited, and you use work tools, solve a problem, and talk with AI colleagues, while surprise events interrupt you. Third, you **grow**: you get feedback, reach new levels, and collect coins, buffs, and achievements.

## Slide 20: How we design the game (1:57)

How do we design it? Each **level** of a job is one week of work, with several shifts. One **shift** takes 10 to 15 minutes, around one main task. **Experts fix** the facts, the key events, and what to score. **Players choose** what to do, whom to ask, and how to answer. **AI writes** what the colleagues say. We assess **observable behaviours** across seven soft-skill groups. Players receive feedback and accumulate credit across shifts.

## Slide 21: Rules that protect the user (2:33)

Most jobs are open to beginners. **Skills unlock levels**, and we plan to recognise shared skills across related jobs. Players can **rate a job** only after completing every level. Experts review content, including the hard parts of each job. Employers never receive a player’s assessment results. JobQuest is **free**. Funders cannot influence content, and users know what AI writes and grades.

## Slide 22: Four research problems (3:02)

We have four research problems. Can AI write scenarios that are **true to the job**? Can AI **grade like an expert**? How does a work day become a **fair shift**? And how can the story **adapt, but stay true**? In our approach, experts set the facts, our engine decides what happens, and AI only writes and judges. Keyword grading is not enough: its agreement with our own levels was only **0.30**, and we need at least 0.70.

## Slide 23: Each difficulty shapes the design (3:39)

Difficulties shape our design. AI can be wrong, so experts set the facts, and **three judges from three model families** grade the answers. Experts have little time, so AI prepares a draft. JobQuest is free, so each session has a **cost limit**. A screen cannot show every job, so we **start with IT**. And career impact still needs a long-term study.

## Slide 24: Every scenario needs expert review (4:09)

One expert writes the scenario. **Another reviews it**. The content administrator builds the game, and the author tests the draft before publication. **Only published scenarios reach players**. Each release stays unchanged. Our prototype currently stops at the draft game.

## Slide 25: Save first, call AI later (4:28)

Our architecture is a **modular monolith**: one codebase, two processes, built with React, NestJS, PostgreSQL, and Redis. The API **saves the answer first**, then puts a job in the queue. A worker calls the AI, stores the result, and sends it to the player. So if the AI fails, the answer is already safe. The server decides every score, and each run is an event log. Next, the AI.
