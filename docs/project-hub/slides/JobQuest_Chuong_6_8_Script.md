# Script thuyết trình Chương 6–8

- Slide đi kèm: [JobQuest_Bao_Ve_DATN.html](JobQuest_Bao_Ve_DATN.html), slide 30–42. Số slide dưới đây là số thứ tự trong file đó.
- Phần nói gồm 820 từ, khoảng 5 phút 51 giây ở 140 từ/phút, 7 phút 27 giây nếu nói chậm 110 từ/phút, chưa tính demo trực tiếp.

## Chương 6

### Slide 30: What has been implemented

Thank you. I will show what we built, how well it works, and what comes next.

A player can sign in, play a work shift, and send each answer turn by turn. Three AI judges then grade the answers.

On the staff side, an expert writes the context and AI makes a draft. A second expert reviews it, and an administrator builds a draft game.

Ten of our nineteen modules are built. Five, like data import and monitoring, are only designed. Some screens, like the map, still use sample data, and a shift has no real score yet.

### Slide 31: Demo: one complete shift

Here is one complete shift. First, you choose a job on the map. Second, you take a shift and read about the company. Third, you work: you talk to colleagues, read the logs, and write an email. Last, you see a summary with comments.

These pictures come from demo mode, so the score you see is only sample data.

### Slide 32: Evaluation and conclusion

Now, how good is it?

### Slide 33: Testing

We have 1,100 automated tests, and all of them pass. They cover about 55 percent of the code, but not evenly. Most of them protect the riskiest parts: the game rules and the AI layer. The services that need a database have no tests yet.

These tests use a fake AI model, so they check the system, not the quality of the AI. We still need integration, end-to-end, and penetration tests.

## Chương 7

### Slide 34: Evaluation overview: FE, BE, AI

We evaluated three parts. The frontend must work on a phone with a slow connection. The backend must answer within 0.2 seconds at the load we expect. And the AI must grade fairly, at a low cost.

In short: the frontend is not there yet on mobile. The backend meets its target. For AI, we only have pilot results. And most of our 19 non-functional requirements are not fully measured yet.

### Slide 35: Frontend and backend: measured

On mobile, the average performance score is 65.7, against 83.9 on desktop. The main reason is one large script that must load first. We know the causes, and none of them is in the architecture. The automatic accessibility score is 94.6 on average, but we still need a manual check.

For the backend, with up to 500 virtual users, 95 percent of requests finished in under 30 milliseconds. As a stress test, we also tried 1,000 users, twice the expected load. There it grew to 485 milliseconds, over our budget. We measured this on one laptop, with a stand-in AI.

### Slide 36: 0.30

Why not simply grade by keywords? We tested that. Its agreement with our own levels was only 0.30, and we need at least 0.70.

It gave low marks to good answers in different words, and top marks to answers that only repeat keywords. So we need something that understands the answer.

### Slide 37: Pilot: AI judges and AI narrator

So we use a panel of three AI judges. We tried it with three groups of models: cheaper, middle, and stronger.

The cheaper models failed two checks. They were not consistent, and some of their quotes were not real. The middle models passed both, at about three quarters of the cost of the stronger ones. But we cannot use them as they are: the Google model took about 54 seconds per call, and our limit is 30.

One important point: agreement here is against the stronger models, not against human experts. So this is a promising sign, not proof, and we have not chosen a group yet.

We also tested the AI that writes the lines. 83 percent of its turns passed our checks at the first call, and 95 percent of the finished turns took under four seconds. Two of the 29 turns failed, so the shift paused and kept the progress, as designed.

## Chương 8

### Slide 38: Conclusion and contributions

To conclude, we had four goals.

First, realistic tasks: our process works up to a draft game. Second, fair grading: the panel works, but we have not compared it with experts. Third, guidance to the next job: it is designed, and the screens use sample data. Fourth, free access: we have a public-benefit model, and grading one play cost at most 22 cents in our pilot.

Our main contributions are a way for experts and AI to write scenarios together, a way to check AI grading, and a prototype of two applications.

### Slide 39: Limitations and plan for the next phase

Our biggest limitation is that no industry expert has checked our results yet. We also have only one playable shift, and no release process. Some legal questions are also open.

We propose a 15-week plan. First, we fix the foundation. Then we complete the player app and the staff app. After that, we measure our AI against real experts. At least three experts per role will grade on their own, without seeing the AI grades. Finally, we test with users and deploy.

The main risk is the experts' time, so we will book them early.

### Slide 40–41: References

These are our main sources. The full list is in the report.

### Slide 42: Thank you

Thank you for listening. We are happy to take your questions.
