# JobQuest defence script: full version

Deck: [JobQuest_Bao_Ve_DATN.html](JobQuest_Bao_Ve_DATN.html). 1835 words, about **15:00** at 130 words per minute with a short pause at each slide. The time after each title is when that slide starts, counted from the beginning of the talk. Bold marks the words to stress.

| Speaker | Slides | Words | Starts at | Length |
| ------- | ------ | ----- | --------- | ------ |
| 1       | 1–14   | 677   | 0:00      | 5:33   |
| 2       | 15–25  | 619   | 5:33      | 5:02   |
| 3       | 26–37  | 539   | 10:35     | 4:25   |

## Speaker 1 (slides 1–14)

### Slide 1: Cover (0:00)

Good morning, members of the committee. Today we present **JobQuest: an AI-native experiential career-exploration platform**. The idea: try the job before you pick the career. We are Nguyễn Hữu Phúc, Trương Gia Kỳ Nam, and Châu Anh Nhật, and our advisor is Associate Professor Võ Thị Ngọc Châu.

### Slide 2: Agenda (0:23)

Our talk has three parts: the problem and objectives, the solution, and the evaluation and conclusion.

### Slide 3: Part 1: Problem and objectives (0:32)

Let us start with the problem.

### Slide 4: Choosing a major before seeing the job (0:36)

Many students choose a major before they see the job. In a 2026 survey of nearly 9,200 students, about **a third** were unsure about keeping their major. More than one in five chose it under parental guidance, and nearly one in five had no clear career direction. Why?

### Slide 5: Problem: real work is hard to see (1:00)

Because **real work is hard to see**. Job titles and salaries are above the water, but daily pressures, recurring tasks, and trade-offs stay below. Missing facts make it harder to choose a career, while an **honest preview** is linked to more accurate expectations.

### Slide 6: Current options leave a gap (1:21)

So how do people explore jobs today? Interest tests and AI chatbots give advice, not real work. One career adviser supports many students. Workplace visits are short, and few places offer them. Internships and job trials have limited places. So **what scales does not show the job, and what shows the job does not scale**.

### Slide 7: Our objective: try, learn, decide (1:48)

Our objective is to let people **try, learn, and decide**. They try real work tasks, get feedback, and choose what to explore next. **Experts write the facts and the rules, and AI tells the story and scores the answers**.

### Slide 8: The research behind the design (2:08)

Our design builds on five areas of research. From **experiential learning**, players try a task, get feedback, and try again. From **realistic job previews**, we show both the good and the hard sides of a job. From **evidence-centered design**, we score what players actually do. From **career theory**, we use interests and experience to guide what players explore next. And **AI research** tells us to limit the AI and check its scores.

### Slide 9: Why make it a game? (2:42)

We also make it a game, because games can support motivation. Players make their own **choices**, see their **progress**, and work with **characters** who react to them. But the **feedback comes from the work**, not from the game.

### Slide 10: Related work: academic research (3:01)

Has anyone done this before? We reviewed five research prototypes. In **CareerSim**, you follow an avatar through career stages. In **Future You**, you chat with an AI version of your future self. In **Letters from Future Self**, you exchange letters with it. **CareerPooler** turns career events into a game of pool, like billiards. And from a **counselling chatbot**, you get help with career decisions. In all five, **users think about a career, but they do not do the work**.

### Slide 11: Related work: deployed systems (3:39)

Deployed systems fall into four groups. Forage, EntryLevel, and Anthropos offer sample tasks, but no path to other careers. Careersim.ai lets you role-play an interview, not the whole job. Hidden Door lets you make choices in a story, but it is fiction. O\*NET, JobWay, and AI Hay give career ideas, but no task to try.

### Slide 12: No known system combines all parts (4:07)

Look at the first two rows. Systems with **realistic tasks** offer no career pathways. Systems that suggest **careers** offer no realistic tasks. CareerSim and CareerPooler may look close, but users only follow **career stages and events**. They do not do the **daily work**. In Careersim.ai, the AI adapts to the user, but only in conversation practice. So in our review, we found no single system with **expert-guided tasks, scores checked against experts, and career pathways**. The JobQuest column shows our design, not measured results.

### Slide 13: Four objectives and the scope (4:47)

So we set **four objectives**. First, tasks that are true to the job, with experts guiding the AI. Second, scores that agree with experts. Third, guidance on what to explore next. Fourth, free and sustainable access. **This phase covers the design and a prototype. Next is a pilot with experts** in three IT roles.

### Slide 14: Practical and scientific significance (5:13)

In practice, learners can try jobs for free before choosing, and schools get support for career counselling. In science, we study whether AI content is true to the job, and whether AI scores agree with experts. Next, our solution.

## Speaker 2 (slides 15–25)

### Slide 15: Part 2: Solution (5:33)

Part two is our **solution**.

### Slide 16: JobQuest at a glance (5:37)

JobQuest has **three processes**. We create content, explore jobs and evaluate AI. One **domain expert** writes the scenario with AI support. Another reviews it. The **content administrator** adds characters and backgrounds, builds the game and publishes it after testing. AI colleagues respond as the **explorer** completes tasks.

### Slide 17: What each user group needs (6:00)

We serve **four user groups**. The **player** wants realistic tasks, fair feedback and higher levels. The **domain expert** defines the facts and scoring criteria. The **content administrator** uploads artwork, assigns characters and turns approved scenarios into playable shifts. The **system administrator** manages accounts, AI models and costs. Our quality goals are fast replies, no lost progress, private results and play on a phone.

### Slide 18: Where the job data comes from (6:31)

Our job data combines three kinds of sources. **O\*NET**, from the US, gives work activities. **ESCO**, from Europe, gives the skills. **Vietnamese sources**, like job ads and salary reports, give local pay. We merge similar jobs, match them with skills, and adapt them to Vietnam. The result is **221 job profiles**, 22 in IT, which experts must still check.

