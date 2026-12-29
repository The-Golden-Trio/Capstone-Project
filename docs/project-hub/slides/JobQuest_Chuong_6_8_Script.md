# JobQuest defence script, part 3: AI, interface, evaluation, conclusion (slides 26–37)

Deck: [JobQuest_Bao_Ve_DATN.html](JobQuest_Bao_Ve_DATN.html). 607 words, about 4:56 at 130 words per minute with a short pause at each slide. Times start when this part starts. Bold marks the words to stress. The script of all three parts is in [JobQuest_Bao_Ve_DATN_Script_Day_Du.md](JobQuest_Bao_Ve_DATN_Script_Day_Du.md).

## Slide 26: AI works, code controls (0:00)

Thank you. Today, we use existing models, and **our code controls them**. Before play, AI will help experts draft and test scenarios. During play, Qwen writes the lines, but it **never sees the scoring keys**. Three judges, from Anthropic, OpenAI, and Google, grade the answers. Every yes needs evidence, and our code checks it. Without AI, the shift pauses and keeps your progress, so JobQuest is **AI-native**. Later, with enough expert-checked grades and real plays, we plan to **train a small decision model** to cut the cost.

## Slide 27: How data leaves Vietnam (0:41)

The AI providers are abroad. In our design, accounts and answers are stored **in Vietnam**. Before each AI call, the worker replaces known personal details, and sends only what the task needs. Providers must not train on it. Each call is still a **cross-border transfer**, so consent and a legal assessment come before real users.

## Slide 28: UI/UX: choose, work, see the result (1:08)

Here is the player's app. On the **Galaxy Map**, you choose a job. The **job profile** shows the work, even the hard sides. You pick a **level**, work a **shift** with a chat and a clock, and use **work tools** to find the clues. At the end, you see the **result** and the feedback. These screens use sample data.

## Slide 29: Part 3: Evaluation and conclusion (1:37)

Now, how good is it?

## Slide 30: Evaluation overview: FE, BE, AI (1:41)

The **frontend** must work on a phone with slow internet. It is not there yet. The **backend** must save each answer within 0.2 seconds, and it does, at the load we expect. The **AI** must grade like an expert. Keyword grading failed, while our AI judges look promising. All unit and component tests pass. But **no real users or experts took part yet**, and most non-functional requirements are not fully measured.

## Slide 31: Frontend and backend: measured (2:15)

On mobile, the average performance score is **65.7**, against 83.9 on desktop. The main cause is one large script, not the architecture. Accessibility scores 94.6, but it still needs a manual check. For the backend, with up to 500 virtual users, 95 percent of requests finished in **under 30 milliseconds**. In a stress test with 1,000 users, it was 485 milliseconds, over our budget. We used one laptop, and a stand-in AI.

## Slide 32: Pilot: AI judges and AI narrator (2:50)

We tried our **three AI judges** on three scripted plays. The **cheaper** models failed: they were not consistent, and some quotes were not real. The **middle** models passed, at about three quarters of the cost of the stronger ones. But one of them took 54 seconds per call, and our limit is 30. We compared them with the stronger models, **not with human experts**. So this is promising, but not proof. The **AI narrator** is fast: 95 percent of finished turns took under four seconds, and 83 percent of all turns passed our checks at the first call.

## Slide 33: Conclusion and contributions (3:36)

To conclude, we had four goals. **Realistic tasks**: our process works up to a draft game. **Fair grading**: the panel works, but it is not yet compared with experts. **Guidance**: it is designed, and runs on sample data. **Free access**: grading one play cost at most 22 cents in our pilot. Our main contributions are a way for experts and AI to write scenarios together, a way to check AI grading, and a prototype of two applications.

## Slide 34: Limitations and plan for the next phase (4:13)

Our biggest limitation is that **no expert has checked our results yet**. We also have only one playable shift, and open legal questions. We propose a **15-week plan**. We fix the foundation, complete both apps, and then compare our AI with at least three experts per role. Finally, we test with users and deploy. The main risk is the experts' time, so we will book them early.

## Slide 35–36: References (4:46)

These are our main sources.

## Slide 37: Thank you (4:50)

Thank you for listening. We are happy to take your questions.
