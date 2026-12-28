# Script thuyết trình Chương 4–5

- Slide đi kèm: [JobQuest_Chuong_4_5_Deck.html](JobQuest_Chuong_4_5_Deck.html). Số slide dưới đây là số thứ tự trong file đó.
- Phần nói là slide 1–12, 558 từ, ước tính khoảng 5 phút 12 giây.
- Slide 13 là trang ngăn cách, slide 14–22 là dự phòng cho câu hỏi phản biện nên không có trong script này.

## Chương 4

### Slide 1: Chapter 4: The proposed system

Hello everyone. Chapter 4 presents our system: who it serves, its rules, and the problems we must solve.

### Slide 2: Try one work shift, end to end

This is our prototype, in demo mode, so the replies are prepared. You are a back-end engineer. A service is slow. You read the logs, ask your colleagues, and report before noon.

With live AI, models play your colleagues, and three AI judges grade your work. Then you see your skill levels.

### Slide 3: Four user groups, 41 user needs

We designed it for four groups. Explorers play. Domain experts own the job content. Content administrators arrange and publish it. System administrators manage accounts, AI models, and cost.

From 41 user needs, we wrote 43 functional and 19 non-functional requirements.

### Slide 4: Rules that protect the user

Our business rules protect the user. In most jobs, the first level needs no experience. Higher levels need real skill, never money. Results never go to employers. And we show the hard side of each job.

JobQuest is free. Sponsors have no say in the content.

### Slide 5: Four research problems

We have four research problems. Can AI write scenarios that are true to the job? Can AI grade like an expert? How does a work day become a fair shift? How can the story adapt, but stay true?

For grading, we tested a keyword grader on our own sample answers. Its agreement with our levels was 0.30. We need at least 0.70.

### Slide 6: Each difficulty shapes the design

These problems shape our design. AI can sound right but be wrong, so experts set the facts. One AI judge can be biased, so we use three, from three model families. And JobQuest is free, so each session has a cost limit.

## Chương 5

### Slide 7: Chapter 5: Analysis and design

Chapter 5 turns these needs into a design.

### Slide 8: Every scenario needs expert review

First, content quality. In our design, one expert writes a scenario, and a different expert reviews it. Then an administrator builds the game, and the author plays it before release.

Today, the prototype works up to the draft game. We have no industry experts yet, so the shift you saw is our own draft.

### Slide 9: Technology chosen by nine criteria

We chose our technologies using nine criteria. With NestJS, the browser and the server use one language, so they share the same game rules. PostgreSQL protects important rules inside the database. And our own gateway lets us change the AI provider.

### Slide 10: Save the turn first, then call AI

We have one codebase and two processes. Our rule: save first, call AI later.

The API saves the player's turn. If it needs AI, a job goes to the queue. The worker replaces known personal details, and calls the AI. If the AI fails, the turn is already safe.

We tested 500 virtual users on one laptop, with a stand-in AI. 95 percent of requests finished within 17.2 milliseconds. Our budget for saving is 200. Real AI takes seconds.

### Slide 11: AI writes and grades; code controls

We did not train a model. Existing models write and grade. Our code controls them.

Judges answer yes or no, and every yes needs evidence. Our code checks it, and takes the middle level of the three. In a small pilot, all 454 quotes from the middle-tier judges were real. That does not prove the grades are right, but the judges did not invent their evidence.

### Slide 12: System design, working prototype

Our design has 53 use cases and 19 modules. Ten are built, four are partly built, and all 1,100 unit and component tests pass. But staff drafts cannot reach players yet.

One big question remains: do our AI judges agree with real experts? We plan to test that. Thank you.