### Slide 19: Players explore, play and grow (7:00)

What is in the game? First, you **explore careers**, with a Galaxy Map, a quick quiz, job profiles, and career paths. Second, you **play a work shift**: time is limited, and you use work tools, solve a problem, and talk with AI colleagues, while surprise events interrupt you. Third, you **grow**: you get feedback, reach new levels, and collect coins, buffs, and achievements.

### Slide 20: How we design the game (7:30)

How do we design it? Each **level** of a job is one week of work, with several shifts. One **shift** takes 10 to 15 minutes, around one main task. **Experts fix** the facts, the key events, and what to score. **Players choose** what to do, whom to ask, and how to answer. **AI writes** what the colleagues say. We assess **observable behaviours** across seven soft-skill groups. Players receive feedback and accumulate credit across shifts.

### Slide 21: Rules that protect the user (8:06)

Most jobs are open to beginners. **Skills unlock levels**, and we plan to recognise shared skills across related jobs. Players can **rate a job** only after completing every level. Experts review content, including the hard parts of each job. Employers never receive a player’s assessment results. JobQuest is **free**. Funders cannot influence content, and users know what AI writes and grades.

### Slide 22: Four research problems (8:36)

We have four research problems. Can AI write scenarios that are **true to the job**? Can AI **grade like an expert**? How does a work day become a **fair shift**? And how can the story **adapt, but stay true**? In our approach, experts set the facts, our engine decides what happens, and AI only writes and judges. Keyword grading is not enough: its agreement with our own levels was only **0.30**, and we need at least 0.70.

### Slide 23: Each difficulty shapes the design (9:13)

Difficulties shape our design. AI can be wrong, so experts set the facts, and **three judges from three model families** grade the answers. Experts have little time, so AI prepares a draft. JobQuest is free, so each session has a **cost limit**. A screen cannot show every job, so we **start with IT**. And career impact still needs a long-term study.

### Slide 24: Every scenario needs expert review (9:42)

One expert writes the scenario. **Another reviews it**. The content administrator builds the game, and the author tests the draft before publication. **Only published scenarios reach players**. Each release stays unchanged. Our prototype currently stops at the draft game.

### Slide 25: Save first, call AI later (10:02)

Our architecture is a **modular monolith**: one codebase, two processes, built with React, NestJS, PostgreSQL, and Redis. The API **saves the answer first**, then puts a job in the queue. A worker calls the AI, stores the result, and sends it to the player. So if the AI fails, the answer is already safe. The server decides every score, and each run is an event log. Next, the AI.

## Speaker 3 (slides 26–37)

### Slide 26: How we use AI in a shift (10:35)

Thank you. We don't train our own model. In a shift, Qwen plays your colleagues, and it **never sees the scoring keys**. Three judges from three different companies grade the answers. When a judge says yes, it has to point to something the player wrote or did, and **our code checks that**.

### Slide 27: How data leaves Vietnam (11:01)

The AI providers are abroad. Accounts and answers stay **in Vietnam**, and we send only what the task needs. It is still a **cross-border transfer**, so we need consent and a legal assessment before any real user plays. This is the target design.

### Slide 28: From choosing a job to seeing the result (11:22)

You pick a job on the **galaxy map**, read its profile, hard sides included, and choose a level. Then you work a **shift**: colleagues message you, the clock runs, and you search logs and documents to find out what went wrong. At the end you get your **result** with feedback. What you see here is sample data.

### Slide 29: Part 3: Evaluation and conclusion (11:50)

Now the evaluation.

### Slide 30: How we evaluated the system (11:53)

We tested three parts. The **frontend** has to run on a phone with slow internet, and it does not meet that yet. The **backend** meets its limit at the load we expect. For **AI**, keyword grading failed, so we moved to AI judges, which no expert has checked yet. We also have 1,100 unit and component tests. They all pass and cover **55 percent** of the statements: almost 90 in the game rules, but zero in the services that need a database.

### Slide 31: Frontend and backend results (12:32)

On mobile, the player's app scores **65.7** for performance, against 83.9 on desktop. That misses our target, mostly because one large script has to load first. The backend does better. With 500 users, 95 percent of requests took **under 30 milliseconds**, and our budget is 200. At 1,000 users, twice the load we expect, it went up to 485. Everything ran on **one MacBook Pro with an M4 chip**, with a stand-in AI.

### Slide 32: AI results on three test plays (13:07)

We tested grading on three scripted plays, with cheap, mid-range and strong models. The cheap ones are out: their grades change between runs, and some of their quotes are not real. The **mid-range ones pass on quality**, but they are too slow: 66 seconds per call, and our limit is 30. **We have no expert grades yet.** The narrator is fast enough, 3.8 seconds per turn, but 2 of its 29 turns failed and paused the shift.

### Slide 33: Conclusion and contributions (13:44)

To conclude, we set four goals. Our process runs from an expert's brief to a **draft game**. The three judges run in a **pilot**. Guidance to the next job is designed, and runs on sample data. And grading one play cost at most **22 cents**. What we add is a way for experts and AI to write scenarios together, a way to check AI grading, and a prototype of two applications.

### Slide 34: Limitations and plan for the next phase (14:19)

The biggest gap is that **no expert has checked our results**. Only one shift is playable, and some legal questions are open. We propose **15 weeks** for the next phase: finish both apps, have at least three experts per role grade the same plays as our AI, then test with users. The experts' time is the main risk, so we want to book them early.

### Slide 35–36: References (14:50)

These are our main sources.

### Slide 37: Thank you (14:54)

Thank you for listening. We are happy to take your questions.
