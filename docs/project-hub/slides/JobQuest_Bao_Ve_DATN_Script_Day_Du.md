# JobQuest defence script: full 15-minute version

Deck: [JobQuest_Bao_Ve_DATN.html](JobQuest_Bao_Ve_DATN.html). 1829 words, about **14:58** at 130 words per minute with a short pause at each slide. The time after each title is when that slide starts, counted from the beginning of the talk. Bold marks the words to stress.

| Speaker | Slides | Words | Starts at | Length |
| ------- | ------ | ----- | --------- | ------ |
| 1       | 1–14   | 603   | 0:00      | 4:59   |
| 2       | 15–25  | 619   | 4:59      | 5:02   |
| 3       | 26–37  | 607   | 10:01     | 4:56   |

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

Our design builds on five areas of research. **Experiential learning**: try a task, get feedback, and try again. **Realistic job previews**: show the good and hard sides. **Evidence-centered design**: score what players do. **Career theory**: use interests and experience. And **AI research**: limit the AI, and check its scores.

### Slide 9: Why make it a game? (2:32)

We also make it a game, because games can support motivation. Players make their own **choices**, see their **progress**, and work with **characters** who react to them. But the **feedback comes from the work**, not from the game.

### Slide 10: Related work: academic research (2:51)

Has anyone done this before? We reviewed five research prototypes. In **CareerSim**, you follow an avatar through career stages. In **Future You** and **Letters from Future Self**, you talk or write to your future self. **CareerPooler** turns career events into a pool game. And a **counselling chatbot** answers career questions. In all five, **users think about a career, but they do not do the work**.

### Slide 11: Related work: deployed systems (3:22)

Deployed systems fall into four groups. Forage, EntryLevel, and Anthropos offer sample tasks, but no path to other careers. Careersim.ai lets you role-play an interview, not the whole job. Hidden Door lets you make choices in a story, but it is fiction. O\*NET, JobWay, and AI Hay give career ideas, but no task to try.

### Slide 12: No known system combines all parts (3:50)

Look at the first two rows. Systems with **realistic tasks** offer no career pathways. Systems that suggest **careers** offer no realistic tasks. So the gap is one system with **expert-guided tasks, scores checked against experts, and career pathways**. The JobQuest column shows our design, not measured results.

### Slide 13: Four objectives and the scope (4:13)

So we set **four objectives**. First, tasks that are true to the job, with experts guiding the AI. Second, scores that agree with experts. Third, guidance on what to explore next. Fourth, free and sustainable access. **This phase covers the design and a prototype. Next is a pilot with experts** in three IT roles.

### Slide 14: Practical and scientific significance (4:39)

In practice, learners can try jobs for free before choosing, and schools get support for career counselling. In science, we study whether AI content is true to the job, and whether AI scores agree with experts. Next, our solution.

## Speaker 2 (slides 15–25)

### Slide 15: Part 2: Solution (4:59)

Part two is our **solution**.

### Slide 16: JobQuest at a glance (5:03)

The whole system has **three processes**: exploring jobs, making content, and evaluating the AI. A **domain expert** writes the job content, AI drafts the scenario, and a second expert reviews it. A **content administrator** publishes it. Then the **explorer** plays a shift, and AI judges grade it.

### Slide 17: What each user group needs (5:26)

We serve **four user groups**. The **player** wants real job tasks, fair feedback, and higher levels. The **expert** wants AI help, but facts and scores must stay as set. The **content administrator** takes content from draft to release. The **system administrator** manages accounts, AI models, and cost. Our quality goals are fast replies, no lost progress, private results, and play on a phone.

### Slide 18: Where the job data comes from (5:56)

Our job data combines three kinds of sources. **O\*NET**, from the US, gives work activities. **ESCO**, from Europe, gives the skills. **Vietnamese sources**, like job ads and salary reports, give local pay. We merge similar jobs, match them with skills, and adapt them to Vietnam. The result is **221 job profiles**, 22 in IT, which experts must still check.

### Slide 19: The game: explore, play, grow (6:26)

What is in the game? First, you **explore careers**, with a Galaxy Map, a quick quiz, job profiles, and career paths. Second, you **play a work shift**: time is limited, and you use work tools, solve a problem, and talk with AI colleagues, while surprise events interrupt you. Third, you **grow**: you get feedback, reach new levels, and collect coins, buffs, and achievements.

### Slide 20: How we design the game (6:56)

How do we design it? Each **level** of a job is one week of work, with several shifts. One **shift** takes 10 to 15 minutes, around one main task. **Experts fix** the facts, the key events, and what to score. **Players choose** what to do, whom to ask, and how to answer. **AI writes** what the colleagues say. We assess **observable behaviours** across seven soft-skill groups. Players receive feedback and accumulate credit across shifts.

### Slide 21: Rules that protect the user (7:32)

Our rules **protect the user**. In most jobs, the first level is open to everyone. Skill opens the next one, never money. **Experts check the content** before release, and we show the hard side of each job. Results never go to employers. JobQuest is **free**, funders have no say in the content, and we **tell users** what AI writes and grades.

