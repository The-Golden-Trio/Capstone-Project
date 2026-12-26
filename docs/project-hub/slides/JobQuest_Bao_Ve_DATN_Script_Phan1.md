# JobQuest defence script, part 1 (slides 1–12)

Deck: [JobQuest_Bao_Ve_DATN.html](JobQuest_Bao_Ve_DATN.html). About 4:45 at 140 words per minute, 5:00 at a slower pace. Bold marks the words to stress.

## Slide 1: Cover (0:00)

Good morning, members of the committee. Today we present JobQuest: a platform that lets people **try the job before they pick the career**. Our advisor is Associate Professor Võ Thị Ngọc Châu.

## Slide 2: Agenda (0:17)

Our talk has three parts: the problem and our objectives, the solution with a demo, and the evaluation.

## Slide 3: Part 1: Problem and objectives (0:26)

Let me start with the problem.

## Slide 4: Choosing a major before seeing the job (0:30)

Many students choose a major before they see what the job is really like. In a 2026 survey of nearly 9,200 students at ten universities, about **a third** were unsure about keeping their major. More than one in five chose it under their parents' guidance. And nearly one in five started university without a clear career direction. Why does this happen?

## Slide 5: Problem: real work is hard to see (0:57)

Because real work is hard to see. It is like an iceberg. The job title and the salary are above the water. The daily pressures, the recurring tasks, and the trade-offs **stay below**, until you start working. Research shows that missing information makes it harder to choose a career. And seeing the job in advance, both the good and the bad sides, is linked to more accurate expectations. So how do people explore jobs today?

## Slide 6: Current options leave a gap (1:31)

Interest tests and AI chatbots are easy to reach, but they give advice, not real work. In career counselling, one adviser supports many students. Workplace visits are short, and few places offer them. Internships and job trials are the closest to real work, but places are limited, and they take a lot of time. In short: **what scales does not show the job, and what shows the job does not scale**. That is where JobQuest comes in.

## Slide 7: Our objective: try, learn, decide (2:06)

Our objective has three steps. First, people **try** work tasks that represent the job. Second, they **get feedback** on their own answers. Third, they **choose** what to explore next. We do not tell people which job to pick. We help them find out for themselves. So, has anyone done this before?

## Slide 8: Related work: academic research (2:30)

In research, there are three directions. Tools like CareerSim and Future You help users reflect on their future. CareerPooler simulates a career as a pool game. And a counselling chatbot supports career decisions. These studies mainly look at reflection and engagement. **We also propose scoring the work that users do.**

## Slide 9: Related work: deployed systems (2:53)

Among deployed systems, we see three groups. Forage, EntryLevel, and Anthropos let users do sample work. Careersim.ai offers interview practice, and Hidden Door tells stories in fixed fictional worlds. O\*NET and Vietnamese platforms offer interest tests and job guides.

## Slide 10: No known system combines all parts (3:11)

This table puts them side by side. Each group covers part of the need, but none covers all of it. Please look at the fourth row: **evidence for scores**. Some systems give scores, but we found no public evidence that these scores agree with independent experts. So the gap is one system with three things together: **tasks guided by experts, validated scores, and career paths**. The JobQuest column shows our design, not measured results.

## Slide 11: Four objectives and the scope (3:44)

From this gap, we set four objectives. One: tasks that are true to the occupation. Two: scores that agree with experts. Three: guidance on what to explore next. Four: free and sustainable access. For the scope, we have 221 occupation profiles, and 22 are in IT. The pilot is **planned** for three roles: back-end, DevOps and cloud, and business analysis. Our results are for feedback only. They do not decide for the user.

## Slide 12: Practical and scientific significance (4:17)

What does this bring? In practice, learners can try jobs for free before choosing, and schools get support for career counselling. For science, we study whether AI content stays true to the job, and whether AI scores agree with experts. That is the end of part one. Next, we look at the challenges and our solution.
