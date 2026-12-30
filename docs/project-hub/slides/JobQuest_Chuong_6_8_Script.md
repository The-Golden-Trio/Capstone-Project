# JobQuest defence script, part 3: AI, interface, evaluation, conclusion (slides 26–37)

Deck: [JobQuest_Bao_Ve_DATN.html](JobQuest_Bao_Ve_DATN.html). 547 words, about 4:28 at 130 words per minute with a short pause at each slide. Times start when this part starts. Bold marks the words to stress. The script of all three parts is in [JobQuest_Bao_Ve_DATN_Script_Day_Du.md](JobQuest_Bao_Ve_DATN_Script_Day_Du.md).

## Slide 26: How we use AI in a shift (0:00)

Thank you. We don't train our own model. In a shift, Qwen plays your colleagues, and it **never sees the scoring keys**. Three judges from three different companies grade the answers. When a judge says yes, it has to point to something the player wrote or did, and **our code checks that**.

## Slide 27: How data leaves Vietnam (0:25)

The AI providers are abroad. Accounts and answers stay **in Vietnam**, and we send only what the task needs. It is still a **cross-border transfer**, so we need consent and a legal assessment before any real user plays. This is the target design.

## Slide 28: UI/UX: choose, work, see the result (0:47)

You pick a job on the **galaxy map**, read its profile, hard sides included, and choose a level. Then you work a **shift**: colleagues message you, the clock runs, and you search logs and documents to find out what went wrong. At the end you get your **result** with feedback. What you see here is sample data.

## Slide 29: Part 3: Evaluation and conclusion (1:15)

Now the evaluation.

## Slide 30: Evaluation overview: FE, BE, AI (1:17)

We tested three parts. The **frontend** has to run on a phone with slow internet, and it does not meet that yet. The **backend** meets its limit at the load we expect. For **AI**, keyword grading failed, so we moved to AI judges, which no expert has checked yet. We also have 1,100 unit and component tests. They all pass and cover **55 percent** of the statements: almost 90 in the game rules, but zero in the services that need a database.

## Slide 31: Frontend and backend results (1:57)

On mobile, the player's app scores **65.7** for performance, against 83.9 on desktop. That misses our target, mostly because one large script has to load first. The backend does better. With 500 users, 95 percent of requests took **under 30 milliseconds**, and our budget is 200. At 1,000 users, twice the load we expect, it went up to 485. Everything ran on **one MacBook Pro with an M4 chip**, with a stand-in AI.

## Slide 32: AI results on three test plays (2:32)

We tested grading on three scripted plays, with cheap, mid-range and strong models. The cheap ones are out: their grades change between runs, and some of their quotes are not real. The **mid-range ones pass on quality**, but they are too slow: 66 seconds per call, and our limit is 30. We measured agreement with the strong models, because **we have no expert grades yet**. The narrator is fast enough, 3.8 seconds per turn, but 2 of its 29 turns failed and paused the shift.

## Slide 33: Conclusion and contributions (3:12)

To conclude, we set four goals. Our process runs from an expert's brief to a **draft game**. The three judges run in a **pilot**. Guidance to the next job is designed, and runs on sample data. And grading one play cost at most **22 cents**. What we add is a way for experts and AI to write scenarios together, a way to check AI grading, and a prototype of two applications.

## Slide 34: Limitations and plan for the next phase (3:47)

The biggest gap is that **no expert has checked our results**. Only one shift is playable, and some legal questions are open. We propose **15 weeks** for the next phase: finish both apps, have at least three experts per role grade the same plays as our AI, then test with users. The experts' time is the main risk, so we want to book them early.

## Slide 35–36: References (4:18)

These are our main sources.

## Slide 37: Thank you (4:22)

Thank you for listening. We are happy to take your questions.