### Slide 22: Four research problems (8:01)

We have four research problems. Can AI write scenarios that are **true to the job**? Can AI **grade like an expert**? How does a work day become a **fair shift**? And how can the story **adapt, but stay true**? In our approach, experts set the facts, our engine decides what happens, and AI only writes and judges. Keyword grading is not enough: its agreement with our own levels was only **0.30**, and we need at least 0.70.

### Slide 23: Each difficulty shapes the design (8:38)

Difficulties shape our design. AI can be wrong, so experts set the facts, and **three judges from three model families** grade the answers. Experts have little time, so AI prepares a draft. JobQuest is free, so each session has a **cost limit**. A screen cannot show every job, so we **start with IT**. And career impact still needs a long-term study.

### Slide 24: Every scenario needs expert review (9:08)

One expert writes a scenario, and **a different expert reviews it**. An administrator builds the game, and the author plays it. **Only published scenarios reach players**, and they never change. Today, the prototype works up to the draft game.

### Slide 25: Save first, call AI later (9:28)

Our architecture is a **modular monolith**: one codebase, two processes, built with React, NestJS, PostgreSQL, and Redis. The API **saves the answer first**, then puts a job in the queue. A worker calls the AI, stores the result, and sends it to the player. So if the AI fails, the answer is already safe. The server decides every score, and each run is an event log. Next, the AI.

## Speaker 3 (slides 26–37)

### Slide 26: AI works, code controls (10:01)

Thank you. Today, we use existing models, and **our code controls them**. Before play, AI will help experts draft and test scenarios. During play, Qwen writes the lines, but it **never sees the scoring keys**. Three judges, from Anthropic, OpenAI, and Google, grade the answers. Every yes needs evidence, and our code checks it. Without AI, the shift pauses and keeps your progress, so JobQuest is **AI-native**. Later, with enough expert-checked grades and real plays, we plan to **train a small decision model** to cut the cost.

### Slide 27: How data leaves Vietnam (10:43)

The AI providers are abroad. In our design, accounts and answers are stored **in Vietnam**. Before each AI call, the worker replaces known personal details, and sends only what the task needs. Providers must not train on it. Each call is still a **cross-border transfer**, so consent and a legal assessment come before real users.

### Slide 28: UI/UX: choose, work, see the result (11:10)

Here is the player's app. On the **Galaxy Map**, you choose a job. The **job profile** shows the work, even the hard sides. You pick a **level**, work a **shift** with a chat and a clock, and use **work tools** to find the clues. At the end, you see the **result** and the feedback. These screens use sample data.

### Slide 29: Part 3: Evaluation and conclusion (11:38)

Now, how good is it?

### Slide 30: Evaluation overview: FE, BE, AI (11:42)

The **frontend** must work on a phone with slow internet. It is not there yet. The **backend** must save each answer within 0.2 seconds, and it does, at the load we expect. The **AI** must grade like an expert. Keyword grading failed, while our AI judges look promising. All unit and component tests pass. But **no real users or experts took part yet**, and most non-functional requirements are not fully measured.

### Slide 31: Frontend and backend: measured (12:16)

On mobile, the average performance score is **65.7**, against 83.9 on desktop. The main cause is one large script, not the architecture. Accessibility scores 94.6, but it still needs a manual check. For the backend, with up to 500 virtual users, 95 percent of requests finished in **under 30 milliseconds**. In a stress test with 1,000 users, it was 485 milliseconds, over our budget. We used one laptop, and a stand-in AI.

### Slide 32: Pilot: AI judges and AI narrator (12:51)

We tried our **three AI judges** on three scripted plays. The **cheaper** models failed: they were not consistent, and some quotes were not real. The **middle** models passed, at about three quarters of the cost of the stronger ones. But one of them took 54 seconds per call, and our limit is 30. We compared them with the stronger models, **not with human experts**. So this is promising, but not proof. The **AI narrator** is fast: 95 percent of finished turns took under four seconds, and 83 percent of all turns passed our checks at the first call.

### Slide 33: Conclusion and contributions (13:38)

To conclude, we had four goals. **Realistic tasks**: our process works up to a draft game. **Fair grading**: the panel works, but it is not yet compared with experts. **Guidance**: it is designed, and runs on sample data. **Free access**: grading one play cost at most 22 cents in our pilot. Our main contributions are a way for experts and AI to write scenarios together, a way to check AI grading, and a prototype of two applications.

### Slide 34: Limitations and plan for the next phase (14:15)

Our biggest limitation is that **no expert has checked our results yet**. We also have only one playable shift, and open legal questions. We propose a **15-week plan**. We fix the foundation, complete both apps, and then compare our AI with at least three experts per role. Finally, we test with users and deploy. The main risk is the experts' time, so we will book them early.

### Slide 35–36: References (14:47)

These are our main sources.

### Slide 37: Thank you (14:51)

Thank you for listening. We are happy to take your questions.
