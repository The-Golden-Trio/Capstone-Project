# Abstract {-}

Occupational choice is commonly made with limited direct knowledge of the work involved. Research on career decision-making identifies insufficient occupational information as a principal source of difficulty, and the realistic job preview literature establishes that balanced, candid previews improve person–job fit and reduce subsequent regret. Delivering such previews has historically required either workplace exposure or content authored occupation by occupation, neither of which scales. This project designs, implements, and evaluates a platform that uses generative language models to deliver experiential occupational exposure at greater breadth, and examines whether competence demonstrated within such an experience can be measured with sufficient reliability to be useful.

The report establishes the evidence base for this approach, reviews existing research prototypes and deployed systems against criteria derived from properties the literature identifies as consequential for learning systems, and specifies a proposed platform in which occupations are presented as performable tasks, responses are assessed against expert-authored rubrics, and demonstrated competence determines subsequent exploration. The review finds that the constituent techniques have been demonstrated separately but not in combination, and that existing systems in this area report assessment agreement without chance correction or difficulty stratification. The evaluation therefore reports chance-corrected agreement and consistency across repeated runs, so far in pilots on a single occupational field and without independent labels. The report covers the introduction, background, related work, the proposed system, its analysis and design, the implementation and testing, an evaluation of the prototype, and conclusions. Measured on a single process, the prototype's API served the explorer traffic expected at the first two stages of the roadmap without error, and pilots showed that keyword scoring, the only alternative to a language-model judge, agrees poorly with designed levels (quadratic weighted kappa 0.30), and that, against stand-in reference levels on one seed, the cheaper tier of the judge panel falls below the thresholds for real quotes and consistency.

**Keywords:** career exploration, experiential learning, realistic job preview, large language models, automated assessment, stealth assessment, serious games.

# List of Abbreviations {-}

| Abbreviation | Expansion |
|---|---|
| API | Application Programming Interface |
| ASVS | Application Security Verification Standard |
| BR | Business Rule |
| BVA | Boundary Value Analysis |
| CDN | Content Delivery Network |
| DC | Design Constraint |
| DT | Decision Table |
| DR | Data Requirement |
| ECD | Evidence-Centered Design |
| EP | Equivalence Partitioning |
| ERD | Entity–Relationship Diagram |
| ESCO | European Skills, Competences, Qualifications and Occupations |
| FR | Functional Requirement |
| HCMUT | Ho Chi Minh City University of Technology |
| I-CVI | Item-level Content Validity Index |
| JWT | JSON Web Token |
| LLM | Large Language Model |
| MC/DC | Modified Condition/Decision Coverage |
| MBTI | Myers–Briggs Type Indicator |
| MOET | Ministry of Education and Training (Vietnam) |
| NFR | Non-functional Requirement |
| O\*NET | Occupational Information Network |
| OWASP | Open Worldwide Application Security Project |
| REST | Representational State Transfer |
| RIASEC | Realistic, Investigative, Artistic, Social, Enterprising, Conventional |
| RJP | Realistic Job Preview |
| RP | Research Problem |
| S-CVI/Ave | Scale-level Content Validity Index, averaging method |
| SCCT | Social Cognitive Career Theory |
| SDT | Self-Determination Theory |
| SM | State Machine (as in SM-01) |
| SSE | Server-Sent Events |
| TLS | Transport Layer Security |
| UC | Use Case |
| UML | Unified Modeling Language |
| UR | User Requirement |
| ĐACN | Đồ án chuyên ngành (Specialized Project) |

---

# Chapter 1 — Introduction

## 1.1 Motivations

Occupational choice is among the most consequential decisions an individual makes, and it is typically made with limited direct knowledge of the work itself. A prospective entrant selects a field on the basis of job titles, salary figures, and descriptions authored by parties with an interest in recruiting them. The texture of the work — its daily pressures, its trade-offs, the tasks that occupy most of its hours — generally becomes apparent only after entry, when the cost of reversing the decision is high.

Research on career decision-making identifies the mechanism behind this difficulty. In the taxonomy of Gati, Krausz and Osipow [1], whose structure was recently confirmed across thirteen countries [2], insufficient information about occupations constitutes a principal category of decision difficulty, distinct from indecisiveness or inadequate self-knowledge. The obstacle is informational rather than dispositional: individuals are not primarily unable to decide, but unable to decide on an adequate basis.

Conditions in Vietnam illustrate the problem in a particularly compressed form. Entry to higher education is mediated by national examination results and published admission benchmark scores, so the selection of a field of study is effectively completed at seventeen or eighteen, under time pressure, and is constrained by the applicant's score relative to institutional thresholds rather than by any assessment of occupational fit [3]. The decision is frequently not the applicant's own. A 2026 survey of approximately 9,200 students across ten Vietnamese universities reported that more than one fifth had selected their field on parental direction, that nearly one fifth had entered without a defined occupational goal, and that around a third were subsequently uncertain whether they would choose the same field again [4]. Labour-market data indicate the downstream cost. Analysing successive waves of the national Labour Force Survey, Tran et al. [5] found the proportion of graduates in fully matched employment declining over time, with vertical and combined mismatch carrying measurable wage penalties; related analyses associate the same pattern with underutilised human capital at national scale. Employer-reported skills shortages, particularly in science and technology fields, compound the effect.

The prevailing response, in Vietnam and elsewhere, is psychometric. Interest inventories derived from Holland's typology, personality instruments in the Myers-Briggs tradition, and their commercial derivatives dominate career guidance provision. These instruments are informative about preferences but structurally unable to address the difficulty Gati's taxonomy identifies: they elicit what an individual believes about themselves rather than supplying information about occupations, and they cannot establish whether that individual would perform or persist in a given role. Their measurement properties are also contested. Early retest studies found that a substantial share of respondents were assigned a different Myers-Briggs type after only a few weeks [6], whereas the publisher reports test–retest coefficients of 0.81 to 0.86 on the underlying continuous scales [7]; the instability concerns the dichotomised type labels on which guidance is usually based, for respondents whose scores lie near a boundary. The more fundamental limitation is not reliability but what is measured: a stable preference remains a preference, not information about the work.

An alternative is well established in organisational psychology but rarely applied to career exploration. The realistic job preview literature demonstrates that balanced previews, including a role's unattractive features, improve person–job fit and reduce subsequent turnover, with perceived honesty identified as the operative mechanism [8][9]. Such previews are, in effect, information about the work delivered before commitment. Their delivery, however, has historically depended on either direct workplace exposure or content authored case by case, neither of which scales to the breadth of occupations an undecided student might wish to consider. Recent advances in generative language models alter this constraint, and that change in feasibility motivates the present project.

## 1.2 Objectives

The overall objective is to enable a person facing an occupational decision to experience the work of an occupation, receive an assessment of how they performed it, and use that assessment to decide which occupations to explore further — before committing to one. This objective is realised by JobQuest, a deployable platform specified in Chapter 4. The present phase delivers a working system covering the information technology field; the subsequent capstone phase extends its occupational coverage and operational maturity.

The overall objective is pursued through four specific objectives:

1. To deliver occupational tasks that remain faithful to the occupations they represent, by constraining AI generation with expert-authored material, so that the experience a user receives conveys accurate information about the work.
2. To assess users' responses, including open-ended ones, through automated judgment whose agreement with domain experts is established, so that the result, feedback, and guidance a user receives can be relied upon for formative use.
3. To convert demonstrated competence into guidance on which occupations a user is prepared to explore next, so that exploration builds on what the user has shown they can do.
4. To make the platform freely and sustainably available, with occupational content governed by domain experts, so that access to occupational experience does not depend on a user's ability to pay.

The first two specific objectives correspond to the research problems RP-1 and RP-2 stated in Section 4.2.2, and the first and third also depend on RP-3 and RP-4, the engine and the orchestration of the story; the fourth is realised through the business model (Section 4.1.5).

## 1.3 Scope

The system delivered in this phase is complete in function and bounded in coverage to the information technology field and its specialisations. The coverage boundary is methodological: verifying the first two specific objectives requires expert-authored scenarios and expert judgments, which need domain expertise that the project holds in this field. The design is domain-agnostic, so extending coverage to further fields requires expert authoring rather than redesign.

Within this coverage the work comprises the authoring of occupational scenario material by domain experts and their review of the scenarios generated from it; the presentation and publication of that material by content administrators; AI generation and adaptation of task scenarios from that material; automated assessment of structured and open-ended responses, returning a result, feedback, and guidance; a competence-based progression model linking levels and adjacent occupations; the presentation and engagement design described in Section 4.2.1; a supporting orientation conversation for users uncertain where to begin; administration of the occupation catalogue and of the AI models; and a pilot evaluation of the AI tier (Section 7.3).

## 1.4 Significance of the Project

### 1.4.1 Significance from the Practical Perspectives

The practical contribution is a freely accessible means of acquiring occupational information experientially before commitment, for students selecting a field of study, graduates entering the labour market, workers considering transition, and the institutions that guide them. Its value rests on three established findings: that balanced, honest previews improve fit and reduce later regret [8][9]; that the obstacle they address, insufficient occupational information, is a principal source of career decision difficulty [1][2]; and that performing authentic tasks is the strongest source of self-efficacy, which social cognitive career theory identifies as a determinant of choice and persistence [10][11]. Because the platform is designed to be offered without charge and operated in partnership with public education authorities (Section 4.1.5), its reach does not depend on users' ability to pay. This matters particularly in Vietnam, where the decision falls at an age and within a family setting that leave most applicants little opportunity to observe the work they are selecting, and where the existing guidance market consists almost entirely of self-report instruments.

### 1.4.2 Significance from the Scientific Perspectives

The scientific contribution lies in artificial intelligence applied to education, in two problems that current research identifies as open. The first is grounded generation of educational content: language models produce fluent instructional material readily, but fidelity to a specified domain requires explicit constraint, and the project designs an expert-in-the-loop generation method, whose accuracy has not yet been measured. The second is validated automated assessment: language models are increasingly used in educational technology to judge open-ended learner responses, yet reported agreement is systematically optimistic, and chance-corrected, difficulty-stratified validation is rarely reported. The project designs such a validation for the setting of behavioural, or stealth, assessment, where the evidence of competence is the learner's performance of a task rather than an answer to a test item; so far it has been piloted without independent labels (Section 7.3).

The application setting is itself a contribution to educational technology. Experiential career education has not previously combined these techniques, and the systems that approach it are research prototypes evaluated through small qualitative or within-subject studies. An evaluation reporting chance-corrected agreement and consistency across repeated runs offers a more reproducible basis for the claims such systems make.

## 1.5 Report Structure

The report has eight chapters, a plan for the capstone phase, the references, and seven appendices.

Chapter 1 introduces the project: the motivations, the objectives, the scope, the practical and scientific significance of the work, and this structure. Chapter 2 establishes the background: the evidence that experiential exposure conveys occupational information more effectively than description, the basis for measuring competence from behaviour, the conditions under which game-based delivery supports rather than displaces learning, relevant career-development theory, the generative and assessment technologies involved, and the data resources and benchmarks available for grounding and evaluation. Chapter 3 reviews related work, examining research prototypes and deployed systems, deriving criteria for comparison, and identifying the gap the project addresses. Chapter 4 describes the proposed system: its business context, its research problems and challenges, and the user, functional, non-functional, and data requirements. Chapter 5 presents the analysis and design: the business processes, use cases, and states; the comparison and choice of technologies; and the architecture, data, AI, API, interface, test, and data-processing designs. Chapter 6 reports what has been implemented and how it is tested. Chapter 7 evaluates the prototype's frontend, backend, and AI components. Chapter 8 summarises the achievements and the future work. The Plan for Capstone Project then sets out the phases of the next semester, the responsibilities of the team members, and the risks.

The References list the sources cited by number throughout the report.

The Appendices hold the material that supports the chapters and is kept out of the main text for length: Appendix 1, the use case descriptions; Appendix 2, the diagrams that Chapter 5 refers to but does not print; Appendix 3, requirement verification and architecture details; Appendix 4, the traceability from requirements to design and implementation; Appendix 5, the details of the test plan and the test cases; Appendix 6, the repository map and the commands behind the counts of Chapter 6; and Appendix 7, the other user interface screens.

---

# Chapter 2 — Background Knowledge and Technologies

This chapter assembles the evidence on which the proposed design rests. Sections 2.1 and 2.2 concern learning and measurement: whether performing a task conveys understanding that description cannot, and whether competence can be inferred from performance. Section 2.3 examines game-based delivery, including evidence qualifying its effectiveness. Section 2.4 summarises career-development theory. Sections 2.5 and 2.6 address the generative and assessment technologies and the data resources available for grounding and evaluation, and Section 2.7 considers responsibility constraints arising from the intended user population.

## 2.1 Experiential learning and realistic job previews

Kolb's model of experiential learning [12] characterises learning as a cycle in which concrete experience is transformed through reflective observation into abstract conceptualisation and subsequent active experimentation. The model's implication for occupational information is direct: an occupational description supplies conceptual content without the experience from which, on this account, durable understanding is constructed. Whatever a description conveys, it does not engage the transformation process the model describes.

The realistic job preview literature provides the corresponding empirical tradition [13]. A realistic job preview presents a balanced account of a role, including features an applicant might find unattractive, in place of a promotional account. Four meta-analyses converge on its effects [8][9][14][15]. Phillips [8], synthesising forty studies, associated such previews with reduced inflation of expectations, increased self-selection, improved performance and lower voluntary turnover, and additionally found richer audiovisual previews more effective than written ones — a finding that bears directly on delivery format. Earnest, Allen and Landis [9], in a path analysis over fifty-two studies and approximately seventeen thousand participants, identified perceived honesty as the mediating mechanism, indicating that the effect depends on the preview's candour rather than merely on its informational content. No meta-analysis has since superseded it; the most recent umbrella review of the field identifies it as the current synthesis [16].

Whether simulated experience transfers to real performance is addressed by the simulation-based learning literature. Cook et al. [17] and McGaghie et al. [18] established substantial effects for technology-enhanced simulation within health professions education, where the paradigm originated. Of greater relevance here, Chernikova et al. [19], synthesising 145 studies in higher education, reported a large overall effect that generalised across academic domains rather than remaining confined to clinical training, and further found that scaffolding — worked examples for novices, reflective prompts for more advanced learners — moderated outcomes.

Taken together, these three literatures support a specific proposition: that an honest, performed representation of a role conveys occupational information more effectively than description, and that the effect is not restricted to the clinical domains in which simulation research began.

## 2.2 Assessment of competence from behaviour, and competency-based progression

If a learner performs tasks rather than answering questions about themselves, the assessment problem changes accordingly. Evidence-centered design, developed for assessment within game environments under the term stealth assessment [20], addresses this by decomposing the problem into three linked models: a competency model specifying what is claimed to be measured, an evidence model specifying which observable behaviours constitute evidence for those claims and with what weight, and a task model specifying situations that elicit the relevant behaviour.

| Model | Function | Requirement it imposes |
|---|---|---|
| Competency | Defines the constructs claimed to be measured | Constructs must be specified independently of any single task if inferences are to transfer |
| Evidence | Maps observed behaviour to inferences about the constructs | Each observable must be attributable to a named construct; unattributable observations yield uninterpretable scores |
| Task | Specifies situations that elicit relevant behaviour | The target construct must be necessary to task completion, not merely permitted by it |

: Evidence-centered design models and the requirements they impose.

The third requirement is the most demanding and the most frequently unmet. Shute et al. [21] obtained significant correlations between in-game estimates of problem-solving and external measures precisely because the tasks could not be completed without deploying the measured competency. Where a task admits a route that bypasses the target construct, the evidence model measures something other than what it claims. Task authoring in such systems is consequently a psychometric activity rather than a purely editorial one.

A related question is what an assessment result entitles a learner to do next. Competency-based progression [22] treats competence as a transferable and independently verifiable unit rather than as an attribute of a completed course or an occupied role. On this account, competence demonstrated in one context constitutes evidence bearing on readiness for adjacent contexts. Establishing which contexts are genuinely adjacent requires an external basis, and standard occupational taxonomies supply one by describing occupations in terms of constituent skills and work activities, discussed in Section 2.6.

Where a task asks the learner to choose among actions rather than to write, the relevant assessment tradition is the situational judgment test, which presents work situations with response options that differ in effectiveness and is commonly characterised as a low-fidelity simulation [23]. A meta-analysis of 102 validity coefficients from 10,640 people found situational judgment tests validly and generalisably related to job performance (ρ = .34) [24], and their items measure distinguishable constructs such as interpersonal skill, teamwork, and leadership rather than a single ability [25]. Two further findings bear on design. The established development process derives scenarios and response options from critical incidents supplied by subject-matter experts [26], and a separate group of experts rates each option's effectiveness to form the scoring key [27]. The wording of the response instruction also changes the construct measured: asking what a respondent would do relates more to personality, whereas asking which action is most effective relates more to cognitive ability [28]. Options scored in this way are keyed along a range from ineffective or harmful to highly effective, and each carries an expert-rated profile of effectiveness across competencies. An option may accordingly be correct, in the sense of the most effective response; a trade-off, effective for one competency at a cost to another; or wrong, ineffective or harmful and keyed with negative effectiveness.

## 2.3 Game-based delivery: evidence, moderators, and limits

Game-based delivery is frequently proposed for educational systems and frequently overstated. The evidence supports it conditionally, and the conditions are specific enough to constrain design.

Effects and moderators. Hamari, Koivisto and Sarsa [29] found gamification effects generally positive but dependent on context and user. Sailer and Homner [30], in the principal learning-specific synthesis, reported significant but modest effects — cognitive g = .49, motivational g = .36, behavioural g = .25 — and identified narrative and the combination of competition with collaboration as moderators, noting the effectiveness of narrative paired with a persistent developing avatar. Bai, Hew and Huang [31] and Clark, Tanner-Smith and Killingsworth [32] report comparable medium effects with design features moderating outcomes.

The competence qualification. A meta-analysis by Li, Hew and Du [33] disaggregates these effects by psychological need and yields a result that materially constrains claims made for such systems: gamification produced large gains in perceived autonomy (g = 0.638) and relatedness (g = 1.776) but only a marginal effect on competence (g = 0.277). Gamification, in other words, reliably improves how learners feel about an activity while doing comparatively little for what they can do. Zeng et al. [34] add that particular element combinations underperform, with one common configuration associating negatively with academic performance. Any system asserting skill development must therefore locate the mechanism of that development in something other than reward structures.

Evidence by genre. Genre-level findings differentiate more usefully than aggregate ones. Role-play methods show an overall effect of approximately 0.82 with the largest component on skill acquisition [35], the strongest genre-level support for role-based designs. Simulation games carry the most occupationally relevant evidence and the clearest caveat: Sitzmann [36], synthesising sixty-five studies, found simulation-taught trainees exceeded comparison groups on self-efficacy, declarative and procedural knowledge and retention, but only where the game actively conveyed material, permitted learner control, and supplemented other instruction — when it constituted the sole method, comparison groups performed better, and the analysis reported evidence of publication bias. Wouters et al. [37] similarly found serious games effective for learning and retention while not necessarily more motivating than conventional instruction, and most effective as a supplement across multiple sessions. Narrative and branching-story formats reinforce engagement and learning [38], consistent with the narrative moderator above. Procedurally varied and randomised formats support replayability, but the evidence here is double-edged: randomised-reward mechanisms are robustly associated with problem gambling and reduced wellbeing among purchasers [39], which distinguishes variation used for content variety from variable-ratio reward scheduling.

Motivational basis. These findings are commonly interpreted through self-determination theory [40], under which motivation depends on satisfaction of needs for competence, autonomy and relatedness. The mapping is reasonably direct: progression and mastery structures address competence, meaningful choice addresses autonomy, and social or comparative features address relatedness, the least studied of the three in game research.

The implication for design is that engagement mechanisms and learning mechanisms should not be conflated. Narrative, progression and choice are supported as engagement structures; skill acquisition, on this evidence, must derive from the authenticity of the tasks themselves.

## 2.4 Career-development theory

Four theoretical traditions inform career guidance provision and the design of systems supporting it. Holland's typology [41] models occupational choice as person–environment congruence and underlies the interest inventories in widespread use, including the public-domain instrument distributed with the O\*NET occupational database. Social cognitive career theory [10][42] identifies self-efficacy, built principally through mastery experience, as a determinant of interest formation and choice — a mechanism accessible to systems in which users perform tasks rather than report preferences, and inaccessible to instruments that only elicit self-description. Super's life-span theory [43] holds that vocational self-concept develops over time, so that occupational fit is properly understood as changing rather than fixed. Krumboltz's happenstance learning theory [44] extends this by treating unplanned events as a normal and potentially productive component of career development rather than as disruption.

Social cognitive career theory also specifies how self-efficacy forms, which determines what a system of this kind can and cannot affect. Following Bandura [45], self-efficacy derives from four sources: mastery experiences, vicarious experiences of others' performance, verbal and social persuasion, and affective and physiological states. Their contributions are unequal. A model-based meta-analysis identified mastery experience as the strongest source [11]; the finding has been extended to career exploration and decision-making [46] and confirmed longitudinally in a three-wave study of 1,512 university students, in which mastery experience exerted the greatest sustained influence on career decision self-efficacy [47]. Two qualifications follow for systems that deliver experience through simulated tasks. Such systems engage mastery experience directly and persuasion through feedback, but provide little vicarious experience and do not target affective states. And because self-efficacy is task-specific, a system can build it only for the tasks it actually presents: where interaction is text-based, it can address competencies expressed through written analysis, prioritisation, and decision-making, but not those expressed through speech or physical performance, such as oral fluency in an interview. Section 4.2.3 compares these competencies with their counterparts in live work situations.

The last two traditions jointly support a position that career guidance systems seldom represent: that a career decision is situated within a whole life, subject to circumstances — obligations, health, relationships, relocation, changing values — that alter what constitutes a suitable path. Where a system models occupational fit as a fixed verdict, this dimension is lost. The consideration carries particular weight in contexts where career decisions are made within strong family and social expectations, as the Vietnamese survey data indicate [4], and it provides the theoretical basis for treating work–life balance as an attribute of an occupation rather than as an externality.

The limitations of self-report instruments follow from the same body of theory. Beyond the contested stability of type classifications noted in Section 1.1 [6], self-report is subject to social desirability effects, and congruence measures derived from interest typologies correlate only modestly with subsequent satisfaction. These are not implementation defects but properties of the method: asking what a person believes they would enjoy produces evidence of a different kind from observing what they do.

Frameworks of career decision difficulty. The taxonomy of Gati, Krausz and Osipow [1], on which Section 1.1 relies, is one of several frameworks describing why career decisions stall, and it is among the oldest still in use, so its choice requires justification. Table 2.2 compares it with five others.

Table 2.2 compares the frameworks and is given in Appendix 3.

The comparison shows a division of labour rather than a succession. The later frameworks do not replace the taxonomy; they describe other sources of difficulty — emotional and personality-related dispositions [106][107][109], or confidence in carrying out decision tasks [108] — and the first of them was developed with the taxonomy's own author to complement it [106]. Only the taxonomy isolates missing information about occupations as a separately measured category, distinct from readiness and from inconsistent information. That category is the difficulty a system supplying occupational information can address directly, whereas dispositions are unlikely to be changed by information alone. The taxonomy's age is offset by recent structural evidence: its structure was re-examined across thirteen countries in 2023 [2], a study that re-validates the taxonomy rather than proposing an alternative to it.

Applicability to Vietnam. The cross-national evidence concerns the taxonomy's structure. Levin et al. [2] compared factor models on thirty-nine samples (N = 19,562) in nine language versions, which the authors describe as covering thirteen countries, and found the original structure to fit best, including in the South Korean and Malaysian samples, the only Asian ones. Measurement invariance could be tested only within the English and the French versions; it held at the scalar level for the French version but not at the metric level for the English one, so scores are not established as comparable across countries. The lack-of-information cluster was the most reliable of the three and the lack-of-readiness cluster the weakest, which is also where earlier Taiwanese, Chinese, and Korean studies reported departures from the original structure [111][112][113], one of them placing external conflicts, which include the expectations of family, with readiness [111]. No validated Vietnamese version of the questionnaire was identified. The project therefore relies on the taxonomy only for the category that replicates most consistently, missing information, and does not use the questionnaire's scores; using it as an outcome measure with Vietnamese users would first require local validation, with particular attention to readiness and to family-related external conflicts.

## 2.5 Generative and assessment technologies

Content generation. Automatic generation of educational content predates large language models but was long confined to shallow factual items [48]. Language models extended this substantially: Sarsa et al. [49] generated programming exercises with solutions, tests and explanations, a domain directly relevant to information technology scenarios, while noting that quality oversight remained necessary; Doughty et al. [50] generated items calibrated to specified cognitive levels. Controlled comparison indicates the outputs can be psychometrically adequate — one study found model-authored assessment items statistically indistinguishable from human-authored items on difficulty, discrimination and reliability, with the effect most pronounced in computer science [51]. The consistent qualification across this literature concerns grounding: fluent generation is readily obtained, while factual fidelity to a specified domain requires explicit constraint, typically through retrieval or authored scaffolding [52].

Interactive narrative and its control. Systems in which a language model conducts an interactive scenario draw on work demonstrating that such models can maintain memory, synthesise reflections and plan behaviour over extended interaction [53], and can track game state while a human retains narrative authority [54][55]. The same literature documents the principal failure mode, namely degradation of consistency over long horizons, and the mitigations that address it. Plan-driven generation frameworks report improved continuity and reduced spatiotemporal inconsistency relative to unconstrained prompting [56], indicating that authored structure rather than model scale is the operative variable.

Automated assessment of open responses. The use of language models as evaluators has developed through three identifiable stages, each imposing a different requirement on systems that adopt it. Zheng et al. [57] established feasibility, reporting agreement with human preferences above eighty per cent — comparable to inter-human agreement — while documenting position, verbosity and self-preference biases in the same work. Liu et al. [58] addressed method, showing that structured chain-of-thought prompting against an explicit rubric improves alignment, while noting a residual preference for model-generated text. The third stage concerns validation and is the most consequential. A systematic evaluation of twenty-one evaluators across approximately 541,000 judgments [59] found that raw agreement systematically overstates chance-corrected performance, reporting an approximately forty-one point discrepancy between exact-match agreement and Cohen's kappa on one benchmark, and that high test–retest consistency can coexist with severe position bias. Dedicated benchmarks quantify the ceiling: on deliberately difficult response pairs with objective correctness labels, the strongest general-purpose evaluator without extended reasoning reached approximately sixty-four per cent accuracy, and models with extended reasoning seventy-five to eighty-one per cent [60].

Reliability of rubric scoring by language models. Whether such evaluators are themselves reliable for rubric-based scoring of learners' constructed responses has been studied directly, and the evidence supports a conditional answer. A synthesis of sixty-five studies of essay scoring found agreement between language models and human raters to be highly context-dependent, with reported quadratic weighted kappa spanning nearly the whole range and many values below the 0.70 conventionally required [101]. Agreement approaches that between human raters under identifiable conditions: a strong model, an explicit rubric, and calibration examples. With few-shot prompting, GPT-4 marked short answers in school subjects at a Cohen's kappa of 0.70, against 0.75 between human markers [102], and with calibration examples its ratings of short second-language essays approached those of dedicated scoring systems [103]. Without such support agreement is moderate: a small open model reached a mean quadratic weighted kappa of about 0.5 zero-shot on a standard essay corpus, against 0.79 for a fine-tuned scorer [104]. Consistency across repeated runs can be high, with intraclass correlations of 0.94 to 0.99 reported for GPT-4 [105], but consistency is not validity. Two implications follow. Judging models should be strong, anchored to an explicit rubric, and supplied with scored examples; and reliability cannot be inferred from the literature for a new task and domain, none of these studies concerning occupational tasks, but must be established against experts in each case.

Four requirements follow for any system adopting this technique. Agreement must be reported with chance correction rather than as exact match. The evaluator should be drawn from a different model family than the generator, since self-preference otherwise contaminates the loop. Option ordering and response length must be controlled, since both bias scores independently of quality. And because accuracy degrades unevenly with item difficulty, aggregate figures conceal failure on precisely the reasoning-intensive items such systems most need to assess, which requires stratified reporting.

Expert involvement in authoring. Maintaining accuracy in generated instructional content is a multi-party problem. Recent work converges on a layered pipeline: a curated source of truth, retrieval-grounded generation, expert review prior to publication, and a feedback loop from use. Evaluation of such pipelines indicates that automated checks reliably enforce verifiable properties while domain experts remain necessary for pedagogical adequacy and for the distinctions that make an item discriminating [61]. The division of labour this implies — automated first-pass generation under expert validation — is the current best-supported arrangement for content that must remain factually accurate about a real domain.

## 2.6 Data resources and benchmarks

Systems making claims about occupations and about assessment accuracy can be grounded in, and evaluated against, established resources rather than bespoke data collection.

Occupational and skills taxonomies. The O\*NET database maintained by the United States Department of Labor describes approximately nine hundred occupations linked to more than nineteen thousand task statements across some two thousand detailed work activities [62]. The European ESCO classification describes 3,039 occupations and 13,939 skills across twenty-eight languages, with an official correspondence to O\*NET [63]. Both express occupations as compositions of skills and activities, which supplies an external basis for claims about occupational adjacency and a source for authoring occupationally representative tasks.

Evaluation benchmarks. For automated assessment, MT-Bench and the associated arena methodology [57], JudgeBench [60] and RewardBench [64] provide difficulty-calibrated reference sets and, more importantly, an established reporting methodology. For generated instructional content, EQGBench [65] and EduBench [66] provide protocols for evaluating generation quality. Text-based interactive environments including TextWorld [67] and Jericho [68] serve as established settings for evaluating agents in branching narrative.

Measurement practice. Two constructs require separate instruments and should not be reported as a single accuracy figure. Generation quality concerns whether produced content preserves required domain facts and elicits the intended constructs. Expert review of such content has an established quantitative form in content validation: experts rate each item's relevance on a four-point scale, and the item-level content validity index (I-CVI) is the proportion of experts rating it relevant. Three experts is the accepted minimum for a content-validation effort [69][70], and an I-CVI of .78 or higher with three or more experts, together with a scale-level average (S-CVI/Ave) of at least .90, indicates good content validity [70]. Assessment accuracy concerns agreement between automated and expert judgment of the same response. Chance-corrected agreement is required because raw agreement overstates performance, and because rubric scores are ordinal, quadratic weighted kappa is the appropriate statistic, penalising large disagreements more heavily than small ones. For automated scoring, Williamson, Xi and Breyer [71] set acceptance at a quadratic weighted kappa of at least 0.70 between automated and human scores, a standardised mean score difference of at most 0.15, and a degradation of no more than 0.10 from human–human to automated–human agreement. Agreement among the human raters themselves is assessed with Krippendorff's alpha, for which .800 indicates reliable ratings and .667 is the lower bound for tentative conclusions [72]. Agreement is reported stratified by item difficulty and alongside test–retest consistency. Two further techniques allow evaluation before human responses are available. Perturbation checklists alter a response along a single targeted criterion while holding the others constant, which supplies ground truth by construction and exposes whether an evaluator is sensitive to that criterion [73]; and a panel of judging models drawn from different model families has been found to outperform a single large judge, with less intra-model bias and at lower cost [74], a result obtained for binary and pairwise judgments whose extension to ordinal rubric scoring remains to be tested. The distinction matters because the three failure modes — biased judgment, unstable judgment, and judgment that fails selectively on difficult items — are separately diagnosable only when reported separately. As to expected magnitude, the closest methodological precedent, a multi-agent architecture performing unobtrusive assessment in a serious game, reports correlations between behavioural estimates and external outcomes in the range of 0.28 to 0.33, with near-zero correlation against prior attainment [75]. The latter figure is as informative as the former, since it evidences discriminant validity. Moderate correlations are the realistic expectation for open-ended behavioural assessment.

## 2.7 Responsibility considerations

Three considerations arise from the intended user population and the nature of the data involved, each corresponding to a requirement of the project's specification.

Data protection. A system of this kind processes behavioural and performance data about its users, engaging Vietnam's Law on Personal Data Protection [99] and its implementing decree [100], both in force from 1 January 2026, and comparable frameworks for users elsewhere. Under that law, processing data collected in Vietnam on a platform located abroad is a cross-border transfer of personal data, which bears on any system that sends users' responses to a model provider outside the country. Aggregated statistics derived from individual performance carry a residual privacy surface, since aggregate presentations can under some conditions permit inference about individuals.

Fairness in automated assessment. An automated judgment of a user's demonstrated competence may influence that user's estimation of their own capability. The evaluator biases documented in Section 2.5 are therefore not solely accuracy concerns but fairness concerns, and the corresponding controls — chance-corrected validation, cross-family evaluation, rubric anchoring — function as fairness safeguards. Presenting assessment formatively, and not as a determination affecting access to opportunity, keeps the consequences proportionate to the reliability the method can currently support.

Accuracy of occupational representation. The realistic job preview evidence carries an ethical as well as a pedagogical implication: a system's value depends on representing occupations candidly, including their disadvantages, and is undermined if representation is shaped by commercial interest. Expert validation of authored material, discussed in Section 2.5, is the principal safeguard against a system conveying an inaccurate picture of a real profession with apparent authority.

## 2.8 Summary

The background supports a coherent position. Performed, honest representation of occupational work conveys information that description does not, and this effect generalises across domains (2.1). Competence can be inferred from behaviour provided the assessment is constructed so that target constructs are necessary to task completion, and such competence is meaningfully transferable across related occupations (2.2). Game-based delivery sustains engagement, but its contribution to competence is marginal, so skill development must rest on task authenticity rather than reward structures, and randomisation must serve variety rather than reward scheduling (2.3). Career theory supports treating occupational fit as changing and as situated within a whole life, while explaining why self-report alone is a weak basis for guidance (2.4). Generative and assessment technologies make scenario production and open-response evaluation feasible, subject to explicit grounding, validated judgment, and expert oversight (2.5), and established taxonomies and benchmarks permit both grounding and evaluation without bespoke data collection (2.6). The user population imposes data protection, fairness and accuracy obligations that are design constraints rather than subsequent considerations (2.7).

Two qualifications in this evidence bear directly on what any such system may claim. The first is the marginal effect of gamification on competence [33]; the appropriate response is to locate skill development in authentic task performance and validated assessment rather than in reward mechanisms. The second is Sitzmann's finding that simulation exceeds comparison instruction only as a supplement, and underperforms as a sole method [36]; a system of this kind is therefore properly positioned as informing occupational choice and building initial self-efficacy, not as a substitute for employment or formal instruction. Both qualifications are treated in what follows as constraints on claims rather than as objections to be set aside.

---

# Chapter 3 — Related Work

Chapter 2 established what the evidence indicates should be effective. This chapter examines what has been built. Section 3.1 reviews research prototypes; Section 3.2 reviews deployed systems, internationally and in Vietnam; Section 3.3 derives comparison criteria from the attributes the background identifies as consequential for learning systems, applies them, and states the resulting gap. Throughout, attention is given both to the limitations of existing work and to the design solutions worth adopting from it.

## 3.1 Related work from research literature

A growing body of research applies games and generative models to career development. It establishes the direction as active and credible, and three limitations recur across it.

Reflection as the terminal outcome. The most developed prototypes assist users in thinking about a career rather than performing one. CareerSim [76] is a language-model-driven career development game combining generated content with alumni data and career construction theory, advancing an avatar through life stages to produce a personalised report; a preliminary study with twelve participants reported improved understanding and reflection. Its interaction concerns a career trajectory rather than the tasks constituting an occupation, and the authors note limited contextual depth and difficulty with distant scenarios. Future You [77], in which participants conversed with a model-generated future self, reduced anxiety and increased future self-continuity across 344 participants, and Letters from Future Self [78] found comparable benefits for career exploration and resilience with thirty-six participants. Both demonstrate measurable psychological benefit from structured imagination of a future self. Neither provides the basis on which a user might discover, through performance, that the imagined self would find the work unsuitable — the informational deficit identified in Section 2.1. The design element worth adopting is the prospective framing itself, which these studies show is motivationally effective and which can be applied at the entry point of an experiential system rather than as its substance.

Trajectory abstraction without task fidelity. A second group models career development under uncertainty while abstracting from the work. CareerPooler [79] represents career development through a physical metaphor in which generated events perturb a trajectory, and reports significant gains in engagement, information gain, satisfaction and career clarity relative to a conversational baseline across twenty-four participants. It constitutes the strongest available evidence that generated, interactive career exploration outperforms conversational advice, and its treatment of unplanned events accords with the theoretical position in Section 2.4. Because the representation is metaphorical, however, the user does not perform occupational tasks, and outcomes are consequently reported in terms of clarity rather than demonstrated capability. Its event-generation pipeline, which balances favourable and unfavourable outcomes to avoid a uniformly positive trajectory, is directly adaptable to any system incorporating stochastic career events. Comparable abstraction characterises generative career imagination for children [80] and career simulation for self-regulation in secondary students [81].

Guidance without measurement. A third group improves the guidance interaction while leaving assessment unaddressed. A career counselling agent grounded in self-determination theory [82] reduced decision-making difficulty and improved engagement, confirming the applicability of the motivational framework in Section 2.3; its outcomes are measured through self-report instruments rather than through anything the user demonstrably did. Among the systems reviewed here, none infers competence from behaviour within a task, and none validates automated judgment against an expert-constructed standard. The techniques required are established outside the career domain — memory-consistent interactive narrative [53][56], rubric-based automated evaluation with its attendant validation requirements [57][59][60], and unobtrusive behavioural assessment [75] — but have not been combined within it.

Evaluation practice in this literature is a further limitation. Sample sizes range from twelve to thirty-six, with one exception at 344, and designs are predominantly qualitative or within-subject. Such designs are appropriate for establishing feasibility and eliciting user response, but they do not support claims about assessment accuracy, which requires comparison against an external standard.

## 3.2 Related work from deployed systems

### 3.2.1 International systems

Authored task simulation. Forage [83] is the established platform in experiential career exposure: employer-authored simulations in which users attempt representative tasks and compare their work against a model answer, distributed without charge and funded through employer talent acquisition. It substantiates the underlying premise that users will voluntarily attempt occupational tasks, and its task decomposition — discrete, self-contained work products with supporting context — is a directly adaptable model for scenario structure. Its constraints follow from its authoring model. Content expands only as employers commission it; repetition yields identical material, limiting exploration to a single pass; and assessment terminates in a fixed model answer, which demonstrates what a competent response looks like without evaluating the response the user produced. The catalogue also reflects its funding, concentrating in fields that sponsor recruitment. Human-mediated alternatives such as Virtual Internships and Extern provide genuine workplace exposure at correspondingly limited scale, while career video and mentoring platforms provide exposure without performance.

Generated task simulation and workplace assessment. A more recent group generates content rather than commissioning it. EntryLevel [84] produces AI-generated job simulations parameterised by field, skill and difficulty with an accompanying automated tutor, establishing commercially that occupational task content can be generated; it delivers these as discrete projects without progression or a connecting structure between occupations. Anthropos [85] conducts extended workplace scenarios in which a user interacts with several model-driven colleagues and produces work artefacts, explicitly generating behavioural evidence rather than self-report ratings. It is the closest deployed analogue to behavioural assessment as described in Section 2.2, and its multi-role scenario construction is adaptable. Its orientation is nonetheless towards personnel selection: the evidence generated serves an employer's hiring decision rather than a user's exploration, which determines both what is measured and who receives it. A third group — including conversation and interview practice systems with adaptive personas and scored feedback [86] — rehearses the selection process rather than the work, and its scoring dimensions, being conversational, do not generalise to occupational task performance.

Generative narrative systems. The systems that have most successfully solved the generation problems described in Section 2.5 are not career systems. AI Dungeon [87] and character.ai [88] established substantial demand for model-driven interactive narrative, particularly among the demographic most relevant to career exploration, and equally demonstrate the consistency degradation that unconstrained generation produces at scale. Hidden Door [89] is the more instructive case: it generates narrative within bounded authored components rather than through open generation, with the reported consequence that its narratives remain coherent across sessions. This is independent commercial corroboration of the finding in Section 2.5 that authored structure, not model capability, governs consistency, and its architecture is the most directly adaptable element identified in this review. What these systems lack is any representational commitment to a real domain, any model of competence, and any assessment.

Assessment and orientation instruments. O\*NET and its associated public interfaces, together with commercial and institutional counterparts, constitute the most widely used category. They administer an inventory, return ranked occupational suggestions, and terminate. Their occupational databases are a genuine asset — and, as noted in Section 2.6, a usable one — but the guidance model rests on the self-report foundation whose limitations Section 2.4 describes.

### 3.2.2 Vietnamese systems

The domestic market is materially homogeneous, which is itself the relevant finding.

Assessment-based provision. JobWay [90], reported in Vietnamese government press as the first digitised career orientation application in the country, comprises interest and personality assessment, descriptions of approximately three hundred occupations drawn from international sources, and linked institutional information. Notably, its occupational descriptions include the common difficulties of each occupation — an implicit application of the realistic job preview principle, delivered as text. JobTest.vn [91] is the most instrumentally developed, offering multiple validated inventories alongside an aptitude instrument adapted and standardised for Vietnamese use and an occupational database of substantial scale; its sophistication is concentrated in the measurement of self-report. Hướng nghiệp Sông An [92] combines counsellor training with a library of licensed instruments, representing the most methodologically careful domestic provision and remaining entirely assessment- and counsellor-based. Hướng Nghiệp LwL [93] advertises experiential activity alongside assessment and occupational information for a younger audience, though its substance remains assessment, content and mentoring.

Generative systems in the domestic market. Recent entrants apply generative models to career guidance, uniformly in conversational form. AI Hay [94] provides a model-driven agent predicting admission likelihood and recommending institutions and fields, together with an automated career-personality instrument; a parallel development across Vietnamese universities has produced admissions advisory agents at institutional scale. These establish market acceptance of AI-assisted career guidance domestically. None provides performed experience of occupational work, and none assesses demonstrated capability. Among the systems surveyed, no Vietnamese system offers generated, performed occupational simulation — a claim that should be re-verified close to submission, given the rate of change in this market.

## 3.3 Comparison, gap analysis, and positioning

### 3.3.1 Derivation of comparison criteria

Comparing systems against the features of a proposed system produces a circular result. The criteria below are instead derived from attributes that Chapter 2 identifies as determining whether a system of this general class — one intended to help a person learn about and choose an occupation — achieves its purpose. Each is stated as a general property, applicable to any system in the category, and each traces to an evidential basis rather than to a design preference.

The first concerns the nature of what the user does. Experiential learning and simulation transfer research (2.1) indicate that engagement with representative tasks of actual practice conveys understanding that description does not; task authenticity is therefore a primary attribute. The second concerns what is conveyed. The realistic job preview literature (2.1) and the decision-difficulty taxonomy (1.1) establish that balanced information, including unattractive aspects, is what improves fit — hence completeness and candour of occupational representation. The third concerns responsiveness: adaptive instruction and the generative literature (2.5) indicate that content which responds to the individual outperforms fixed content, giving adaptivity to the learner. The fourth concerns whether the system knows what the user can do: evidence-centered design (2.2) establishes both the possibility of inferring competence from behaviour and the conditions under which such inference is valid, giving validity of competence measurement. The fifth follows from it — assessment is educationally inert without actionable response, giving quality of feedback and guidance. The sixth derives from the gamification and self-determination literatures (2.3): sustained engagement determines whether any learning occurs at all. The seventh concerns navigation: career theory and competency-based progression (2.2, 2.4) indicate that occupational choice involves comparing and moving among related options, giving support for pathway navigation. The eighth concerns durability: the authoring literature (2.5) shows that content about real occupations degrades unless it can be extended and maintained, giving scalability and currency of content. A ninth attribute, the existence of empirical validation, is treated in the discussion rather than tabulated, since it concerns the evidence for a system rather than a property of it.

### 3.3.2 Comparative assessment

Ratings use three levels, defined as follows. Full (●) indicates the attribute is a core designed property of the system. Partial (◐) indicates it is present but limited in scope, incidental, or a by-product of another objective. Absent (○) indicates it is not provided. Ratings reflect the systems as surveyed and would require revision as products change.

\begin{landscape}
\begin{scriptsize}
\setlength{\tabcolsep}{3pt}
\renewcommand{\arraystretch}{1.3}
\begin{longtable}{@{}p{3.1cm} *{7}{p{2.55cm}}@{}}
\caption{Comparison of system classes against the derived criteria.}\\
\toprule
\textbf{Attribute} & \textbf{Authored simulation (Forage)} & \textbf{Generated simulation (EntryLevel, Anthropos)} & \textbf{Interview practice (careersim.ai etc.)} & \textbf{Generative narrative games (Hidden Door etc.)} & \textbf{Assessment \& orientation (O\textasteriskcentered NET, VN market)} & \textbf{Research prototypes (CareerSim, CareerPooler)} & \textbf{Proposed system} \\
\midrule
\endhead
C1 \newline Task authenticity & {\small$\bullet$}\  employer-authored real work products & {\small$\bullet$}\  generated role tasks & {\small$\ominus$}\  interview talk, not work & {\small$\circ$}\  fictional worlds & {\small$\circ$}\  inventory only & {\small$\ominus$}\  trajectory, not tasks & {\small$\bullet$}\  tasks drawn from occupational taxonomies \\
C2 \newline Candour of occupational representation & {\small$\bullet$}\  includes unglamorous tasks & {\small$\ominus$}\  varies by generation & {\small$\circ$}\  not its purpose & {\small$\circ$}\  no real occupations & {\small$\ominus$}\  text lists difficulties & {\small$\ominus$}\  events skew narrative & {\small$\bullet$}\  candour is a design requirement \\
C3 \newline Adaptivity to the learner & {\small$\circ$}\  fixed content, identical on repeat & {\small$\bullet$}\  parameterised generation & {\small$\bullet$}\  adaptive personas & {\small$\bullet$}\  fully generative & {\small$\ominus$}\  branching by score & {\small$\bullet$}\  generated per user & {\small$\bullet$}\  seeded generation per user \\
C4 \newline Validity of competence measurement & {\small$\circ$}\  model answer, no judgment & {\small$\ominus$}\  behavioural evidence, unvalidated & {\small$\ominus$}\  scored, conversational only & {\small$\circ$}\  none & {\small$\circ$}\  self-report only & {\small$\circ$}\  self-report outcomes & {\small$\ominus$}\  designed; validity to be established \\
C5 \newline Quality of feedback and guidance & {\small$\ominus$}\  exemplar, not response-specific & {\small$\ominus$}\  automated tutor & {\small$\bullet$}\  per-dimension coaching & {\small$\circ$}\  none & {\small$\ominus$}\  generic occupation reports & {\small$\ominus$}\  reflective prompts & {\small$\bullet$}\  result, feedback and guidance separated \\
C6 \newline Sustained engagement & {\small$\circ$}\  one-pass certificate & {\small$\circ$}\  discrete projects & {\small$\circ$}\  practice utility & {\small$\bullet$}\  high replayability & {\small$\circ$}\  single sitting & {\small$\ominus$}\  short study exposure & {\small$\ominus$}\  designed; retention untested \\
C7 \newline Support for pathway navigation & {\small$\circ$}\  isolated simulations & {\small$\circ$}\  unconnected projects & {\small$\circ$}\  single-role focus & {\small$\ominus$}\  world, not career, traversal & {\small$\bullet$}\  ranked occupational lists & {\small$\ominus$}\  linear life stages & {\small$\bullet$}\  competence-linked adjacency \\
C8 \newline Scalability and currency of content & {\small$\circ$}\  commissioned per employer & {\small$\bullet$}\  generated on demand & {\small$\bullet$}\  generated on demand & {\small$\bullet$}\  generated on demand & {\small$\ominus$}\  periodic database updates & {\small$\ominus$}\  prototype scale & {\small$\bullet$}\  generation with expert validation \\
\bottomrule
\end{longtable}
\end{scriptsize}

\noindent\scriptsize{$\bullet$~Full — a core designed property \quad $\ominus$~Partial — limited, incidental, or a by-product \quad $\circ$~Absent. Annotations state the basis for each rating. Ratings for the proposed system denote design intent; those marked $\ominus$ are targeted but not yet empirically established.}
\end{landscape}

### 3.3.3 Gap and positioning

The assessment indicates no systematic deficiency in any single system so much as a consistent failure to combine attributes that have been demonstrated separately. Authored simulation platforms achieve task authenticity and candour but cannot adapt or scale, and do not assess. Generated simulation systems achieve authenticity, adaptivity and scale, and where they assess behaviour they do so for selection rather than exploration, without pathway structure. Generative narrative systems achieve adaptivity and sustained engagement at high quality while making no representational commitment to real occupations. Assessment and orientation instruments — including the entire Vietnamese market surveyed — achieve pathway navigation and scale while omitting performance altogether. Research prototypes achieve adaptivity and engagement but stop short of task performance and competence measurement, and their evaluations do not support accuracy claims.

The consequent gap is not a missing feature but an unrealised combination: performed, candid occupational tasks that adapt to the individual, from which competence is measured with validated automated judgment, connected by a structure that relates occupations through the competencies they share, and maintained through expert authoring. Each constituent has been demonstrated — task authenticity by Forage, generation and behavioural evidence by EntryLevel and Anthropos, coherent generative narrative by Hidden Door, pathway structure by occupational taxonomies, engagement by the research prototypes — and their integration has not.

The present project addresses this combination. Its design adopts specific solutions identified above: bounded authored components as the means of maintaining generative consistency, discrete self-contained task structure for scenario construction, multi-role scenario composition for eliciting interpersonal competencies, balanced event generation for representing career uncertainty, and prospective framing at the entry point. Its contribution beyond assembly lies in the assessment and evaluation layer, where the requirements established in Section 2.5 — chance-corrected agreement, cross-family evaluation, difficulty stratification — are the requirements that the design takes on for a class of system in which such validation has not previously been reported; the pilots of Section 7.3 apply only chance-corrected agreement and consistency across runs, without independent labels. The claims the project may make are correspondingly bounded by Section 2.8: engagement and clarity effects are supported by existing evidence, whereas competence gain is a hypothesis not yet tested rather than a property the design confers.

---

---

# Chapter 4 — The Proposed System

## 4.1 Business Context

### 4.1.1 Application domain

The application domain is career guidance and exploration, situated at the intersection of educational technology and occupational information provision. Participants in this domain are individuals facing an occupational decision, institutions supporting them, and the bodies that publish occupational information. The domain's characteristic activity is the transfer of occupational information to a person who must act on it, and Chapter 1 established that this transfer is currently incomplete: guidance provision is dominated by instruments that elicit self-description rather than convey what work involves.

The proposed system, JobQuest, addresses this by allowing a user to perform representative tasks of an occupation, receive an assessment of the competencies those tasks elicited, and use that assessment to determine which further occupations to explore. It is a platform for informed exploration rather than a placement, recruitment, or credentialing service, and this boundary determines several of the business rules below.

### 4.1.2 Business processes

Three business processes involve the system: exploration, the content lifecycle, and evaluation. They are described as the system supports them, each by its purpose, its participants, and its steps; the description does not compare them with how guidance or content work is done without the system, since the project develops a system rather than reorganising an existing practice. Section 5.1.1 models them as activity diagrams.

Exploration process. Its purpose is to let a person try the work of an occupation and decide what to explore next. The explorer is the participant; the system, and the language models it calls, act within the steps.

1. Orientation, optional. A registered user who does not know where to begin may complete Get to know me, a three-minute orientation of tapped cards that shows the user's six interest scores and two or three occupation regions to try first; it calls no model and is not a prerequisite (D-125).
2. Choosing an occupation. The user browses occupations on the Galaxy Map, reads an occupation's profile, including the unfavourable aspects of the work (BR-07), and enters a level for which they are eligible (BR-01, BR-02). A level is one calendar week of play whose main scenes are working shifts placed on the working days (D-137).
3. Playing a shift. A shift is a stretch of one working day in a simulated company; in the sample seed it is a morning of incident duty for a back-end engineer. A short introduction presents the company, the role, the colleagues, and the team's rules. The shift then runs against a clock on which actions cost time according to their kind, one time point standing for a fixed number of minutes set by the pace of the occupation, five in an IT office (D-127). Within that budget the user works as a practitioner would: opening simulated tools such as an IDE, a wiki, logs, a terminal, and mail; talking with non-player characters; and producing work artefacts such as a patch or an e-mail.
4. Meeting the nodes. The shift is structured by nodes, the expert-authored canon events of the seed, which arrive at set times or when the user's actions trigger them; between nodes the user decides what to do and in what order. Some nodes offer keyed options and others ask the user to write; questions ask what the user does in the situation, a behavioural-tendency instruction [28], because how a user tends to act is itself information about fit. A node adapts its lead-in to what the user has already done, but its core and the wording and keys of its options do not change (D-128).
5. Receiving the result. After the closing node, a short review, "Looking back on the shift", asks the questions that no character could raise naturally during the shift, if any remain (D-128, D-144). The user then receives, for each competency observed, a result, the evidence quoted from what they wrote and did, and guidance for improvement.
6. Progressing. Results accumulate into competence credit, which opens the next level, and the user chooses what to explore next; on completing an occupation, the user may rate it on five attributes, which contribute to that occupation's aggregate profile.

The assessment applied in steps 5 and 6 is formative and rests on evidence. Each closed segment of a shift (a node, the open work between nodes, or the closing review) is judged against a checklist of observable behaviours drawn from a library of 43 soft-skill sub-items in seven groups (D-116, D-143, D-144). Each sub-item that the segment observes receives a level of 0, 1, or 2. Counterproductive behaviour is recorded as a separate flag rather than as a negative level, and a sub-item the segment gave no occasion to show is marked not assessed and left out rather than scored zero. Using a hint is recorded and lowers the weight of the response as evidence of independent competence without blocking progress; an action left undone when time runs out is recorded as unanswered and carries no separate penalty (D-86). Levels accumulate into competence credit in each soft-skill group. The next level of an occupation opens when the user has completed the current one, whose outcome keywords the next level requires, and holds in every group the tier that 60% of the points available so far would reach (BR-02, D-114). When the week ends without the credit to advance, the user replays the scenarios of the level with the calendar stopped and the original date, situation, and health restored, at no cost in coins or health; for each scenario the attempt with the highest total counts as a whole, and replay cannot raise credit beyond what the scenario awards (BR-11, D-139). Competence that overlaps an adjacent occupation's requirements may let the user enter it above its entry level (BR-03); this function is designed but its implementation is deferred (FR-07). The prototype that preceded this design represented a scenario as a fixed sequence of activities answered in nine formats; that activity model is kept only as prototype history (Appendix 2).

Around the shifts, a layer of working life gives the week its texture; it is designed and not yet built. One calendar runs across occupations and shows only the day and month (D-137). Each main shift earns coins at a rate derived from the verified salary of the level and paid on a weekly payslip; the coin ledger only appends, coins cannot pass between users, and none are taken as a penalty (D-133, D-147). Coins buy items from one price table for every occupation, including buffs chosen before a shift, which multiply the graded points of a soft-skill group without exceeding the shift's cap (D-138, D-152). Health has four levels, shown in words rather than numbers, which lengthen or shorten a shift's time budget but never end the game or block a level (D-146). Side quests take an evening or a day off, cost health, and give fixed soft-skill points and closeness with a character, without AI grading (D-135); closeness rises through four levels and never falls (D-142). Achievements are badges that record what the user has done (D-136), and the user's sun sign adds 12% to the positive points of two soft-skill groups; the sign itself is not an input to any model call or occupation suggestion (D-113). Buffed and raw points are kept in two ledgers: the buffed ledger opens levels, and the raw ledger drives the feedback, so that the feedback stays truthful (D-141). Prices, recovery amounts, and the list of badges are still being balanced.

Content lifecycle process. Its purpose is to bring accurate occupational content to explorers. The participants are the content administrator, who manages the occupation and its presentation, and the domain experts, who own the occupational content; the system and its language models assist.

1. Opening. The content administrator opens a scenario for an occupation and assigns its authoring expert and an independent reviewing expert.
2. Authoring. The authoring expert supplies the occupational knowledge, through a structured interview with an AI assistant or by editing the draft directly, and the system drafts the scenario's seed from it; the expert completes the seed and sets every effectiveness key and rubric anchor, which no model sets (D-99). A seed is a template rather than a script: it fixes the canon events, the nodes with their keyed options and the behaviours to be observed, and leaves the narration between them to a model, within rules the system checks (D-67, D-89).
3. Review. An expert other than the author reviews the seed in the system and approves it, rejects it, or returns it with corrections, each decision recorded with the reviewer's identity.
4. Presentation and play-test. The content administrator arranges how the approved content is laid out and presented in gameplay, without changing it, and the author play-tests the assembled scenario, assisted by an AI player that plays it through and selects runs to inspect; these runs form the generated sample that BR-05 requires.
5. Publication. Only then does the content administrator publish the scenario (BR-13).
6. Checking at run time. Every piece of narration generated while an explorer plays is checked against the seed by deterministic rules before it is shown (NFR-15). Output that fails is regenerated up to twice, then passed to another model of the same role, and if none succeeds the session pauses with the user's progress kept (D-92, D-108); no pre-written text stands in for the model.
7. Maintenance. Experts revalidate published content annually, since occupational practice changes (BR-15), and the content administrator retires a scenario that is replaced (BR-16).

In the present phase, in which no industry experts are yet engaged, the project team performs the expert role on provisional seeds, which are not presented as expert-validated (Section 4.2.1).

Evaluation process. Its purpose is to establish whether generation and assessment can be trusted (RP-1, RP-2). It is internal to the project: experts rate scenarios and responses, and the team computes agreement. What has been measured in the present phase is reported in Section 7.3.

### 4.1.3 Business rules

Business rules are stated here as policies and constraints of the domain that hold independently of any particular implementation. Constraints arising from implementation choices — which models are used, how cost is bounded, where data is processed — are recorded separately as design constraints in Section 4.4.2.

| ID | Rule | Origin |
|---|---|---|
| BR-01 | The entry level of every occupation is accessible without prerequisite. The exception is the twelve occupations whose entry level itself demands experience in another occupation, such as senior or lateral-entry roles; each opens once the user has completed a sufficiently senior level of a preceding occupation and holds the soft-skill tiers that level implies. | Exploration is the purpose; gating discovery defeats it. Exception: D-121 |
| BR-02 | Access to the next level of an occupation requires completing the level below it, whose outcome keywords are the entry keywords of the next, and holding in every soft-skill group the tier that a user who earned 60% of the points available in the preceding levels would reach. Credit is earned only by playing; it cannot be declared or bought. | Competency-based progression (Section 2.2); D-114, D-141 |
| BR-03 | Demonstrated competencies that overlap an adjacent occupation's requirements, as determined from the occupational taxonomy, count towards that occupation's levels, so that a user may enter it above its entry level. Overlap is computed for each user from the keywords they have reached, not from a fixed table. | Sections 2.2, 2.6; D-122, D-124. Implementation deferred (FR-07) |
| BR-04 | An occupation may be rated only by a user who has completed it. | Rating validity depends on exposure |
| BR-05 | No scenario seed or rubric is published without domain-expert validation of the seed and of a sample of the scenarios generated from it. | Section 2.5; accuracy of occupational representation |
| BR-06 | Assessment results are formative. They are not transmitted to employers and do not determine access to any external opportunity. | Section 2.7; proportionality to assessment reliability |
| BR-07 | Occupational representation must include the unfavourable aspects of the work. | Realistic job preview evidence (Section 2.1) |
| BR-11 | Replaying a scenario cannot raise a competency beyond the credit that scenario can award. The attempt with the highest total counts as a whole; results of different attempts are not combined. | Keeps unlocks tied to demonstrated competence (BR-02); D-139 |
| BR-13 | A scenario becomes available to explorers only when the content administrator publishes it, which requires an approved seed (BR-05) and a completed play-test. | Scenario lifecycle (Section 5.1.3) |
| BR-14 | Revising a seed withdraws the scenarios built from it until the revised seed is approved. | Scenario lifecycle; accuracy of occupational representation |
| BR-15 | Every published scenario is revalidated by domain experts every year. | Occupational practice changes |
| BR-16 | A retired scenario remains in the records of users who played it but can no longer be started. | Scenario lifecycle; continuity of users' records |

: Business rules governing the proposed system.

BR-01 and BR-03 are complementary. BR-01 keeps discovery free: the entry level of almost any occupation can be tried without prerequisite, and the twelve exceptions are occupations whose real entry point is itself a later career step. BR-03 concerns what earlier work is worth: competence already demonstrated in one occupation is credited towards an adjacent one, so that the user does not begin it again from the entry level. BR-13 to BR-16 apply to scenarios, the unit that is authored, reviewed, and published (SM-01); an occupation is visible to explorers through its published scenarios.

### 4.1.4 Organisational policies and legal-ethical considerations

The policies below belong to the organisation that operates JobQuest: they state how it deals with users, experts, and partners, independently of how the system is built. Section 5.3.10 turns each of them into processing policies, the rules by which the system handles personal data and connects to third parties, and gives the correspondence between the two. The platform processes personal data, including performance data, and is therefore subject to Vietnam's Law on Personal Data Protection and its implementing decree [99;100], and to comparable frameworks for users in other jurisdictions.

| ID | Organisational policy | Reason |
|---|---|---|
| OP-1 | Data minimisation: users are asked only for the data that exploration and assessment require, and that data is used only for those purposes. | Law on Personal Data Protection [99] |
| OP-2 | Aggregate-only publication: a statistic derived from user performance is published only in aggregate, with suppression thresholds so that small populations cannot be de-anonymised. | Privacy; specified as NFR-06, since it is a privacy measure rather than a rule of the domain |
| OP-3 | Formative use: assessment output serves the user's own exploration; it is not passed to employers and does not decide access to any opportunity (BR-06). | The method's reliability does not support other consequences |
| OP-4 | Controlled sharing abroad: a user's response is shared with a model provider abroad only as far as the task needs, stripped of identifying details, and only with providers that commit not to train on it; every such sharing is treated as a cross-border transfer. | Law on Personal Data Protection, Art. 20 [99] |
| OP-5 | Provenance disclosure: users are told that scenarios are machine-generated from expert-authored material and that assessments are machine-produced. | Honesty towards users; the law on artificial intelligence |
| OP-6 | Expert accountability: responsibility for the occupational accuracy of published content lies with the authoring and reviewing domain experts recorded in the system, not with the generating model. | Accuracy of occupational representation (BR-05) |
| OP-7 | Partner governance: under the intended partnership of Section 4.1.5, data governance also follows the requirements of the Ministry of Education and Training for systems serving students. | Partnership |

: Organisational policies.

OP-4 is the policy that shapes the design most. De-identification lowers the risk of sharing a response abroad, but the organisation does not rely on it to take the sharing outside the law, so every call to a provider abroad is subject to the controls and pre-pilot conditions of Section 5.3.10. How this provision applies to a university-hosted project, and whether behavioural logs fall within the decree's sensitive categories, are to be confirmed with the university's legal office.

### 4.1.5 Business model and organisation

JobQuest is designed as a public-benefit platform rather than a commercial product. It offers learners experiential occupational information before commitment, and offers education authorities and institutions a scalable complement to limited counselling capacity. All content is free to all users, and access to levels and occupations is governed by demonstrated competence (BR-01 to BR-03) rather than by payment, because the users who most need occupational information, secondary students choosing a field under examination and family pressure, are those least able to pay for it.

Partners and funding. The Ministry of Education and Training, preceded by city-level education departments, may supply distribution through schools, legitimacy with schools and families, a governance framework for students' data, and programme funding; educational-technology organisations may supply pilot hosting, technical cooperation, grants, and cloud credits; industry partners and professional associations supply domain experts; and the host university provides academic oversight. Without user revenue, operation is funded by grants, company sponsorship, a donation box on the platform, and in-kind expert consultation; the first expert panel, in Stage 1, contributes voluntarily, and an honorarium for experts is budgeted from Stage 2. One set of safeguards applies to every partner and funder: none authors, validates, or ranks occupational content; none receives identifiable user data, only aggregate statistics (NFR-06); none may introduce charges, promotional content, or monetisation of users; and every partnership and source of funding is disclosed. Sponsorship is admitted only as acknowledgement, never within scenarios, assessments, or rankings, because paying to shape how occupations are portrayed would conflict with the realistic job preview evidence (Section 2.1) and with BR-07; how it is shown, and how a free service signals its credibility, are set out in Appendix 3.

Cost. The dominant variable cost is language-model inference, incurred per session, which is why per-session cost is a monitored requirement with a configured ceiling (NFR-11). The dominant fixed cost is expert authoring, incurred per occupation, which is why coverage expands field by field rather than all at once. Model access is provider-portable (NFR-12, DC-02), so inference can move to lower-cost or institutionally hosted models; a panel of smaller judging models from different families is less expensive than a single large judge [74]; and because a seed fixes a scenario's canon events, keyed options, and rubric in advance (BR-05), run-time generation is confined to the narrative between those events, which bounds its length and therefore its cost.

Roadmap and organisation. A public authority does not adopt an unproven platform, so the project advances in stages, each with a gate, the evidence required before the next begins (Appendix 3); meeting the thresholds of RP-1 and RP-2 is the evidence that justifies approaching funders and authorities. The policy direction supports the end goal: the national scheme on career guidance and student streaming in general education, approved by Decision 522/QĐ-TTg, covered 2018–2025 [95] and was reviewed in November 2025 [96]; Circular 16/2026/TT-BGDĐT, in force from 24 March 2026, sets out how general education institutions provide career guidance, including career experiences and the use of digital tools [206]; and Ho Chi Minh City's plan for 2026–2030 targets at least 35% of school and tertiary students pursuing basic sciences, engineering, or technology by 2030 [97]. During the present and capstone phases, the three-member team holds every operating role within the host university, domain experts join from the capstone phase, and the advisor provides academic oversight. For sustained operation, a steering committee is proposed above five operating units, with occupational domains as the unit of content governance, each under a domain lead accountable for its accuracy (Appendix 3).

## 4.2 System Description

### 4.2.1 System overview

JobQuest is a web-based platform that presents occupations as sequences of performable tasks, assesses the competencies a user demonstrates while performing them, and uses those assessments to structure further exploration. Its purpose is to supply occupational information experientially, at a breadth that authored content cannot reach, to people who must choose or change an occupation.

Figure OV-01 gives the platform at a glance: experts supply the content, AI generates and assesses it under their control, and the explorer performs the tasks and uses the assessment to choose what to try next. Its colours separate the three groups whose interaction forms the main flow, author (the domain expert), publish (the content administrator), and experience (the explorer), from the processing done by the system (steps 2, 5, and 6 and the model gateway) and from the supporting and external parts, system administration and the language models. Solid arrows are the flow between steps and the actions of users; dashed arrows are calls from the system to a language model, which only ever receives de-identified text.

![Overview of JobQuest: the main flow of the three interacting user groups, the processing of the system, and the supporting and external parts (OV-01).](latex/figures/OV-01_JobQuestOverview.png){width=1}

The experience is delivered through three presentation and progression conventions selected against the evidence in Section 2.3 rather than by preference. Progression follows a role-playing convention, in which levels and access to further occupations are earned through demonstrated competence rather than time spent, which the role-play evidence supports as the genre most associated with skill acquisition. Scenarios are presented in a branching narrative form comparable to a visual novel, the narrative moderator being among the strongest identified in the gamification meta-analyses. Career and life events are introduced probabilistically across sessions, a convention drawn from roguelike design, so that the circumstances bearing on occupational fit vary between runs; consistent with the harm evidence in Section 2.3, this randomisation governs narrative variety only and is not coupled to any reward schedule or monetisation. These conventions carry engagement; consistent with Section 2.8 they are not relied upon for competence development, which rests on task authenticity and assessment.

The system serves four user groups. The table gives the part each plays; their full descriptions are in Appendix 3.

| User group | Who they are | What they do in the system |
|---|---|---|
| Explorer | A student choosing a field of study, a graduate entering the labour market, or a worker considering transition; the primary user | Performs tasks, receives assessment and guidance, accumulates competence credit, and navigates among occupations |
| Domain expert | A senior or lead practitioner, typically with five or more years in the role; three to four per role, from at least two types of organisation | Authors and owns the occupational content of scenarios and reviews generated scenarios and disputed judgments; the guarantor that the representations correspond to real work |
| Content administrator | Staff of the operating organisation | Manages the occupation catalogue, arranges the presentation of expert content, publishes scenarios, and operates their lifecycle, without authoring occupational content |
| System administrator | Staff of the operating organisation | Configures and monitors the generation and assessment models, manages cost, accounts, and access, and oversees data protection controls |

: User groups of the system.

Four counts describe the scope of the present phase, and they measure different things. The table keeps them apart, so that the size of the data catalogue is not read as the number of playable occupations.

| Scope | Count | Status in the present phase |
|---|---|---|
| Occupational profiles in the data catalogue | 221 (22 in IT, 199 outside IT) | Standardised from O\*NET and ESCO for design and progression; the 199 outside IT have 1,195 levels, four to seven each (D-117); not playable content |
| Pilot roles planned for Stage 1 | 3 | Planned: back-end engineering, DevOps and cloud engineering, business analysis |
| Playable shift seeds | 1 (`SWE_BACKEND.L3.m2`) | Implemented; a draft written by the team from public sources, pending domain-expert review (BR-05). Two earlier activity scenarios remain from the prototype |
| Seeds on which the AI tier has been evaluated | 1, in pilots only | The judge panel at three model tiers and the narrator were piloted on the sample seed, without independent labels (Section 7.3.4); Section 7.3.3 reports a baseline of the earlier keyword grader. No evaluation against expert labels has been run |

: Scope of the present phase.

### 4.2.2 Research problems

A research problem here is a problem that the project must solve to reach its objectives and for which no ready-made solution exists. Four are identified. Each is stated first as a problem, what must be achieved and what makes it hard, and then, separately, as the approach the project takes and where that approach is designed and evaluated: the approach answers the problem and is not part of it. RP-1 and RP-2 correspond to the first two specific objectives of Section 1.2. RP-3 and RP-4 concern the engine that runs a shift and the orchestration of its story, on which the first and third objectives also depend.

RP-1, grounded generation of occupational scenarios.

*Problem.* The literature establishes that language models generate fluent instructional content but that fidelity to a specified domain requires explicit constraint (Section 2.5); it does not establish how accurate expert-seeded generation is for task-based occupational content, nor whether generated tasks preserve the competency they target (Section 2.2). The question is therefore: when generation is constrained by an expert-authored seed specifying required facts and target competencies, what proportion of generated scenarios do domain experts judge to be occupationally accurate and to require the target competency, and how does this compare with generation from the same instructions without the seed? The comparison is what makes the answer knowledge rather than description, since without it an accuracy figure cannot be attributed to the seeding.

*Approach.* Generation is constrained by an expert-authored seed: the narrator receives a filtered view of the scene, never the scoring keys, and every output passes deterministic rule checks before it is shown (Sections 5.2.3 and 5.3.6). Expert judgment of accuracy, compared with generation without the seed, is the evaluation planned in Section 7.3; it has not yet been run.

RP-2, validity of language-model stealth assessment.

*Problem.* Reported agreement between automated judges and human raters is systematically optimistic, and chance-corrected, difficulty-stratified validation is rarely reported (Section 2.5); nor has such assessment been validated where the evidence of competence is the performance of a task rather than an answer to a test item (Section 2.2). The question is therefore: to what extent does rubric-based automated judgment of task responses agree with domain-expert judgment of the same responses, measured by quadratic weighted kappa, relative to the agreement between experts themselves, and how does that agreement vary with item difficulty and across repeated runs? Expert–expert agreement provides the ceiling against which the automated judge is interpreted.

*Approach.* A panel of three judges from three model families answers yes-or-no questions about observable behaviour, each yes backed by a quotation, and code computes the levels (Sections 5.2.3 and 5.3.6). In the shift design the unit of judgment is one soft-skill sub-item in one segment, on the ordinal levels 0, 1, and 2 (Section 4.1.2); counterproductive flags are compared as a separate yes-or-no judgment, and an item marked not assessed is excluded from agreement rather than counted as zero. Agreement with experts is measured by the method of Section 7.3; so far the panel has been piloted without independent labels.

RP-3, an engine that turns an occupation into a playable and assessable shift.

*Problem.* A day of work is open-ended: the user may open tools, talk to colleagues, and act in any order, under time pressure. To be playable and fair, the same situations must nevertheless reach every user at the right moment, and what the user does must be divided into parts that can be graded and compared. To be trusted, the score that unlocks a level must be the same whether it is computed in the browser for immediate feedback or on the server, and a run must be reproducible from what happened, so that any grade can be checked later. A fixed branching script would bound the user's freedom, and a free simulation would make outcomes hard to compare. The problem is to represent a shift as data that an expert can author and an engine can run: the clock and the cost of actions, the canon events and when they fall due, the segments that are graded, and the rules of credit and unlocking.

*Approach.* A framework-free engine, *game-core*, shared by browser and server, runs the shift from its seed: actions cost time points, nodes fire at set times or when triggered, segments close and are queued for grading, and credit follows D-114; a run is an append-only log of events whose fold gives its state (Sections 5.3.1 and 5.3.5). It is verified by the automated tests of Chapter 6 and the test plan of Section 5.3.9.

RP-4, adaptive orchestration of the story.

*Problem.* Characters must answer what this user actually did, so the story has to adapt; yet the expert's canon must hold, every user must meet the same assessed situations, and no character may reveal the scoring keys or events not yet reached. A language model left to run the story would drift from canon and could disclose what it is given, while a fixed script cannot react. A non-player character only voices the story; something else must decide it. The problem is to decide, at every turn, what the story does next and what each character knows: when the main script applies and when it adapts, who speaks, whether a question may be asked, and what information about this user a character receives.

*Approach.* The engine acts as the director. It fires the canon nodes, adapts the lead-in of a node to what the user has done without changing its core or its options (D-128), sets narrative flags from yes-or-no checks of the user's words (D-129), and assigns each turn to a character with a hook. The narrator receives only a filtered view of the scene, the cards of the characters present limited to what each knows, and writes the lines of that turn (D-130); rule checks hold the lines to canon (Section 5.3.6). How well adaptation preserves the expert's intent has not yet been measured.

### 4.2.3 Challenges and difficulties

Generation fidelity is the principal technical difficulty. Occupational content is factual, and a scenario that is plausible but inaccurate is worse than no scenario, since it conveys a confident false impression of a real profession. Long-horizon consistency compounds this within multi-task levels.

Assessment validity is the principal methodological difficulty. Section 2.5 indicates that agreement figures for automated judgment are frequently overstated and that performance degrades unevenly with difficulty; obtaining defensible figures requires a reference set that is stratified and expert-authored, which is expensive to produce.

Expert availability constrains breadth. Each role requires three to four senior practitioners for authoring and review, whose time must be arranged through partner organisations; in Stage 1, an estimated seven hours per expert covers scenario ratings, response ratings, and option keying for a pilot role. The three pilot roles are back-end engineering, DevOps and cloud engineering, and business analysis, the last chosen so that assessment is also examined on work whose output is requirements and communication with stakeholders rather than code. Because experts are engaged progressively, the present phase relies on provisional seeds prepared from public sources, and occupational accuracy can be claimed only once the Stage 1 panel has reviewed them. This is the reason for restricting the first phase to a single field, and for treating expert authoring as a first-class activity of the system rather than an administrative convenience.

Cold start affects the aggregate occupational profiles, which require a population of completions before they are informative. Until that population exists, profiles are absent or unreliable, and the interface must represent this honestly rather than display an unfounded figure.

Evaluation without deployment limits what the project can establish. Offline benchmarking substantiates generation quality and assessment accuracy but cannot establish engagement retention or effects on career decisions, which require longitudinal study. The claims are bounded accordingly, consistent with Section 2.8.

Operating without user revenue makes cost a design constraint rather than a commercial concern. Inference cost per session must remain within what grant funding can sustain, which constrains model choice, response length, and caching strategy.

Interaction modality limits what the platform can represent, and the limit differs by competency. Hamstra et al. [98] argue that the realism of a simulation should be understood not as physical resemblance but as functional task alignment — the correspondence between what a task demands and what the real situation demands — noting that physical fidelity has been found largely independent of educational effectiveness. On this view the relevant question is not whether a screen-based task looks like a workplace but whether it demands what the work demands. The table below compares the competencies a JobQuest task can involve with their counterparts in a live work situation, rating alignment on four levels: high, moderate, partial, and low.

| Competency | In a JobQuest task | In a live work situation | Alignment |
|---|---|---|---|
| Technical analysis and problem-solving, such as diagnosing a failing service | Performed through the same text and code interfaces used in practice | Largely screen-based in IT roles | High |
| Written communication, such as incident reports, documentation, and messages to colleagues | Produced and assessed as text | Produced as text | High |
| Prioritisation and decision-making under constraints | Decisions made with consequences represented in the scenario | The same decisions, with real consequences for users and colleagues | Moderate: decision structure aligned, stakes attenuated |
| Adaptability to changing requirements | Changes introduced as scenario events | Changes arrive unpredictably and compound | Moderate |
| Collaboration and handling of stakeholders | Text interaction with AI-driven colleagues and clients | Real people with their own goals, relationships, and history | Partial: structure aligned, social dynamics simplified |
| Working under time pressure and regulating stress | Time limits can be simulated, with low personal stakes | Sustained pressure with genuine stakes | Low |
| Oral communication and presentation | Represented only through what is written; delivery, tone, and listening are not exercised | Central in many roles | Low |
| Interviews | The content of answers can be rehearsed in text; live delivery under observation is not exercised | The gateway to most roles | Low |
| Physical and manual skill | Procedures can be described and sequenced; manual execution is not exercised | Central in some occupations | Low |

: Alignment of competencies between screen-based tasks and live work situations.

Two consequences follow. Alignment is highest for the competencies at the core of information technology work, which is itself largely screen-mediated — a further reason for the first phase's coverage. Conversely, competencies that depend on live interpersonal dynamics, genuine stakes, speech, or physical performance are attenuated: oral communication, interviewing, and physical skill are represented only through their written or procedural content, and alignment for them is low. Both the assessment and the self-efficacy the platform builds (Section 2.4) are therefore evidence about the well-aligned competencies only, and results must not be presented as indicating readiness for the others. Voice interaction could extend coverage to oral communication; genuine stakes and physical skill lie outside what any screen-based simulation can provide.

Localisation presents a further difficulty: occupational taxonomies are authored in English for other labour markets, and their occupational structures do not map cleanly onto Vietnamese practice, requiring expert adaptation rather than translation.

## 4.3 User Requirements

User requirements state what each group of users needs from the system, in the users' own terms; Section 4.4 analyses them into system requirements. They are 20 for explorers, 9 for domain experts, 8 for content administrators, and 4 for system administrators, each with a priority of Must, Should, or Could. They are summarised below by group; Appendix 3 gives each in full as a user story, for example UR-E11: "As an explorer, I want to resume where I stopped after an interruption or a system failure, and to be told promptly if something has failed, so that I never lose work I have done" (Must).

Explorers. Explorers need to try occupations freely, to work in the forms the work takes, to be judged as an expert would judge them, and to keep their progress and their privacy.

| ID | The user wants to | Priority |
|---|---|---|
| UR-E01 | Create an account or sign in with Google, recover it, and find my progress on every visit | Must |
| UR-E02 | Browse occupations, read what each involves at every level, including its downsides, and try any entry level | Must |
| UR-E03 | Get optional suggestions of where to start, with a description of myself that explains them | Should |
| UR-E04 | Read my role, team, and working context before each scenario | Must |
| UR-E05 | Perform tasks that practitioners would recognise, with an objective I understand | Must |
| UR-E06 | Respond in the forms the work takes: choosing, ordering, prioritising, or writing | Must |
| UR-E07 | Get hints when stuck, at a small cost to my best possible score | Should |
| UR-E08 | Have my response judged as an expert would, probed when unclear, and returned with result, explanation, and guidance | Must |
| UR-E09 | Receive follow-up questions and feedback without long waits, and see progress while I wait | Must |
| UR-E10 | Play on a phone, over a weak connection, with assistive technology, without installing anything | Must |
| UR-E11 | Resume after an interruption or failure and be told promptly when something fails | Must |
| UR-E12 | Know which content and judgments are produced by AI | Must |
| UR-E13 | Choose scenarios in a level, have my competencies recorded, and open higher levels as they grow | Must |
| UR-E14 | Start an adjacent occupation at a level my competencies support | Should |
| UR-E15 | See the career path across the levels of an occupation | Should |
| UR-E16 | Rate an occupation after completing it and see how others rated it, without exposing anyone | Should |
| UR-E17 | Keep a private record of what I have attempted and demonstrated | Should |
| UR-E18 | Keep my responses and results private, never passed to employers, and deleted when I ask | Must |
| UR-E19 | Answer short side quests for bonus points | Could |
| UR-E20 | Send feedback about the whole app | Should |

: User requirements of explorers.

Domain experts. Domain experts need to author content with AI assistance while keeping control of every fact and key, and to review one another's work.

| ID | The user wants to | Priority |
|---|---|---|
| UR-D01 | Write a scenario's context with AI assistance and set task types, option scores, rubric, hints, events, and side quests | Must |
| UR-D02 | Have every published scenario keep the facts and option scores exactly as I set them | Must |
| UR-D03 | Review another expert's scenario against shared criteria: approve, request changes, or reject | Must |
| UR-D04 | See where the automated judge disagrees with expert judgments | Should |
| UR-D05 | Revalidate published content when practice changes | Should |
| UR-D06 | Create and update the profile of an occupation: levels, descriptions, future roles, downsides, salary | Should |
| UR-D07 | Rate responses and generated scenarios blind, independently of other experts | Should |
| UR-D08 | Play the draft game before publication without my play counting as explorer data | Must |
| UR-D09 | Add sample answers with expert scores | Should |

: User requirements of domain experts.

Content administrators. Content administrators need to carry a scenario from opening to publication and retirement, and to present expert content without changing it.

| ID | The user wants to | Priority |
|---|---|---|
| UR-C01 | Add an occupation and track it through authoring, review, publication, and retirement without developers | Must |
| UR-C02 | Arrange how approved content is presented, without altering its substance | Must |
| UR-C03 | Publish a scenario only after approval and the author's play-test | Must |
| UR-C04 | See coverage and play statistics for my occupations | Should |
| UR-C05 | Replace an outdated scenario by retiring it and opening a new one | Should |
| UR-C06 | Open a scenario for each task and assign a reviewer other than its author, with a deadline | Must |
| UR-C07 | Import occupational reference data from O\*NET and ESCO | Should |
| UR-C08 | Define the criteria experts use to review scenarios | Must |

: User requirements of content administrators.

System administrators. System administrators need to operate the AI tier within budget and to manage accounts and access.

| ID | The user wants to | Priority |
|---|---|---|
| UR-S01 | Configure which models generate and which assess, keep them separate, and change provider without touching content | Must |
| UR-S02 | Monitor usage, cost, and failures, re-run failed AI jobs, and keep each session within budget | Must |
| UR-S03 | Manage every account: roles, occupations, activity logs, disabling and deleting | Must |
| UR-S04 | Review feedback sent about the app | Should |

: User requirements of system administrators.

## 4.4 System Requirements

System requirements state what the system must do to meet the user requirements: its functions (Section 4.4.1), the qualities those functions must have (Section 4.4.2), and the data it holds (Section 4.4.3). Each traces back to the user requirements of Section 4.3, and the table at the end of Section 4.4.3 follows four representative needs from user requirement to test case.

Each functional, non-functional, and data requirement carries two verification methods. A business verification is the means by which a stakeholder (an explorer, a domain expert, a content administrator, or a system administrator) confirms that the requirement meets its purpose, through acceptance tests, walkthroughs, or expert review. A technical verification is the means by which the development team confirms that the implementation behaves correctly, through automated, integration, boundary, load, or fault-injection tests. Both are given for every requirement in Appendix 3. The requirements are aligned with the use case diagram UC-00, the activity diagrams AD-01a to AD-05e, and the state machine SM-01 of Chapter 5. They specify the target system; which of them the prototype already meets is traced in Appendix 4.

### 4.4.1 Functional requirements

The functional requirements are grouped by the role they serve, and each group is analysed before the table.

Explorer requirements (FR-01 to FR-20) cover the exploration process of Section 4.1.2. Their Must group, derived from the Must user requirements, comprises the account, browsing and entry, the shift itself, and its assessment and feedback (FR-01, FR-02, FR-05, FR-06, FR-08 to FR-12, FR-14, FR-15). Without these the platform cannot convey an occupation. The remaining requirements extend that core: orientation (FR-03, FR-04), adjacency (FR-07), hints (FR-13), side quests (FR-16), the career path (FR-17), the private record (FR-18), and feedback (FR-19, FR-20). FR-10 to FR-15 are worded for the shift, the unit of play of the present design: a scenario is played as a shift, and it is graded by segment rather than by answer. FR-11 depends on the judge configuration of FR-42 and on the assessment records of DR-07; FR-12 depends on the canon events an expert sets under FR-22. FR-07 is designed, but its implementation is deferred until the team settles how adjacency is computed for each explorer (D-122, D-124).

Domain-expert requirements (FR-21 to FR-29) place occupational accuracy in the hands of experts. The authoring expert supplies knowledge and sets every key (FR-22, FR-23), an expert other than the author reviews the scenario (FR-25), and the author play-tests it before release (FR-26). FR-24, FR-28, and FR-29 produce the expert judgments against which generation and assessment are measured (RP-1, RP-2).

Content-administrator requirements (FR-30 to FR-39) carry a scenario through the lifecycle of SM-01 without touching its substance. FR-33, FR-34, and FR-37 enforce the independence and the order of the gates of BR-05 and BR-13; FR-35 and FR-36 govern presentation only.

System-administrator requirements (FR-40 to FR-43) operate the AI tier. FR-42 enforces DC-01 whenever models are configured, and FR-43 makes cost and failures visible and lets failed jobs be re-run.

| ID | Functional requirement | Group |
|---|---|---|
| FR-01 | Register, sign in with a password or Google, and recover the account | Explorer |
| FR-02 | Edit, sign out of, and delete the account | Explorer |
| FR-03 | Run an optional, retakable RIASEC orientation quiz suggesting two or three occupation regions to try first [41] | Explorer |
| FR-04 | Show the explorer's portrait for their RIASEC profile, including the social index | Explorer |
| FR-05 | Browse occupations on the Galaxy Map and show each profile with its downsides and level descriptions | Explorer |
| FR-06 | Open the entry level of every published occupation to every explorer, except the twelve occupations covered by the exception of BR-01 | Explorer |
| FR-07 | Let explorers start an adjacent occupation at a higher level when overlap conditions are met (implementation deferred) | Explorer |
| FR-08 | Enrol in levels, choose scenarios, award credit, and unlock the next level | Explorer |
| FR-09 | Offer the role, team, and context before each scenario | Explorer |
| FR-10 | Let the explorer act in a shift through keyed options, including ordering and prioritising, through free text in conversations and work artefacts, and through actions in simulated work tools | Explorer |
| FR-11 | Grade each closed segment of a shift against its checklist of soft-skill sub-items, at levels 0, 1, or 2 with separate counterproductive flags, every positive finding backed by a quotation of the explorer's own words or by an action they took | Explorer |
| FR-12 | Let non-player characters reply and ask follow-up questions in their own voice, written by AI within the turn the engine assigns, and let the explorer answer them | Explorer |
| FR-13 | Offer hints when the explorer is stuck; record hint use and weight the response lower as evidence | Explorer |
| FR-14 | Return the result, the quoted evidence with feedback, and guidance separately at the end of each shift | Explorer |
| FR-15 | Record evidenced soft-skill levels and occupational keywords, with credit capped per soft-skill group per shift | Explorer |
| FR-16 | Offer optional side quests for bonus points | Explorer |
| FR-17 | Show the career path of each occupation level | Explorer |
| FR-18 | Show a private record of attempts, expertise and soft-skill points, awards, and past scenario feedback | Explorer |
| FR-19 | Collect occupation ratings and feedback | Explorer |
| FR-20 | Send app feedback and review it | Explorer, System administrator |
| FR-21 | Manage the occupation profile: levels, level descriptions, future roles, downsides, salary, generation rules, competencies, adjacency | Domain expert |
| FR-22 | Author scenario context, allowed task types, option scores, rubric, hints, random events, and side quests | Domain expert |
| FR-23 | Generate scenario content with AI from the author's context, keeping its generation history | Domain expert |
| FR-24 | Add reference answers with expert scores | Domain expert |
| FR-25 | Review another expert's scenario against the review criteria | Domain expert |
| FR-26 | Play-test the draft game before publication | Domain expert |
| FR-27 | Revalidate a published scenario on request | Domain expert |
| FR-28 | Report disagreements between AI and expert grading | Domain expert |
| FR-29 | Rate responses and scenarios blind | Domain expert |
| FR-30 | Create and manage own occupations | Content administrator |
| FR-31 | Import O\*NET and ESCO reference data | Content administrator |
| FR-32 | Define the scenario review criteria | Content administrator |
| FR-33 | Open one active scenario per task | Content administrator |
| FR-34 | Assign a domain expert as reviewer, with a deadline, and reassign overdue reviews | Content administrator |
| FR-35 | Choose the scenario presentation with AI: task types from the domain expert's allowed set, characters, and scenes | Content administrator |
| FR-36 | Maintain a bias-checked asset library; AI generates missing assets | Content administrator |
| FR-37 | Publish a scenario after review and play-test | Content administrator |
| FR-38 | Delete a published scenario by retiring it | Content administrator |
| FR-39 | Monitor own occupations: statistics and coverage | Content administrator |
| FR-40 | Assign and reassign one content administrator and domain experts to each occupation | System administrator |
| FR-41 | Manage all user accounts, roles, and role-based access | System administrator |
| FR-42 | Configure the generation model and the three judge models separately | System administrator |
| FR-43 | Monitor usage, cost, and errors, and re-run failed AI jobs | System administrator |

: Functional requirements.

### 4.4.2 Non-functional requirements

The non-functional requirements fall into three groups. Trust and quality requirements (NFR-05 to NFR-07, NFR-14 to NFR-17) protect the explorer and the integrity of content and judgment; NFR-14 and NFR-15 are the operational form of RP-2 and RP-1. Runtime and operations requirements (NFR-01 to NFR-04, NFR-11, NFR-12, NFR-18) keep play responsive and recoverable at a bounded cost. NFR-01 and NFR-02 are measured from the explorer's action to the signal the explorer sees: NFR-01 from the submission of a turn that needs AI to its narrated lines, and NFR-02 from the close of a segment to its judgement. Grading runs in the background and holds back only the end-of-shift summary, so NFR-02 bounds that wait rather than the pace of play. Access and maintainability requirements (NFR-08 to NFR-10, NFR-13, NFR-19) keep the platform usable by its intended users and extensible through content alone. NFR-08 restricts the interface and content to Vietnamese (D-96), and NFR-19 states WCAG 2.1 level AA as the target. Every figure in these requirements is a target; Chapter 7 states how each is measured.

| ID | Non-functional requirement | Category |
|---|---|---|
| NFR-01 | Narration of a turn that needs AI within 5 s (95th percentile), from submission to the narrated lines; progress shown after 2 s | Performance |
| NFR-02 | Grading of a closed segment within 8 s (95th percentile), from segment close to its judgement; grading never blocks play | Performance |
| NFR-03 | Progress survives interruption | Reliability |
| NFR-04 | Failover to another model when a model fails; no progress lost and user notified within 10 s when no model is available | Reliability |
| NFR-05 | Minimal, encrypted, deletable personal data; only de-identified answers sent to AI providers | Security and privacy |
| NFR-06 | Suppress aggregates below a minimum population | Security and privacy |
| NFR-07 | Disclose AI generation and AI assessment | Transparency |
| NFR-08 | Vietnamese-language interface and content | Usability |
| NFR-09 | At least 80% of readers state the task objective correctly | Usability |
| NFR-10 | New occupations need no code change | Maintainability |
| NFR-11 | Session cost stays within the configured ceiling | Cost |
| NFR-12 | Model provider replaceable without content changes | Portability |
| NFR-13 | Works in a mobile browser on a slow connection | Compatibility |
| NFR-14 | AI grading validated against expert judgment | Fairness |
| NFR-15 | Published scenarios match approved content; AI content during play stays within expert-set limits | Accuracy |
| NFR-16 | Scenario status changes logged; published content immutable | Auditability |
| NFR-17 | Passwords hashed, all traffic encrypted, idle sessions expire, AI prompts protected against injection | Security and privacy |
| NFR-18 | Explorer service available within the agreed operating target | Availability |
| NFR-19 | Explorer screens meet WCAG 2.1 level AA | Accessibility |

: Non-functional requirements.

Design constraints are recorded separately from business rules, since they arise from implementation choices rather than from the domain. Each derives from at least one non-functional requirement: the requirement states what must be achieved, and the constraint limits the design choices available to achieve it.

| ID | Design constraint | Derived from | Rationale |
|---|---|---|---|
| DC-01 | The three judge models and the generation model shall come from four different model families. | NFR-14 | Reduces correlated failure modes and self-preference bias, thereby improving the independence of automated evaluation (Section 2.5) |
| DC-02 | The system shall support replacing the underlying model provider without requiring changes to the core application logic. | NFR-12, NFR-04 | Dependence on third-party model providers; portability as funding conditions change |
| DC-03 | Personal data is processed and stored in compliance with Vietnam's Law on Personal Data Protection and its implementing decree, including the provisions for cross-border transfer. | NFR-05, NFR-06 | Legal obligation (Sections 2.7, 4.1.4) |
| DC-05 | The platform is delivered as a web application usable through standard browsers without installation. | NFR-13 | Universal access (Section 4.1.5) |

: Design constraints.

Identifiers are kept stable across versions of this specification, so a gap marks an item that was withdrawn rather than renumbered. DC-04, a per-session ceiling on model cost, was withdrawn because it is a solution rather than a constraint; the ceiling is now part of NFR-11. The gaps among the business rules follow the same convention: BR-08 became NFR-06, BR-09 became DC-01, BR-12, on staff test runs, is covered by the exclusion of play-tests from statistics (NFR-06), and BR-10, a rule on cardinality, was dropped.

DC-01 constrains model families, not the route by which a model is reached. The three judges are called through one routing service restricted to endpoints with zero data retention (D-131); the constraint still holds, because each judge belongs to a different family from the other two and from the narrator.

### 4.4.3 Data requirements

The data requirements fall into five groups by owner and lifecycle. Occupational reference data (DR-01 to DR-03, DR-15) is imported from O\*NET 31.0 and ESCO 1.2.1 with their attribution kept, and it is adapted by experts, since neither taxonomy is written for Vietnamese practice. Content data (DR-04, DR-05, DR-13, DR-14, DR-19) is versioned: a published release is immutable, and every change of state is logged (NFR-16). Explorer data (DR-06 to DR-08, DR-11, DR-12, DR-18) is personal and subject to Section 4.1.4. Play-test sessions are flagged (DR-11) so that they never enter explorer statistics. The expert reference set (DR-09) is evaluation data, and operational data (DR-10, DR-16, DR-17) supports administration.

| ID | Data requirement | Source |
|---|---|---|
| DR-01 | Occupational reference data (occupations, tasks, skills) | O\*NET and ESCO, imported by the content administrator and adapted for Vietnamese practice by domain experts |
| DR-02 | Competency taxonomy with observable indicators | Derived from DR-01 under expert adaptation |
| DR-03 | Similarity between pairs of occupations, from which each explorer's adjacency is computed | Computed from DR-01/DR-02 |
| DR-04 | Scenario content: context, activities, option scores, rubric, hints, random events, side quests | Author domain expert with AI assistance |
| DR-05 | Generated scenarios with provenance | System |
| DR-06 | User progress: enrolled levels, competence credit capped per scenario, side-quest points, play history, end-of-scenario feedback, awards | System |
| DR-07 | Assessment records: each judge's answers with quotations, the combined level per sub-item and segment, counterproductive flags, the provenance of every model call, hint use, and explorer content flags | System and AI judges, with flags from explorers |
| DR-08 | Five-attribute occupation ratings (project-defined) | Explorers |
| DR-09 | Expert reference set stratified by difficulty | Domain experts |
| DR-10 | Operational telemetry | System |
| DR-11 | Play-test session flag | System |
| DR-12 | Quiz answers, RIASEC profile with social index, and the fixed portrait texts (one per RIASEC type) | Explorers; portrait texts written in advance by the project team |
| DR-13 | Scenario lifecycle record, including author and reviewer assignments with review deadlines, review decisions, comments, and revalidation results | System, from staff actions |
| DR-14 | Presentation data and asset library | Content administrator with AI |
| DR-15 | Occupation catalogue (domains and occupations) and occupation profiles (level descriptions, future roles, downsides) | Content administrator (catalogue) and domain experts (profiles) |
| DR-16 | User accounts, linked Google identities, roles, assignments, and activity log | System administrator; activity log from the system |
| DR-17 | Platform settings | System administrator |
| DR-18 | App feedback records | Explorers |
| DR-19 | Scenario review criteria | Content administrator |

: Data requirements.

Personal data within DR-06, DR-07, DR-08, DR-11, DR-12, DR-16, and DR-18 is subject to the policies in Section 4.1.4. DR-09 will include real responses from volunteer participants once an evaluation with expert labels is run. The copies exchanged for rating are de-identified and checked, the originals stay under access control, and the set is retained as a research asset only within the participants' consent.

The table below traces four representative needs from user requirement to test case, one for each group of users. Appendix 4 maps every requirement to its use case, design, and implementation status, and Appendix 5 lists the test cases by group.

| Need | Trace | Business and technical acceptance |
|---|---|---|
| An explorer chooses an occupation and tries its entry level with an explanation | UR-E02, UR-E14 → FR-05 to FR-07, BR-01, BR-03, DR-01, DR-03, DR-15 → UC-E05, UC-E07, UC-E08, AD-01c | The explorer can state the unfavourable aspects of the work and why a level is open / boundary tests of open entry levels and of the BR-01 exception; FR-07 deferred (TC-I-DT-01, TC-I-UC-01) |
| An explorer plays a shift and loses no progress | UR-E05, UR-E06, UR-E08, UR-E11 → FR-09, FR-10, FR-12, FR-14, NFR-03, NFR-04, DR-06, DR-07 → UC-E11, AD-01i, SD-10 | A volunteer completes the sample shift / a resubmitted turn identifier appends nothing, and a paused run resumes (TC-J-EG-03, TC-J-ST-02, TC-J-NF-01) |
| Experts and the administrator review independently before release | UR-D02, UR-D03, UR-D08, UR-C03, UR-C06 → FR-25, FR-26, FR-34, FR-37, BR-05, BR-13, NFR-15, NFR-16, DR-11, DR-13 → UC-D04, UC-D08, UC-C09, SM-01 | A full review round is walked through / self-review is blocked, the state change and its log are written in one transaction, and play-tests stay out of statistics (TC-F-ST-02, TC-F-GB-01, TC-J-GB-05) |
| The system administrator monitors models and cost | UR-S01, UR-S02 → FR-42, FR-43, NFR-04, NFR-11, NFR-12, NFR-14, DC-01, DC-02, DR-10, DR-17 → UC-S06 to UC-S08, SD-12 | The administrator finds a failure and its cost / injected provider faults and the session ceiling (TC-L-NF-01, TC-L-GB-01, TC-L-DT-02) |

: Representative trace from user requirement to test case.

## 4.5 Summary

This chapter specified the proposed system. The business context identified three processes (exploration, content lifecycle, and evaluation) and twelve business rules, several of which derive from the evidence of Chapter 2 rather than from product preference: accessible entry levels, competence-gated progression, taxonomy-derived adjacency, mandatory expert validation, and formative-only assessment. It set out a public-benefit business model, free to users and funded by grants, acknowledged sponsorship, and donations, with sponsors excluded from content and a five-stage roadmap gated by evidence. The system description identified four user groups, four research problems (grounded generation of scenarios, the validity of stealth assessment, an engine that makes a shift playable and assessable, and the adaptive orchestration of its story), and the principal difficulties: generation fidelity, assessment validity, expert availability, cost without revenue, and the uneven alignment between screen-based tasks and live work. The requirements were stated first as forty-one prioritised user requirements, by user group, and then analysed into system requirements: forty-three functional, nineteen non-functional, and nineteen data requirements, each with a business and a technical verification, together with four design constraints. Chapter 5 models the processes and interactions these requirements imply.

---

# Chapter 5 — Analysis and Design

## 5.1 Analysis

### 5.1.1 Business process modelling

Of the processes identified in Section 4.1.2, exploration and the content lifecycle are modelled as activity diagrams, one for each flow of an actor, together with the system administrator's work. Swimlanes separate the actor, the system, and, where it takes part, the AI model.

Exploration process. The explorer's part of the platform is modelled in nine diagrams, AD-01a to AD-01i. Play a shift (AD-01i) is shown here, as it is the core flow. The explorer chooses actions against the clock, and each action is sent as a turn with its own identifier. The engine resolves most turns alone; when it needs AI, the turn is acknowledged at once and a worker calls the checker or the narrator, whose output is checked before use; if no model of the role passes, the run pauses with its progress kept. Each segment is graded behind the play as soon as it closes. The calls behind this flow are SD-10 (Section 5.3.1). The other eight diagrams are in Appendix 2, among them AD-01d, the activity flow of the earlier prototype, kept as history.

![Explorer: play a shift (AD-01i).](latex/figures/AD-01i_Explorer_PlayShift.png){width=0.72}

Content lifecycle process. This process governs occupational accuracy and is the operational expression of BR-05. Domain experts author and review content in the system; the content administrator presents, publishes, and maintains it. AD-04 follows one scenario across both roles, from opening it for a task to publication; its states are those of SM-01 (Section 5.1.3).

![Scenario generation, from opening to publication (AD-04).](latex/figures/AD-04_GeneratingScenario.png){width=1}

The content administrator's other flows are modelled in AD-02a to AD-02f and the domain expert's in AD-03a to AD-03d, all in Appendix 2.

Evaluation process. This process is internal to the project and supports RP-1 and RP-2. Experts construct reference items stratified by difficulty; generation output and assessor output are compared against them; agreement is computed with chance correction and reported per stratum, together with test–retest consistency. It is a research procedure rather than a flow of the platform, so it is specified in Sections 4.2.2 and 7.3 rather than as an activity diagram; the part a domain expert performs in the system, checking the reliability of the automated judge, is AD-03c.

Platform administration. Besides the three processes, the system administrator's flows are modelled in AD-05a to AD-05e (Appendix 2).

### 5.1.2 Use case modelling

Four actors correspond to the user groups in Section 4.2.1. Two external systems also participate, though they are not drawn in the diagram: the model provider, which performs generation and assessment, and the occupational data source, which supplies reference data. Use cases in the diagram are named; the descriptions in Appendix 1 also give each an identifier by actor (UC-E for the explorer, UC-D for the domain expert, UC-C for the content administrator, and UC-S for the system administrator), and the traceability matrix refers to them by name. A use case joined to another by an include relation is always performed as part of it; one joined by an extend relation is performed only under the condition stated in the flow of the use case it extends.

![Use case diagram for the proposed system (UC-00).](latex/figures/UC-00_JobQuest.png)

The use case descriptions are in Appendix 1, grouped by actor. Use cases associated directly with an actor, and those involving the AI model, are described in full; small included or extending use cases are described in abbreviated form. Author scenario and Review scenario are the use cases on which RP-1 depends, and Perform scenario is the one on which RP-2 depends. Perform scenario follows the shift of AD-01i step by step.

The matrix that traces every functional, non-functional, and data requirement to the use case realising it is in Appendix 4, so that no such requirement is left unrealised and no use case introduces behaviour the requirements do not specify.

### 5.1.3 State modelling

The scenario is the unit of content that passes between the domain expert and the content administrator, and its status decides who may act on it and whether explorers can see it. Its lifecycle is modelled as state machine SM-01 below. Only a scenario in the Published state is served to explorers, which is how the model enforces BR-05 and BR-13: no scenario reaches an explorer without expert review and the author's play-test. Every transition is logged with its actor and time, and the content of a published scenario cannot be edited (NFR-16, DR-13); a change to published content therefore takes the form of a new scenario that replaces the old one.

![Scenario lifecycle (SM-01).](latex/figures/SM-01_ScenarioLifecycle.png)

A scenario begins in Draft when the content administrator opens it for a task, and only one scenario per task may be active at a time (FR-33). Draft, Submitted, and In Review belong to the domain experts: the author prepares the content, and a second expert judges it against the review criteria. Approved, In Playtest, and Ready belong to presentation: the content administrator turns the approved content into a game, and the author confirms that the game presents it correctly. Published and Retired are the states explorers can encounter, the first as playable content and the second only in the records of explorers who played it. Retired is final: there is no separate Rejected state, since rejecting or deleting a scenario retires it; a retired scenario cannot be reopened and no longer counts as the active scenario of its task. The transitions, each with its trigger, its actor, and the requirement that governs it, are tabulated in Appendix 3.


Besides the lifecycle of content, three statuses decide how a play session behaves, and they are modelled as SM-02: the run, the assessment of a segment, and the AI job that produces it. A run is in progress while turns are appended to its event log, and it finishes when its last turn closes or is abandoned when the explorer leaves for good; a pause because no model is available is not a status of the run but an event on its log, so the run stays in progress and its progress is kept (D-92). An assessment is queued when a segment closes and its grading job is recorded; it is graded when enough judges answer (D-132), it stays pending when too few judges answered (D-108) so that it can be regraded later without losing a turn, and it fails when the attempts are used up, in which case the segment is shown as not available. An AI job moves from queued to running when a worker takes it, to succeeded when its result is stored and published, back to queued for a retry while attempts remain, and to failed after the last attempt; the system administrator can re-run a failed job (FR-43).

![States of a run, an assessment, and an AI job (SM-02).](latex/figures/SM-02_RunAssessmentJobStates.png)

## 5.2 Technology Solution

Each technology in JobQuest is selected by comparing it with its main alternatives against criteria derived from the requirements; the text below states the criteria, compares the alternatives for each component, and records the decisions. Three properties of the requirements drive most choices: a turn that needs AI waits several seconds on external models that can fail (NFR-01, NFR-02, NFR-04); scores unlock levels and occupations, so the server must score authoritatively by the same rules the browser uses for immediate feedback (BR-02, BR-11, FR-15); and personal data is stored in Vietnam and leaves it only by a controlled, de-identified path (DC-03). The table below sets out nine selection criteria, SC1 to SC9. The first eight are derived from non-functional requirements and design constraints; the ninth records the project's own constraints, a three-person team and a working prototype written in TypeScript.

| ID | Criterion | Derived from | Applies to |
|---|---|---|---|
| SC1 | Responsiveness while a model works | NFR-01, NFR-02 | Frontend, backend, AI |
| SC2 | No answer or progress lost on interruption or provider failure | NFR-03, NFR-04 | Frontend, backend, AI |
| SC3 | Personal data protected and kept in Vietnam | NFR-05, NFR-17, DC-03 | Frontend, backend, AI |
| SC4 | Usable on mid-range phones and weak networks, without installation | NFR-13, DC-05 | Frontend, backend |
| SC5 | Accessible, and complete in every supported language | NFR-19, NFR-08 | Frontend |
| SC6 | One copy of the game rules in browser and server; content kept as versioned data | FR-15, BR-11, NFR-10, NFR-16 | Frontend, backend |
| SC7 | Model providers replaceable, judge families kept apart | NFR-12, DC-01, DC-02 | Backend, AI |
| SC8 | Cost and operation sustainable on grant funding | NFR-11, NFR-18 | Backend, AI |
| SC9 | Feasibility: team skills, maturity, reuse of the working prototype | Project constraint | All |

: Criteria for comparing technology solutions.

Each subsection compares the choices of its tier in one table: what the component must do, the option selected, the main alternatives considered, and what decided between them, with the criteria cited by their identifiers. The choices that shape the architecture are then explained in the text. Where an alternative is as good as the selected option on the technical criteria, the table says so and states what decided the choice. Versions are those resolved in the workspace lockfile at the time of writing.

### 5.2.1 Frontend

The frontend serves two populations. Explorers, in twenty of the fifty-three use cases of Section 5.1.2, play on their own phones over weak connections (NFR-13), may use assistive technology (NFR-19), read the interface in Vietnamese (NFR-08), and wait seconds while a model writes a character's reply (NFR-01). Staff, in the other thirty-three, work at desktops in forms, review queues, and tables (FR-21 to FR-43).

| Need | Selected | Alternatives considered | What decided |
|---|---|---|---|
| Application framework: a game interface of many interacting states (FR-05, FR-10 to FR-14); provisional results in the browser by the server's rules (FR-15, SC6); a light first load on a phone, without installation (SC4) | React 19 + Vite 8, client-rendered single-page application | Next.js with server rendering [169]; Vue 3 + Vite [170] | Gameplay is behind sign-in (FR-01), so server rendering brings no indexing benefit and adds a server that renders personal data (SC3). Vue 3 rates as well technically; React is kept because the prototype screens and map are written in it, and Vue would replace React Three Fiber with TresJS [171] (SC9) |
| Occupation map: the progression metaphor (FR-05, FR-07); keyboard and screen-reader use (SC5); low-end devices (SC4) | three.js with @react-three/fiber, together with an SVG view drawn from the same data | A 3D view only; a 2D view only, in SVG | A canvas exposes nothing to a screen reader, and a 3D scene costs GPU work every frame [139]; the SVG view keeps the map accessible and light [140], and the 3D view keeps the sense of travel |
| Result delivery: results shown when ready (NFR-02, FR-14, SC1), over connections that drop (SC2, SC4) | Server-sent events, read with fetch | WebSocket [176]; polling | Only the server pushes, so a two-way channel is half unused and needs connection upgrades at proxies; polling delays results and, at 5,000 concurrent explorers, sends a request every few seconds from each (SC8) |
| Styling: little added to the download (NFR-13); a theme per occupation without code changes (NFR-10) | Tailwind CSS 4.3; occupation themes as CSS variables supplied by content data | CSS Modules [172]; CSS-in-JS with a runtime, such as styled-components [173] | Only the classes used are generated, with no runtime [141]. CSS Modules rate as well technically; Tailwind is kept because the prototype is written in it |
| Client state: the session, and a turn never applied twice (NFR-03) | zustand 5.0 for the session; the run itself held on the server | Redux Toolkit [174]; React context with useReducer | A small store with no provider tree [142]. The shift screen restores the run from the server when it opens and resends an unconfirmed turn under the same identifier, so a retry never appends a second turn; a queue of unsent turns kept in the browser is a later option |
| Routing: staff code out of the explorer's download (NFR-13); areas separated by role (FR-41); a run resumed on any device (NFR-03) | React Router 7.18 | TanStack Router [175]; screens switched by application state, without a router | Routes load on demand and protected layouts separate the areas by role [143]. TanStack Router rates as well and adds type-checked routes, at the cost of a migration |
| Staff interface: queues, lists, and statistics (FR-21 to FR-43), with accessible dialogs, comboboxes, and grids (NFR-19) | The shared component library; TanStack Query [145] and React Aria [146] as the target | MUI component library [177]; components built by hand | React Aria gives accessible behaviour without a second styling system beside Tailwind. The staff screens now use their own request hooks and the shared components, and move to the target as they grow; TanStack Query already serves the explorer |
| Localisation: Vietnamese only (NFR-08, D-96), Vietnamese formats, no markup injected by generated text (NFR-17) | Vietnamese strings in the components; the standard *Intl* API for dates and numbers [147] | A typed message catalogue; i18next [178] | With one language a catalogue adds indirection without benefit; it is the path if a second language is planned. Generated text is inserted as text, which React escapes [148] |

: Frontend choices, with the alternatives considered and what decided.

**Decision: React 19 with Vite 8, as a client-rendered single-page application.** React's component model fits an interface of many independent, stateful parts, and it is the most used web framework, by 44.7% of developers [134], so libraries for drag-and-drop ordering, 3D rendering, and accessibility are mature. Running in the browser lets the shared rules package, *game-core*, compute provisional state and the result of closed choices without a round trip. React 19 keeps the interface responsive while state changes [135], and the shift screen shows the submission and the waiting state the moment a turn is sent. Vite's production build splits code into chunks loaded on demand [136], and the explorer loads each route on demand. A budget of 200 KB compressed for the first interactive screen, about one second under the Lighthouse mobile profile [137], is the design target; it is not yet checked in continuous integration, and Chapter 7 measures it. Server-side rendering is not used: with the game behind sign-in it brings little indexing benefit, and it would add a server that renders personal data, whereas static files hold none and can be cached on a content delivery network without affecting DC-03.

**Decision: three.js 0.186 through @react-three/fiber 9.7 as the target design, with an SVG view drawn from the same data.** @react-three/fiber writes the 3D scene as React components that share state with the rest of the interface [138]. Because a canvas exposes nothing to a screen reader and a 3D scene costs GPU work every frame [139], an SVG view, in which each planet is a focusable, named element [140], is the accessible equivalent. It can be chosen at any time and is to be used automatically when WebGL is missing or lost, when reduced motion or data saving is requested, or on low-memory devices, and the 3D libraries are to load only when the 3D view opens. The present explorer implements the SVG view, which adapts its camera animation to the reduced-motion preference, together with a list view of the same catalogue; the 3D view is designed but not yet built.

**Decision: server-sent events, read with fetch.** A server-sent event stream is plain HTTP, needs no protocol upgrade at a proxy provided that buffering is off, and resumes from the last event identifier [144]; a bidirectional WebSocket channel is not needed. The browser's built-in *EventSource* cannot send the bearer token the API requires, so both applications read the stream with fetch, attach the token and the Last-Event-ID header, and reconnect by themselves. While a result is awaited, the shift screen also re-reads the scene every eight seconds, so a missed event delays the screen but never loses a result (Section 5.3.1).

### 5.2.2 Backend

The backend carries five kinds of work: short requests for navigation, records, and staff edits; durable recording of every turn as it happens (NFR-03); assessment and follow-up generation, which wait seconds on external models and occasionally fail (NFR-01, NFR-02, NFR-04); authoritative scoring (BR-02, BR-11); and a governed content lifecycle with logged transitions (NFR-16).

| Need | Selected | Alternatives considered | What decided |
|---|---|---|---|
| Application framework: waiting on models and open streams for about 5,000 connected explorers (SC1); modules and occupation-scoped role checks (FR-40, FR-41); the same rules as the browser (FR-15, SC6) | NestJS 11.1 on Node.js, in TypeScript | Spring Boot, Java [179]; FastAPI, Python [181] | Both alternatives rewrite the game rules in a second language. Spring Boot needs virtual threads [180] or a reactive stack for thousands of open streams; FastAPI's advantage, the Python AI ecosystem, is not needed on the request path, where models are called over HTTP. The prototype API is NestJS (SC9) |
| Database: rules across records (FR-25, FR-33, FR-40); publication and its log in one transaction (NFR-16); nested scenario content (NFR-10); thresholded statistics (NFR-06) | PostgreSQL, through Prisma ORM 7.10 | MongoDB [182]; MySQL 8 [183] | MongoDB has no foreign keys and leaves cross-record rules to application code; MySQL has no partial indexes or materialised views. The prototype schema is already in PostgreSQL (SC9) |
| Job queue and messaging: retries, priorities, and failed jobs listed (NFR-04, FR-43); per-provider rate limits and an atomic cost counter (NFR-11); results to every API replica (NFR-02) | Redis with BullMQ 6.3 | RabbitMQ [184]; pg-boss on PostgreSQL [185] | RabbitMQ needs hand-written rate limits and a separate store for cost counters. pg-boss is the closest alternative and would avoid running Redis during the pilots; BullMQ keeps about one hundred jobs per second off the system of record at Stage 4 and integrates with NestJS [149] |
| Packaging and hosting: system of record in Vietnam (DC-03, NFR-05, SC3); long-running streams and workers; availability (NFR-18) | Docker containers, hosted in Vietnam | A cloud region abroad, such as Singapore; serverless functions | A region abroad makes every account a cross-border transfer [99]; serverless functions add cold starts to the request path, need other services for streams and workers, and tie the platform to one provider's interfaces |
| Authentication: accounts and recovery (FR-01, FR-02), roles scoped to occupations (FR-41), protected sessions (NFR-17), identity data in Vietnam (DC-03) | The platform's own module: argon2id, a fifteen-minute JWT access token and a rotating refresh token sent as bearer tokens, and optional Google sign-in | Keycloak, self-hosted [186]; a managed service, such as Firebase Authentication [187] | Accounts stay in the platform's database in Vietnam, which a managed service would hold abroad; occupation-scoped authorisation lives in the application whichever service is used; Keycloak adds an identity server to run, upgrade, and secure |
| Validation: every input and every model output checked against a schema (NFR-17, FR-11), in browser, API, and worker (FR-15) | Zod 4.6 | class-validator [188]; JSON Schema with Ajv [189] | Plain TypeScript that runs anywhere, with types inferred from the schema and an export to JSON Schema for providers' structured output [190]; domain checks then confirm that every quotation occurs verbatim |
| Code organisation: one copy of *game-core* and the schemas; staff code out of the explorer's bundle (NFR-13) | Nx 23.1 monorepo | Separate repositories with a published shared package; pnpm workspaces alone | One repository builds and tests only what a change affects [158]; the two applications have separate entry points, and module-boundary tags that let Nx enforce the split are a planned step |

: Backend choices, with the alternatives considered and what decided.

**Decision: NestJS 11.1 on Node.js, in TypeScript.** Node.js serves I/O on an event loop, so a waiting request or open stream costs memory rather than a thread. NestJS modules and dependency injection give each bounded context its own module; guards enforce roles and occupation assignment; and BullMQ queues and server-sent events plug into its modules [149]. Dependency injection also binds the model port to the provider adapter named in configuration (DC-02, NFR-12) [150]. The server imports the same *game-core* package as the browser and recomputes every score from stored events. Models are called over HTTP and run nowhere in the process, so the request path needs no Python; the statistics for evaluating RP-1 and RP-2 run offline in Python scripts. Long computation, which would block an event loop, runs in worker processes.

**Decision: PostgreSQL, accessed through Prisma ORM 7.10.** Foreign keys, check constraints, partial unique indexes, and transactions enforce the cross-record rules in the database itself — "one active scenario per task" is a single partial index [151]. A transition and its log entry share one transaction, and a trigger refuses updates to an assembled draft in the prototype and to published releases in the design. Content is stored in *jsonb* columns [152], validated by *game-core*'s schemas on write and read. Thresholded statistics are SQL grouping, window functions, and materialised views. PostgreSQL is open source, offered by every cloud provider, and the most used database, at 55.6% [134]. Prisma generates a typed client from the schema and, from version 7, runs over the standard *pg* driver [153]; partial indexes, checks, and triggers, which Prisma does not express, live in SQL migrations and are tested against the database.

**Decision: Redis with BullMQ 6.3.** BullMQ provides persisted jobs, retries with exponential backoff, job priorities, per-queue rate limiting, and a set of failed jobs for re-run [154]. The prototype runs separate queues for shift turns, grading, generation, and e-mail; job priorities and per-provider limits belong to the target design. Redis's publish–subscribe carries results to every API replica. Every turn is committed to PostgreSQL before its job is queued, so the loss of Redis loses no recorded turn, although it can lose jobs and the recent events of the stream; the transactional outbox and reconciler of Section 5.3.1 close that gap. The session budget is metered from the costs recorded in PostgreSQL; an atomic counter in Redis is the target once several workers serve one session.

**Decision: Docker containers, hosted in Vietnam.** The API and the worker are two processes started from one codebase; the deployment design packages them as one image, run in either role with rolling deployment and health checks. The platform depends only on portable services — PostgreSQL, Redis, and S3-compatible storage — so moving host is a change of configuration. Decree 53/2022 required domestic online-service enterprises to store listed categories of user data in Vietnam, and from 1 July 2026 the Cybersecurity Law of 2025 and Decree 333/2026 carry that duty forward; whether they apply to a university project is to be confirmed (Section 4.1.4) [159][160][211][212]. The system of record runs on university infrastructure for the Stage 1 pilot and on a cloud provider in Vietnam from Stage 2 [161]; an international region such as Singapore would make every account a cross-border transfer [99]. Only de-identified text leaves the country, through the model gateway, and it is still treated as a cross-border transfer (Section 5.3.10). International providers adding capacity in Vietnam, such as the AWS Hanoi Local Zone, whose parent region in Singapore handles some control-plane operations [162], are reassessed with the legal office before Stage 2.

Security of the authentication module. Passwords are hashed with argon2id [155], the refresh token is opaque and rotates on use [156], and the module targets ASVS 5.0 level 2 [157], the security work that Keycloak would otherwise supply ready-made. What is implemented and what is required before Stage 1 is listed in Appendix 3.

### 5.2.3 AI algorithms, technologies, and models

The project does not design, train, or fine-tune a model. It composes existing language models, under rules and expert oversight, so that the problem of Section 4.2.2 is solved: occupational scenarios that stay faithful to expert content (RP-1) and free-text answers scored in agreement with experts (RP-2). The choices that shape that composition are compared here; how the selected parts work together is designed in Section 5.3.6, and how well they work is evaluated in Section 7.3.

Where AI works. AI is used at five steps, three while content is authored and two during play, and at each a person or a rule holds the decision. AI-1 interviews the domain expert to collect what a scenario seed needs, and the expert confirms the record. AI-2 turns that input into a structured game seed with the content administrator; the expert sets every scoring key and rubric anchor and approves the seed. AI-3 runs test playthroughs and picks the cases the expert must see; the expert rules on them and approves publication. AI-4 writes the lines of non-player characters during play within the turn the engine assigns; nobody decides at run time, because the engine decides who speaks and when, and rules check every line before it is shown. AI-5 grades each closed segment of a shift through yes-or-no questions answered with quotations, against the checklist the expert set, and the expert reviews flagged cases. The scoring model is never the narrating model (DC-01), and the five components are described in Appendix 3. A further use, the checker, answers yes-or-no questions about the explorer's words so that the engine can set narrative flags, such as whether the explorer promised a deadline (D-129); it uses the judges' mechanism and is designed with them in Section 5.3.6.

| Need | Selected | Alternatives considered | What decided |
|---|---|---|---|
| Holding generation to expert content: the narrator invents no occupational fact (RP-1, NFR-15), follows a revised seed at once (BR-14), and ties the platform to no provider (SC7) | A filtered view of the scene in the prompt, with structured output and rule checks | Retrieval over the expert material; fine-tuning a model on expert scenarios | Retrieval can miss a required fact; fine-tuning holds facts in weights without guaranteeing them, needs many expert-written scenarios that do not yet exist, and must be retrained whenever a seed changes [120][121] |
| Scoring written work: agreement with experts without reference answers (RP-2, NFR-14); independence from the narrator (DC-01); a signal of which cases experts review (AI-3) | A panel of three judges from three model families, combined by the median | One strong judge; a fine-tuned scoring model [125] | One judge leaves its family's biases unchecked [128], and its confidence separates right from wrong only weakly [117]; a fine-tuned scorer needs large expert-scored sets that do not exist. The panel's disagreements flag cases for review, at the cost of three calls in parallel |
| Checking text while the explorer waits: every line checked before display (NFR-15), within the five seconds of NFR-01 | Deterministic rules at run time; a model of another family reviews the logs afterwards | A guard model on every turn [199]; prompt instructions only | Rules catch invented names and numbers, the failures that matter most to fidelity, in milliseconds and with one rule set in *game-core*; tone and plausibility, which rules cannot judge, go to a review that does not delay the explorer. A text that fails is regenerated a bounded number of times and then handled as a model failure (Section 5.3.6) |
| Well-formed output: a judgment answers each question with evidence, and a narration carries its lines with speaker and expression | The provider's schema-constrained mode where it exists, strict on the judges' providers and on Qwen outside its Singapore region [200], JSON mode elsewhere [201]; every output validated against the same schema, retried within its policy, then failed over | Repair by a second model; tool (function) calling | A repairing model can change a judgment's level, the very error the evaluation must not hide, so a failed output is discarded, never edited |
| Reaching providers: replaced by configuration (DC-02, NFR-12), judge families kept apart (DC-01), personal data on no path it does not need (SC3) | The project's own adapter layer with the OpenAI-compatible format; the judges through OpenRouter [192], restricted to endpoints with zero data retention (D-131) | Each provider's SDK in domain code; a LiteLLM proxy [191]; a chain-composition framework such as LangChain [197] | Most candidates accept the common format, so a provider changes by configuration, and the registry in the gateway keeps families apart; LangChain hides the per-call token counts and steps that the cost ledger and the evaluation depend on |
| Offline evaluation: repeated runs, ordinal agreement, every judgment reviewable (Section 7.3) | The project's batch regrading command for the pilots; Inspect AI [129] proposed for the evaluation with independent labels | promptfoo [198]; scripts written from scratch | The batch command replays recorded shifts through the product's own judge module and exports every judgment; Inspect AI adds repeated runs, several graders, a median reducer, and a log viewer. The cited science is in the method, rubric-based scoring with reasoning before the score [58] and panels of judges [74] |

: AI choices, with the alternatives considered and what decided.

**Decision: a filtered view of the scene in the prompt, with structured output and rule checks.** For each turn the engine builds the view the narrator needs: the situation, the cards of the characters present, filtered to what each of them knows, the recent turns, and the hook it assigns. Rubric, checklist, keys, and events not yet reached are left out (D-130), so the narrator cannot reveal them. The view fits in the context of every candidate model, so retrieval adds a way to miss a fact without saving anything that matters, and fine-tuning needs expert-scored data the project does not have. When the source fits in the prompt, long-context prompting outperformed retrieval on average [121]; holding authored structure outside free generation is the established approach in interactive narrative [120].

**Decision: a panel of three judges from three model families, scored by the median.** The panel costs three calls, but it removes the need to know the best judge in advance, keeps the generator's family out of scoring, and its disagreements tell the expert which cases to review. The median is used rather than the mean or a majority vote because levels are ordinal: the median of three levels is always a level of the scale, it is unaffected by one outlying judge, and it is defined when all three judges differ, where a majority vote is not. A five-judge vote matched the best single judge, with a Pearson correlation with humans of 0.627 against 0.623 [123]; the design therefore does not claim that a panel is more accurate than the best judge, only that it reaches that judge's level without knowing in advance which judge it is.

Models. Four model families are needed: one for the narrator and three for the judging panel, each different from the others (DC-01). The criteria are Vietnamese capability (NFR-08), price (NFR-11), schema-constrained output, knowledge of IT work, and response time from Vietnam; the last two have no public benchmark for the pilot roles and are measured in Section 7.3. The table gives Vietnamese scores from the SEA-HELM leaderboard as updated on 24 November 2026 [132] and list prices read on 8 and 9 October 2026 for the narrator candidates and on 3 December 2026 for the judge candidates [133]; where a candidate is not on the leaderboard, the score shown is that of the closest listed model of the same family, under that model's name.

| Role | Candidates (USD per million tokens, input / output) | SEA-HELM Vietnamese | Schema-constrained output |
|---|---|---|---|
| Judge, Anthropic | claude-haiku-5.5 (0.10 / 0.50); claude-sonnet-5.5 (2 / 10); claude-opus-5.5 (4 / 20) | Haiku 4.5: 62.9; Sonnet 5: 76.8; Opus 4.8: 78.8 (earlier models) | Adapted JSON schema [195], through OpenRouter |
| Judge, OpenAI | gpt-6-luna (0.10 / 0.50); gpt-6.2-sol (2 / 10); gpt-6.2-astra (8 / 40) | GPT 5.6 Luna: 76.1; GPT 6.1 Sol: 80.2; GPT 6 Astra: 80.7 (earlier models) | Strict schema |
| Judge, Google | gemini-3.5-flash-lite (0.30 / 2.50); gemini-4-neon (3 / 15); gemini-4-carbon (4 / 20) | Gemini 3.1 Flash Lite: 77.3; gemini-3.8-flash: 80.7 (replaced by gemini-4-carbon, which has no score yet) | Response schema; unsupported parameters ignored [196] |
| Narrator | qwen3.8-flash (0.15 / 0.47); deepseek-flash (0.30 / 1.20) | Qwen 3.8 Flash Next: 77.8; DeepSeek V4 Flash: 73.2 | Qwen: strict schema except in the Singapore region [200]; DeepSeek: valid JSON only, occasionally empty [201] |

: Candidate models, with list prices, Vietnamese benchmark scores, and structured-output support. The three judge models of each family are its cheaper, middle, and stronger tiers (Section 7.3.2).

**Decision: judges from the Anthropic, OpenAI, and Google families; qwen3.8-flash as the provisional narrator.** Scoring is the role whose accuracy the project must demonstrate (RP-2), so the three families with the highest Vietnamese scores judge; the narrator writes short lines held by the rules above, so it comes from a fourth, cheaper family; qwen3.8-flash is preferred to deepseek-flash for its higher Vietnamese score (77.8 against 73.2), its lower price, and its strict schema output. Within each judge family, the tier is chosen by the test of Section 7.3: the cheapest configuration that passes the primary measures is kept, and the adjacent tier of the same family is its failover. The narrator is called directly and, as its first failover, through OpenRouter; deepseek-flash is configured as a further failover but admitted only when explicitly permitted, because its provider's terms do not state that API data is not used for training. The cost of these choices, and the AI budget of a shift, are given in Section 5.3.6. The data terms of every provider, no training on submitted data and limited retention (NFR-05), are confirmed in writing before any explorer's text is sent.

Routing service for the judges. The project first rejected a routing service because it adds a party that handles the data abroad (D-100). Zero retention at both the router and the endpoint, with data collection refused and fallback to other endpoints disabled, is the condition on which it was accepted for the judges (D-131): one key then serves all three families, and Claude receives a schema adapted to Anthropic's constraints [195], whose compatibility layer is not meant for production; Google's layer ignores unsupported parameters [196]. The call is still treated as a cross-border transfer (Section 5.3.10). The narrator calls its provider directly where it can. A local model served through Ollama or vLLM would speak the same interface [193][194]; it remains an idea (Section 5.3.6).

Whether a language-model judge is reliable enough has only a conditional answer in the published evidence, none of which concerns Vietnamese or role-play; this is why each family is tested at three tiers and agreement with experts is measured (Section 7.3). The evidence, and the design items that await the game design, are in Appendix 3.

AI-native character. The definition adopted is that a system is AI-native when AI is constitutive of its core loop, so that removing the AI makes the central activity collapse or change fundamentally [130], and when AI is a natural part of design, deployment, operation, and maintenance rather than a component added to a system built without it [131]. The test is therefore applied to JobQuest's core loop, the cycle an explorer repeats at every node of a shift.

| Step of the core loop | What does it | If no model is available |
|---|---|---|
| 1. The situation is presented: the node, the clock, and the tools | Engine; canon content shown verbatim | Unchanged |
| 2. The explorer acts: writes, chooses, or works in a tool | Explorer | Unchanged |
| 3. The work answers back: colleagues reply to what the explorer actually did, raise a question only when a character has a natural reason to ask it, and the story follows the flags the checker reads from the explorer's words | AI-4 and the checker, held by rules | The step cannot take place, and no pre-written text stands in for it: the run pauses at this turn with every turn kept, and resumes when a model returns (D-92) |
| 4. The behaviour in each segment is assessed against the expert's checklist | AI-5 panel; closed choices by the expert's option profile | Closed choices are still scored from the expert's profile; written work is stored and waits ungraded until a judge is available. Keyword matching is not used in its place (Section 7.3.3) |
| 5. The summary names the behaviours observed, with quotations, and credit moves the explorer on | Built from AI-5's output; credit by *game-core* | The summary shows grading as pending; feedback and credit follow when the grades of step 4 arrive |

: The core loop of a shift, and what happens at each step when no model is available.

Removing AI leaves steps 1 and 2, the parts any quiz has; steps 3 to 5, which make the shift a performed task rather than a questionnaire, stop, so JobQuest meets the first part of the definition. A version without AI could be built, with a fixed script for step 3 and keyword matching for step 4, but it would turn the shift into a branching questionnaire and reward keyword stuffing rather than behaviour (Section 7.3.3); JobQuest does not provide it. It meets the second because AI also works outside the loop: it collects expert knowledge and drafts seeds (AI-1, AI-2), finds the cases an expert must see (AI-3), and reviews logs in operation. For the same reason there is no path without AI: a failed model is replaced by another model of the same role (DC-02), and when none is available the run pauses as in step 3 (NFR-04).

## 5.3 Design

### 5.3.1 System Architecture

The architecture is derived from the requirements, not from the prototype. The prototype shows that the technologies of Section 5.2 work for this system and contributes several mechanisms; where it falls short, the gap is listed at the end of this section. The section presents the drivers and the architectural decision they lead to; the actors and external systems; the components and their interfaces; how the system runs, through the turn of a shift; how it is deployed and scaled; and evidence that it meets the use cases and non-functional requirements.

Architectural drivers. Eight properties of the requirements determine the structure. They are numbered AR-1 to AR-8, to keep them apart from the data requirements DR-01 to DR-19.

| ID | Driver | Source | Architectural consequence |
|---|---|---|---|
| AR-1 | Model calls lie on the explorer's critical path, take seconds, and fail independently of the platform | NFR-01, NFR-02, NFR-04; Perform scenario (UC-E11), exceptions at steps 5 and 10 | No model is called inside the request that submits a turn. The turn is stored first; model work runs as a queued job whose result is pushed to the client |
| AR-2 | Scores have consequences: credit unlocks levels and occupations | BR-02, BR-03, BR-11; FR-08, FR-15 | The server is the authority over every score; the client computes only provisional feedback, with the same rules |
| AR-3 | Every judgment must be reconstructable, for the explorer, the expert, and the research | FR-28, NFR-14, NFR-16; DR-05, DR-07 | A run is an append-only sequence of events; model outputs enter it as recorded events with provenance and are never recomputed |
| AR-4 | Content is governed data with a lifecycle | NFR-10, NFR-15, NFR-16; BR-05, BR-13 to BR-16; FR-21 to FR-38 | Content lives in versioned releases written by one lifecycle module; a published release is immutable; code interprets content but never contains it |
| AR-5 | Personal data has a legal boundary | NFR-05, NFR-17, DC-03 | The system of record is hosted in Vietnam; one path leads to model providers, through de-identification |
| AR-6 | Models are replaceable, separated by role, and cost-bounded | DC-01, DC-02, NFR-11, NFR-12 | Domain code depends on a model port; providers are adapters chosen by configuration; a ledger meters every call against a per-session ceiling |
| AR-7 | Two client populations differ in device, network, and privilege | NFR-08, NFR-13, NFR-19; FR-21 to FR-43 | Two frontend applications on one origin: a light explorer application and a staff application downloaded only by staff |
| AR-8 | Growth from pilot to national resource on grant funding | Section 4.1.5; NFR-11, NFR-18 | One deployable codebase at first; model-facing work scales separately; no stage requires re-architecture |

: Architectural drivers and their consequences.

Architectural style. The drivers call for a design in which nothing slow or fallible sits inside a request, the server owns every score, a run can be replayed, and the model-facing work can grow on its own.

**Decision: a modular monolith with asynchronous workers.** One codebase is deployed as API processes, which answer requests, and worker processes, which run queued jobs. Modules follow the use case groups of Section 5.1.2 and communicate only through public interfaces, so any could later be extracted; the one part that must scale independently, model-facing work, is already separated by the worker tier, following the practice of extracting services only once a boundary has proved itself [163]. Inside, model providers, the database, and email are reached through ports with replaceable adapters [150], which meets DC-02; and runs are event-sourced [164], their state being the fold of their events through *game-core*. Four alternatives were rejected, each for a specific requirement.

| Alternative | Requirement it fails | Why |
|---|---|---|
| Scoring in the browser | BR-02, FR-11, NFR-05, DC-01 | A model cannot be called from the browser without exposing provider credentials, and the answer would bypass de-identification; a browser-computed score can be altered, voiding competence-gated unlocking |
| Calling the model inside the submitting request | NFR-03, NFR-04, NFR-13 | A provider failure mid-request loses an unstored answer, and a request held open for eight seconds is the first to break on a weak mobile connection |
| Microservices | NFR-03, NFR-16 | A turn with its consequences, or a release with its log, would span services and need distributed transactions; three people would operate several deployables for no requirement |
| Serverless functions on the request path | NFR-01 | Cold starts add latency to the step whose 95th percentile NFR-01 bounds |

: Architectural alternatives and the requirements they fail.

Actors and external environment. The four actors of Section 4.2.1 use the system through a browser. Four external services sit outside the system boundary: model providers abroad (a narrator of one family, judges of three other families, and an image model); Google, as an optional identity provider; an email delivery service; and the occupational data sources O\*NET and ESCO, imported periodically.

Component view. The figure below shows the components and the interfaces between them in UML notation: a ball is an interface a component provides, a socket one it requires. The API and Worker subsystems are the same codebase running different processes; they never call each other directly but communicate through the job queue and publish–subscribe channel in Redis. The dashed component, a local language model server behind the same adapter interface as the providers, is an idea only: it would serve as a fallback inside Vietnam when every provider fails (Section 5.3.6), it is not implemented, and building it is outside the scope of the project.

![Component diagram of JobQuest. Each line joins the component that requires an interface (socket) to the component that provides it (ball). Dashed: an idea that is not implemented.](latex/figures/jobquest_component_diagram.png){width=0.82}

Each component is described in Appendix 3: its responsibility, the requirements it serves, its state in the prototype, and the NestJS modules of Section 5.3.4 that realise it. Appendix 2 also gives an overview of the whole system as deployed, with the numbered path of one written answer across the boundary of DC-03.

The turn of a shift. A turn in Perform scenario tests the architecture hardest, because it involves the explorer, the authority over scores, the models, and the failure of any of them. In a shift the engine decides what happens: whose turn it is, which node falls due, and whether a character may ask a question. AI writes the characters' lines and answers yes-or-no questions about what the explorer did, and the judges grade each segment after it closes. The figure below shows the sequence (SD-10); the activity flow of the earlier prototype, in which each free-text answer was graded and then followed up, is kept as SD-01 in Appendix 2 for reference.

![Sequence of one turn of a shift (SD-10): idempotent submission, asynchronous narration and judgement, and segment grading.](latex/figures/SD-10_Explorer_ShiftTurn.png){width=0.8}

1. Submission: the explorer application sends the turn with an identifier it generates. Play locks the run and appends the turn to its event log in one transaction; a turn whose identifier is already recorded returns the recorded acknowledgement or result and appends nothing (NFR-03, NFR-13). A turn the engine resolves alone is answered at once; otherwise a turn job is queued after the commit and the reply says the turn is saved, with progress shown at once and a status line after two seconds (NFR-01).
2. Narration and checks: a worker folds the run's events through *game-core* to find what the engine is waiting for. For a pending yes-or-no question, the checker answers on de-identified text, quoting the explorer, and the engine sets the narrative flag, which only switches on (D-129). For lines, the narrator receives a filtered view of the scene, never the checklist or the scoring keys, and returns the beats for the turn the engine assigned (D-130). Each output passes rule checks and is stored as an event with its model, prompt version, cost, and latency, then reaches the explorer through Redis and the event stream.
3. Segment grading: a node's segment closes with the node, and the segments of the free phase and of the review close with the shift. The grading job is written in the same transaction as the closing event. Three judges of three families answer the yes-or-no questions of the segment's checklist, each yes backed by a quotation of the explorer or the identifier of an action (AI-5); a yes whose evidence cannot be verified counts as no, code computes the level of each sub-item, and the three judges are combined (FR-11, NFR-17). Grading runs behind the play and never blocks a turn (NFR-02); each judge's answers, the combined levels, the flags, and the cost are stored (DR-07).
4. Summary: after the closing node, or after "Looking back on the shift" when questions were left for it, the summary opens at once and shows grading as pending until every segment is settled, then the result, the quoted evidence with feedback, and the guidance as separate parts (FR-14). A segment that could not be graded is shown as not available, never as zero.
5. Failure: a narration that fails the rules is regenerated up to twice and then requested from another model of the role; a malformed answer of the checker is asked for once more and then requested from the next model (D-108). There is no default text (D-92): if no model passes, the run records a pause with every turn kept, the explorer is told within ten seconds (NFR-04), and play resumes once a model is available; pages that do not use AI stay available. Grading fails separately and never pauses play: a judge fails over to the other tier of its family, so that the panel keeps three families (DC-01); from the third attempt two judges are combined by the lower level (D-132), and with fewer than two the segment stays pending until its attempts are used.
6. Recovery: a turn is committed before any job is queued, so a lost job never loses a turn, though it can leave the run waiting. A transactional outbox, in which a relay publishes every recorded job [165], and a reconciler that re-queues work left without a result after the loss of Redis close that gap. Resuming after an interruption folds the stored events and returns the state at the last recorded position on any device.


Latency budget. Under the Lighthouse mobile profile [137], the platform's own share of a turn that needs AI is about 0.4 s: the round trips to submit the turn and push the result, the transaction, the queue, and the checks. That leaves about 4.6 s of NFR-01's five seconds for the model that writes the lines, or for the checker followed by the narrator when a turn needs both; this is the budget against which Section 7.3 measures candidate models. Grading is not on the explorer's path: NFR-02 allows eight seconds from the close of a segment to its judgement, about 7.6 s of it for the slowest judge of the panel. Trial calls to the narrator took 1.2 to 4.3 s, and the first call writing four beats exceeded its limit of 4.5 s, so the margin is narrow. Generated text is not streamed token by token, because it must pass the rule checks before display.

Deployment. The deployment diagram below follows UML notation: nodes are three-dimensional boxes, the artifacts deployed on them are documents inside, and each communication path is labelled with its protocol. Both applications are static bundles served by a content delivery network that holds no personal data. Inside one cloud region in Vietnam, a web application firewall and load balancer terminate TLS and spread requests over API pods in two zones. API and worker pods run the same container image in two roles; both are stateless, so capacity grows by adding pods, API pods on CPU and open streams and worker pods on queue length. PostgreSQL runs as a primary with a synchronous standby in the other zone and a read replica for analytics; Redis runs as a primary with a replica. The model gateway reaches the providers abroad only through an egress proxy that admits allowlisted endpoints; backups are copied to a second region in Vietnam; and an observability node receives metrics, logs, and traces over OpenTelemetry (OTLP), so that queue length, latency per provider, and cost per session are watched in one place. This is the target deployment. At Stage 1 the same nodes run on one university server under Docker Compose, with one API and one worker; the prototype runs on one machine, without the egress proxy or the observability node. The dashed node, a local language model server inside the region that the worker would call when every provider fails, is an idea only and outside the scope of the project.

![UML deployment diagram of JobQuest at Stages 3 and 4: devices, nodes, and execution environments, the artifacts deployed on each, and the protocol of each communication path. Dashed: an idea that is not implemented.](latex/figures/jobquest_deployment.png){landscape}

Infrastructure and scalability. JobQuest's binding constraint is the model tier, not the web or database tier. A scenario is designed to last ten to fifteen minutes of real time, and an active explorer sends a request every five to ten seconds. The model-tier estimate of Appendix 3 was made for the activity flow, at about thirteen model calls per scenario; grading the sample shift alone takes fifteen, five segments by three judges, before any narration or check, so those figures are a lower bound until the pilot measures the calls of a shift. For Stage 4 the reference is the 1.12 million students enrolled in grade 12 who registered for the 2025 graduation examination [167]: if a fifth of a cohort plays half an hour a week over a ten-week guidance season, concentrated in about twenty peak hours, peak concurrency is about five thousand. Appendix 3 gives the assumed users, request rates, topology, and load of each stage, the sizing arithmetic, and the targets for reliability and operations. In short: the tiers that process requests are stateless, fast and slow work are separated by a queue, the model tier is isolated and limited on its own, and availability of 99.5% to 99.9% a month is proposed (NFR-18).

Realisation of the use cases and of the non-functional requirements. Appendix 3 maps each group of use cases of Section 5.1.2 to the components that realise it and the mechanism it relies on. It also gives, for each non-functional requirement and design constraint, the mechanism that realises it, the components involved, and whether the prototype already has it; that table underlies the verifications listed in Section 4.4.2.

From the prototype to the target. The prototype already has the core of the architecture: rules in a framework-free *game-core* shared by client and server; the server as score authority; runs as event logs; turn-by-turn submission with idempotent turn identifiers in the shift flow; a worker process with queues, an event stream, and a model gateway with a cost ledger; four roles, with staff scoped by occupation; and a staff application that covers authoring and review up to the assembled draft. What remains falls into five changes. Content is still loaded by a seed script for explorers, and play-test, publication, import, and monitoring are to be built in the staff application. The two earlier play flows, one submitting a whole run at the end and one submitting answer by answer, are to be retired in favour of the shift flow. The transactional outbox, the reconciler, and an atomic cost reservation are to be added. The 3D view of the Galaxy Map is to be built beside the present 2D view. The deployment of Stages 3 and 4 is to replace the single machine. Smaller differences of the prototype within the turn of a shift are listed in Appendix 3. Each change extends a prototype component along a boundary it already has; none discards one.

### 5.3.2 Sitemap Design

The two applications of Section 5.3.1 have one sitemap each. A box is a screen and lists its main elements; a solid arrow is navigation the user chooses, and a dashed arrow, labelled with its condition, is a screen the system leads to after an action.

Explorer application. A visitor reaches sign-in from the landing page, which also carries the AI disclosure; the interface is in Vietnamese only (D-96). After signing in, the visitor arrives at the Galaxy Map, the home screen. From there the explorer can take the Get-to-know-me quiz or skip it, the result showing the RIASEC profile and where to start exploring (FR-03, FR-04); open an occupation profile with its downsides, salary, career path, and ratings (FR-05, FR-17); open their profile, with the private record (FR-18) and account settings (FR-02); or send app feedback (FR-20). An occupation leads to level selection and enrolment (FR-06 to FR-08), then to the Island Map of the level with its main quests, side quests, and suggested tasks. A main quest passes through the introduction of the shift (FR-09) to the shift player, with the workspace and clock, the simulated tools, conversations with characters, hints, and the flag for wrong content (FR-10 to FR-13); it continues to "Looking back on the shift" and ends on the shift summary with result, quoted evidence, and guidance (FR-14). Rating an occupation opens only once all its levels are completed (FR-19).

![Sitemap of the explorer application (SITE-01).](latex/figures/SITE-01_ExplorerApp.png){width=0.78}

Staff application. One sign-in screen leads to three portals, one per staff actor; the content administrator and the domain expert work only on the occupations they are assigned to (FR-40). The content administrator's portal covers scenario slots and assignment, the catalogue and reference-data import, review criteria, the occupation monitor, presentation and assets, and publication (FR-30 to FR-39); the domain expert's covers authoring, review, play-test, revalidation, the occupation profile, and grading reliability (FR-21 to FR-29); and the system administrator's covers accounts, staffing, AI model settings, the operations monitor, and app feedback (FR-20, FR-40 to FR-43). Dashed arrows trace a scenario between the portals along SM-01. The sitemaps of the staff application (SITE-02 to SITE-04) are in Appendix 2, with a description of each portal.

### 5.3.3 Sequence Diagrams

The sequence diagrams SD-01 to SD-12 show how the components of Section 5.3.1 cooperate in the main flow of each actor. Lifelines are the actors, the two applications, the modules, the data stores, and the external services; a solid arrow is a call and a dashed arrow a reply or a pushed event. All diagrams follow the conventions of SD-10, the turn of a shift, printed in Section 5.3.1: a request is stored in PostgreSQL before slow work is queued in Redis, so the reply comes at once; AI orchestration takes model work from the queue and reaches the providers only through the model gateway; results are pushed to the open application through Redis and the result stream, with periodic re-reading only as a safeguard; and each state change of a scenario is written with its log entry, following SM-01. The other eleven diagrams are in Appendix 2, each preceded by its full description; what each establishes is summarised below. SD-01 and SD-02 describe the activity flow of the earlier prototype and are kept as its history; SD-03 and SD-05 predate later decisions and wait for redrawing (open issue A28).

- Access the platform (SD-04): sign-in with a password, with Google, whose token the server verifies, or by registration; wrong details or a disabled account end the flow, and the reply decides between the quiz and the Galaxy Map (FR-01, FR-41).
- Get-to-know-me quiz (SD-03): the RIASEC profile and where to start are computed without any model call (FR-03, FR-04).
- Finish a scenario (SD-02, activity flow): scores are totalled and credit capped, and the next level is unlocked or practice suggested, before the summary is shown (FR-08, FR-14, FR-15).
- Generate scenario content (SD-05): the content administrator opens a scenario and assigns its author and reviewer; generation runs as a queued job through the gateway, every revision is kept, and the scenario can be submitted only after the automatic checks pass (FR-22 to FR-24, FR-33, FR-34).
- Review a scenario (SD-06): only the assigned reviewer, never the author, decides, and only after answering every criterion; the decision changes the state along SM-01 and is sent to the author (FR-25, FR-32).
- Gamify and play-test (SD-07): AI suggests a presentation within the task types the author allowed, missing assets are generated and checked, and the author play-tests the draft game in a session excluded from statistics (FR-26, FR-35, FR-36).
- Publish a scenario (SD-08): only a ready scenario is published, as an immutable, versioned release that explorers load through the content delivery network (FR-09, FR-37).
- Import reference data (SD-09): uploaded O\*NET and ESCO files are matched in a queued job, and the content administrator fixes or skips each unmatched record before adapting the data (FR-31).
- Rate an occupation and send app feedback (SD-11): rating opens only once every level is completed, and an aggregate is withheld while too few explorers have rated (FR-19, FR-20, NFR-06).
- Monitor operation and re-run a failed job (SD-12, designed and not built): usage, cost per session, and failed AI jobs are summarised, and a failed job is re-queued with the administrator recorded (FR-43, NFR-04, NFR-11).

### 5.3.4 Class Diagrams

The class diagrams describe how the NestJS modules of Section 5.3.1 are built: controllers, services, queue processors, guards, ports, and the data transfer objects of the interface of Section 5.3.7. They are not drawn by hand. A script in the report's `design/compact` folder generates them as PlantUML from one description of the modules and their routes, so a change is made at the source and the diagrams are regenerated. What the system stores is not repeated as classes: the entities, attributes, and relationships are those of the entity–relationship diagram of Section 5.3.5, which is the only model of the data.

Module structure. The platform has 19 NestJS modules. The figure shows which module imports which; an arrow points from the importing module to the imported one, and a global module needs no arrow. The API and worker processes load the same modules, and the label of each module in the figure says which processes run it. Modules that serve staff routes also import the identity module for the guard that checks occupation assignment (FR-40), and those arrows are left out for legibility.

![Module map (CL-00): the 19 NestJS modules, the processes that run them, and their imports.](latex/figures/CL-00_ModuleMap.png)

Each module is the only writer of the tables it owns. The table in Appendix 3 gives, for each of the 19 modules, the processes that run it, the tables it writes, and the number of its routes. Each table has exactly one owning module.

Eight module diagrams, CL-01 to CL-08, show the classes inside the modules: CL-01 identity and users, CL-02 catalogue and import, CL-03 scenario authoring and lifecycle, CL-04 review and publishing, CL-05 career and life, CL-06 play, assessment, and quality, CL-07 AI, feedback, and monitoring, and CL-08 the shared platform modules. Only the module map is printed here. The eight module diagrams are in Appendix 2, and the PlantUML sources are in the report's `plantuml/class` folder and their generators in `design/compact`. In the module diagrams an association is constructor injection, a dashed arrow labelled «write» marks a table the module owns, a dashed arrow with a hollow head is a realization (a model port, a guard), and a dashed arrow from a controller to data transfer objects shows the types of its routes. The generator refuses a design in which two routes share a method and path, a type in a route signature is undefined, a dependency is not provided, an import is unused or circular, an entity has no owner, or a module writes a table it does not own.

Correspondence with the sequence diagrams. Appendix 3 gives the entry method and the main chain of methods behind each sequence diagram; messages that have no method yet are listed under the open points below.

Design points still open. Drawing the module classes and the entity–relationship diagram from the game design research exposed places where the requirements of Chapter 4 and the sequence diagrams of Section 5.3.3 still describe the earlier design: among them FR-22, FR-33, FR-35, DR-04, and DR-12, and messages of SD-01, SD-02, SD-03, SD-05, SD-11, and SD-12 that have no method. This report does not change them; they are listed in Appendix 3 and wait for a decision of the team (open issues A28 and A29).

### 5.3.5 Database Design

The operational database is PostgreSQL, the system of record of Section 5.3.1. Redis and the object store hold nothing that cannot be rebuilt from it. The data model is one entity–relationship model, kept as a single source file and printed as six groups of views, ERD-01 to ERD-06, each split into two to five small diagrams (twenty-four in all), drawn from the data requirements of Section 4.4.3 and the game design research. It has 113 entities, 236 relationships, and 27 derived attributes, in twelve groups, A to L. Scenario content is modelled at authoring time as entities (group E: facts, nodes, options, reference answers), and publication copies the approved content into one immutable entity, `SCENARIO_RELEASE`, whose `content` attribute is what explorers play. A weak entity is drawn with its owner, so a run event, which has meaning only inside its run, is identified by the run and its sequence number.

The full model is too large to read on one page, so it is split into six views by group, and each view into diagrams of at most eight entities, named ERD-01a, ERD-01b, and so on (the letter follows the order of the diagrams in the group). Each entity is drawn with all its attributes in one view only; in the others it appears as a stub with its key attributes. Each relationship is drawn once, in the view of the group that declares it. The views are generated from the single source file of the model by `design/compact/gen_erd.py`, and that file stays the source of truth. ERD-06c, with the runs on which the shift is played and graded, is printed here; the other twenty-three diagrams, ERD-03a with the scenario among them, are in Appendix 2.


![Entity–relationship diagram ERD-06c: Runs.](latex/figures/ERD-06c_Runs.png){width=0.8}


The table below gives each group and the view that shows it.

| Group | Subject | Main entities | Entities | Data requirements | View |
|---|---|---|---|---|---|
| A | Identity and assignment | `USER_ACCOUNT` with subclasses `EXPLORER` and `STAFF_MEMBER`, `USER_IDENTITY`, `AUTH_SESSION`, `AUDIT_LOG` | 7 | DR-16 | ERD-01a |
| B | Catalogue, occupation profile, work environments | `OCCUPATION_GROUP`, `OCCUPATION`, `OCCUPATION_LEVEL`, `LEVEL_TASK`, `COMPANY` | 11 | DR-01, DR-03, DR-15 | ERD-02a, ERD-02b, ERD-02c |
| C | Reference data, soft skills, keywords, grading library | `IMPORT_BATCH`, `ONET_OCCUPATION`, `ESCO_SKILL_GROUP`, `KEYWORD`, `SOFT_SKILL_GROUP` | 10 | DR-01, DR-02 | ERD-02d, ERD-02e |
| D | Level pack | `LEVEL_PACK`, `RESIDENT_SLOT` | 2 | DR-04 | ERD-03b |
| E | Scenario content | `SCENARIO`, `FACT`, `NODE`, `OPTION`, `REFERENCE_ANSWER` | 14 | DR-04, DR-09 | ERD-03a, ERD-03b, ERD-03c, ERD-03d, ERD-03e |
| F | AI drafting, review, presentation, play-test, release | `GENERATION_RUN`, `REVIEW`, `CRITERIA_VERSION`, `SCENARIO_BUILD`, `SCENARIO_RELEASE`, `LIFECYCLE_LOG` | 18 | DR-05, DR-13, DR-14, DR-19 | ERD-04a, ERD-04b, ERD-04c |
| G | Tarot NPCs, side quests, character assets | `NPC_CARD`, `NPC_CHAPTER`, `SIDE_ACTIVITY` | 6 | DR-04 | ERD-05a, ERD-05b |
| H | Explorer profile | `GTKM_ATTEMPT`, `EXPLORER_GOAL`, `ACHIEVEMENT`, `SUGGESTION_EVENT` | 10 | DR-12 | ERD-06a, ERD-06b |
| I | Progression | `LEVEL_ENROLMENT`, `SCENARIO_BEST` | 2 | DR-06 | ERD-06b |
| J | Runs and grading | `SCENARIO_RUN`, `RUN_EVENT`, `ASSESSMENT`, `JUDGE_RESULT`, `FEEDBACK_NOTE`, `CONTENT_FLAG` | 10 | DR-06, DR-07, DR-11 | ERD-06c, ERD-06d |
| K | Economy, health, calendar, NPC relationship | `XU_TRANSACTION`, `SHOP_ITEM`, `HEALTH_CHANGE`, `GAP`, `LIFE_MILESTONE` | 10 | D-133 | ERD-05c, ERD-05d |
| L | Grading quality, feedback, AI operations | `BLIND_RATING`, `OCCUPATION_RATING`, `APP_FEEDBACK`, `PROMPT_TEMPLATE`, `MODEL_CONFIG`, `AI_JOB`, `MODEL_CALL`, `PLATFORM_SETTING` | 13 | DR-08, DR-10, DR-17, DR-18 | ERD-01a, ERD-01b, ERD-01c |

: Groups of the entity–relationship diagram, their entities, and the data requirements they serve.

Group K has no functional requirement in Section 4.4.1; it follows decision D-133 and the later decisions on pay, health, buffs, and replay, and its tests are traced to them (Section 5.3.9). Its entity `LIFE_MILESTONE` predates D-136, which turned life milestones into achievements, and is among the entries awaiting a decision (A28). DR-03 asks for adjacency between occupations; the model keeps only the similarity of each pair of occupations (`SIMILAR_TO`), and the decision whether an explorer may enter a neighbouring occupation is computed per explorer from the keywords and soft-skill tiers they have reached (D-122, D-124), so no fixed adjacency table is drawn (open issue A27).

Every entity, attribute, and relationship is explained in the data dictionary kept beside the source file (`plantuml/erd/DATA_DICTIONARY.md`), which also gives the meaning of the derived attributes and the entries still waiting for a decision. The three measures behind the occupation suggestions of the profile (D-111, D-112), which are computed rather than stored, are explained in Appendix 3.

Properties the schema must keep. Most are enforced by constraints and transactions rather than by the diagram, and each has a test in Section 5.3.9.

- A run is an append-only list of events. `RUN_EVENT` carries its model, prompt version, cost, and latency as provenance, and the state of a run is the fold of its events (DR-06, DR-07).
- Balance is the sum of the ledger `XU_TRANSACTION`, which is only appended to; the explorer's `balance` is derived from it and never stored as the authority.
- Every change of state in SM-01 writes a `LIFECYCLE_LOG` row in the same transaction; a release is never updated after publication (NFR-16).
- Each occupation has exactly one content administrator and at least one domain expert, and a Google identity links to one account (DR-16); each review links to the `CRITERIA_VERSION` it used (DR-19).
- Every model call goes through the model gateway and appears in `MODEL_CALL` with the check result of its output (NFR-11, DR-10).
- The `status` of `SCENARIO_RUN`, `ASSESSMENT`, and `AI_JOB` takes only the states of SM-02 (Section 5.1.3), and the status of `SCENARIO` only those of SM-01.
- The 27 derived attributes can be recomputed from source data; the data dictionary lists them by entity, and each has a def–use test (Section 5.3.9).

Personal data lies in groups A, H, I, J, K, and L (accounts, quiz answers, runs, economy, ratings, and feedback). Deleting an account removes the explorer's rows by cascade and clears the personal fields of the account, and rows authored by staff are kept (NFR-05, Section 5.3.10). Only de-identified text of runs is sent to a model provider.

Some entities are drawn from research that is still marked as a draft or as to be decided, and the turn identifier of SD-10 has no attribute of `RUN_EVENT` yet; these entries, with the two readings of the cardinality labels that need confirming, are listed in Appendix 3 and in items A28 and A29 of the open issues.

### 5.3.6 AI Model Design

JobQuest does not design, train, or fine-tune a model (Section 5.2.3); it reuses existing language models, which are named here and not redesigned. This section therefore presents the AI from the system's point of view first, showing where the models sit in the processing of the system with their inputs and outputs, and then the details of each component: the principles, the contracts, scoring and edge cases, call configuration and prompts, failure, cost, and time, privacy and safety, and the feedback loop with the functions deferred. Each part states what is implemented, what is designed, and what is an estimate still to be measured in Section 7.3.

Where AI sits in the system. Figure AI-00 is the flowchart of JobQuest from the system's point of view, with every AI component in its place. It has three parts. In authoring, the input is a scenario opened for a task together with the expert's knowledge, and the output is a published release: AI-1 interviews the expert, AI-2 turns the confirmed record into a draft seed, and AI-3 plays the draft game so that the expert rules on the cases it finds, while every key, review, and publication is decided by a person. In play, the input is a turn of the explorer and the output is the new scene and the characters' lines: the engine, *game-core*, makes every decision, and calls the checker, which answers a yes-or-no question about the explorer's words, or the narrator (AI-4), which writes the lines of the turn the engine assigns. In grading, the input is a closed segment and the output is the result with its evidence and credit: the three judges (AI-5) answer the questions of the checklist, and code computes the levels. Language models, drawn in orange, are called at these points only. Every output is checked by code before it is used, and a failure leads to another model of the role, to a pause, or to a pending grade, never to pre-written text.

![Flowchart of JobQuest from the system's point of view (AI-00): authoring, play, and grading, with their inputs and outputs, the decisions taken by people, the engine, and code, and the points at which the five AI components and the checker call a language model.](latex/figures/AI-00_SystemFlowchart.png){landscape}

Models used. Each role uses an existing model reached through the model gateway: the narrator is qwen3.8-flash, with failover through OpenRouter; the checker uses the judges' mechanism; and the judges come from the Anthropic, OpenAI, and Google families, at the tier chosen by the test of Section 7.3. They were selected in Section 5.2.3 and are used through prompts, output schemas, and rules; since none is built or trained, no internal design of a model is given. The authoring components AI-1 to AI-3 reach models through the same gateway; Figure AI-01 below shows how the four loops of authoring, testing, play, and review feed one another.

Design principles. Seven principles decide which decisions a model takes and which a rule takes.

1. The model writes; the engine decides. The order of events, who speaks, whether a question may be asked, and every unlock are decided by *game-core*; a model only writes the text of the turn it is given (D-89, D-130).
2. What the model does not see, it cannot reveal. The narrator receives a filtered view of the scene and never the checklist, the scoring keys, or events not yet reached (D-130).
3. A judge answers questions; code gives the level. Judges answer yes-or-no questions about observable behaviour, and the level of each sub-item is computed from the answers by code (D-116).
4. Every yes needs evidence that code can verify: a quotation of the explorer's own words, or the identifier of an action the explorer took (D-145).
5. Rules check output while the explorer waits; models review it afterwards. A second model on the explorer's path would cost a call the time budget does not have (Section 5.2.3).
6. Nothing pre-written replaces model output. Canon and the reactions written by the expert are part of normal play, but when a step needs AI and every model of the role has failed, the run pauses with its progress kept (D-92, D-108).
7. Calls are recorded with their model, prompt version, tokens, cost, and latency, and during play accepted output enters the run as an event that is never recomputed (AR-3).

End-to-end flow. The figure shows the target flow, four loops in which AI works, and who decides at each step; what the prototype has of it is stated after the contracts. In the authoring loop, the domain expert supplies knowledge, through the AI interview or by editing the draft directly, and AI drafts the seed; the expert sets every key and checklist and another expert reviews (D-99). In the test loop, AI plays the assembled scenario so that the expert sees the cases that need a ruling before the administrator publishes. In the play loop, the engine folds the run's events and decides each turn; the checker, the narrator, and the judges are called only for the work the engine assigns, and every output is checked and recorded. In the review loop, experts rate a sample of segments blind and rule on flagged cases, which feeds revisions of checklists, seeds, and calibration examples. In the design every call passes through the model gateway and its cost ledger.

![End-to-end flow of the AI components (AI-01): the authoring, test, play, and review loops, the decision held by the expert or the engine at each step, and the record of every call.](latex/figures/AI-01_AiLoops.png){width=0.68}

Contracts. The table gives the contract of each component: when it runs, what it receives, what it returns and how that is checked, and what happens on failure.

| Component and when it runs | Receives | Returns, and how it is checked | On failure |
|---|---|---|---|
| AI-1 Interviewer: the expert starts to author a scenario | A topic guide, the seed fields still missing, and the expert's answers | A record of incidents, responses, and facts, which the expert confirms | The expert edits the draft directly, the second door of D-99 |
| AI-2 Drafter: after the interview, and at each revision the expert asks for | The expert's material and the seed schema | A draft, validated against the schema and kept with its generation record; the expert sets every key | The next model of the role; when none is left the generation is reported as failed, with no substitute content |
| AI-3 Test player: before publication | The assembled scenario and the personas that play it | Recorded runs, and the cases the expert must rule on | The scenario is not published without the expert's ruling |
| AI-4 Narrator: the engine assigns a reply, a bridge, a reaction, or a probe | The kind of turn, the speaker, the hook, the cards of the characters present, filtered to what each knows, the scene, the narrative flags, and the last eight turns | Beats, each with speaker, text, and expression, and the character awaiting an answer; checked by rules R1 to R4 | Regenerated up to twice, then the next model of the role, then a pause |
| Checker: a conversation closes, an artefact is saved, a node ends, or an approval needs an immediate answer | The seed's yes-or-no questions and the de-identified turns they concern | Yes, no, or unclear for each question; a yes whose quotation is not found becomes unclear, which counts as no | Asked again once on malformed output, then the next judge seat, then a pause |
| AI-5 Judges: a segment closes | The de-identified segment, the facts revealed, the rules the explorer was told, and the checklist of each observed sub-item | For each observed sub-item, yes or no to each question, or the whole sub-item not assessed; each yes with a quotation or an action; code verifies the evidence and computes the levels | The job is retried; a missing judge follows D-132; with fewer than two the segment stays pending, then fails |

: Contract of each AI component.

State in the prototype. AI-4, the checker, and AI-5 are connected to the shift. AI-4 has been called on the real narrator model with sample scenes, and the checklist prompt of AI-5 has been run with the real panel, at three model tiers, on three scripted playthroughs of the sample seed (Section 7.3.4); its agreement with experts is unmeasured. AI-2 drafts scenarios of the earlier activity format; for AI-3, personas play in the project's laboratory tool; AI-1 is designed only.

The four rules of AI-4 run in *game-core* in a few milliseconds. R1: recognised numbers and name-like words must come from what was sent, the cards, the company, the scene, or the explorer's words, or from a short list of common technical abbreviations. R2: at most one question, in the last beat, asked by the assigned character, and none when the engine allows none. R3: no five-syllable run of selected hidden content, and no phrase of praise or blame from a short list. R4: valid structure, at most 120 characters a beat and no more beats than assigned (at most five), speakers present in the scene; an invalid expression is reset to neutral rather than regenerated. The rules catch surface errors, not paraphrases or wrong ideas built from permitted words, which are left to the log review. In the first calls to the real narrator, R1 caught an invented figure, and a regeneration passed. In the shift, the engine does not yet pass its permission to ask, so that part of R2 is not connected; the engine alone still decides when to wait for an answer.

Scoring and edge cases. A shift is divided into segments: each node, the free phase of the shift (conversations, channel messages, the action log, and the text of an artefact submitted in it), and "Looking back on the shift" (D-144). The seed declares which of the 43 soft-skill sub-items each segment observes (D-143). Each sub-item is asked as a small set of yes-or-no questions: the first asks whether the behaviour occurred and the others whether it was done well, and code maps the answers to a level: in the prototype, 0 without the behaviour, 1 with it, and 2 when it was also done well in at least one respect, a mapping that the game design has not yet confirmed (open issue A30); a sub-item that a segment gives no occasion for is not assessed and is left out of every average (D-116). A yes counts only with evidence: a quotation of at least three syllables from the explorer's turn, unless it quotes the whole turn, or the identifier of an action; a yes whose quotation is not found counts as no, without calling the model again. A judge with at least two such rejected answers, making up at least a third of its yes answers, is marked unreliable for the segment, without changing its levels (D-145). The three judges are combined by the median of their levels; when one judge has failed at both tiers, grading waits, and from the third attempt the two remaining judges are combined by the lower level (D-132). Provisional rules of the present code that wait for the team are listed in Appendix 3. The score of a soft-skill group in a shift is designed as cap × (mean level ÷ 2 − penalty × number of flags), with a penalty of 0.25 at levels L1 and L2, 0.35 at L3 to L5, and 0.5 from L6 (D-116); the code has this function but does not call it, because the caps per shift are not yet set (open issue A30). Edge cases follow the same rules: a timed node left unanswered is level 0 with no flag and is not sent to the judges (D-86); a hint lowers the weight of the response as evidence, by a factor still to be set; a node never reached has no segment and is not assessed; and a closed choice is to be scored by the option profile the expert sets, not by the judges. In the prototype, choices change the story but are not scored, hints are recorded but not weighted, and a finished shift does not yet grant credit.

Call configuration and prompts. Each kind of call has a fixed call profile (D-109): an output limit, a time per attempt, a number of attempts, and a temperature, given in Appendix 3 for the three kinds used in a shift. Domain code asks for a role, and the adapter translates the profile into the parameters of the provider. The values are initial and are revised after the measurements of Section 7.3; the judges run at the provider's default temperature, because the routed endpoints refuse the parameter, so their stability is measured rather than assumed.


Every call has a system prompt with the role, the rules, and the output schema. Static context, the system prompt and the content of the scene, comes first so that providers can cache it for every explorer at the same point; the explorer's text comes last, inside delimiters the explorer cannot close, and is marked as data. No call gives a model a tool. Each call resends the context it needs rather than relying on a conversation stored at the provider, so that a failover model can take over mid-run. The token counts used for cost estimates are assumptions until the cost ledger replaces them: 5,000 tokens in and 250 out for narration, 2,000 in and 300 out for an activity judgment, and 1,500 in and 300 out for feedback (D-108). A judgment of a shift segment is larger: the prompts for the five segments of the sample shift are 12,500 to 16,000 characters each (D-153).

Failure, cost, and time. The order of retries and failover is that of Section 5.3.1. A provider that fails repeatedly is skipped for a while by a circuit breaker, for narration, checks, and drafting; the judges, which share one routing service, have their own retries instead. Each role also has a limit for the whole chain: nine seconds for a narration and twenty for a check, so the notice within ten seconds of NFR-04 is not yet guaranteed for checks. Because one attempt of the narrator nearly fills the 4.6 s left by the platform (Section 5.3.1), NFR-01 is met only if most turns pass the rules at the first attempt; the first-pass rate is therefore a measure of both time and cost in Section 7.3. The AI budget of a shift is USD 0.35 (D-153), checked before each AI step against the costs already recorded in the run. The check is a best effort: failed attempts may not be counted, and workers running in parallel can each spend the same remainder; an atomic reservation is part of the target design. With the assumptions above, an activity-style playthrough costs about USD 0.010 with small-tier judges, 0.054 with middle-tier judges, and 0.17 with top-tier judges, and grading the sample shift is estimated at about USD 0.2 with middle-tier judges.

Privacy and safety. Before text written by the explorer is sent, the worker replaces the explorer's known identifiers and patterns of contact and identity details with placeholders, as specified in Section 5.3.10. Pattern matching can miss identifying details written freely, such as the name of a third person, so de-identification lowers the risk but does not by itself make the text anonymous. Four safeguards reduce the risk of injected instructions: the explorer's text is delimited and marked as data; no model has a tool; the checklist and the keys are not in the narrator's prompt; and every output must pass its schema and rules (NFR-17). TC-J-EG-02 tests these layers with injected instructions.

Feedback loop and versions. Four signals show where AI goes wrong. Two exist in part: rule failures are detected on every narration, though the shift does not yet store them, and explorers can flag wrong content (UC-E16), which is kept in the log of the run without a queue for the expert. Two are designed: a daily review of a sample of logs by a model of another family than the narrator, for what rules cannot catch, such as tone or an invented idea built from real words; and the test runs of AI-3. For grading, experts rate a sample of segments blind and the agreement is computed (FR-28, FR-29, NFR-14). A missing fact is fixed by the expert in the seed, a vague hook by rewriting the hook, and a failure across seeds by changing the prompt or the model. Every change of prompt or model must pass a regression suite of four layers (on the script, off the script, attacks, and probing for hidden content) without more violations than the version in use (NFR-12). In the design each run keeps the versions of content, prompts, and model settings with which it started; the prototype pins the content only. Lines already shown are never regenerated, so an explorer's history stays as they saw it.

Deferred functions. Three functions are left for a later phase. A local language model inside Vietnam, as the last failover, is an idea of the advisor that is not implemented (D-98; dashed in the figures of Section 5.3.1). A guard model reading each line before display was rejected for the time it costs and would be reconsidered if the log review shows the rules missing many errors. Generation of images for the asset library is designed (FR-36) but not built.

### 5.3.7 API Design

The interface between the two applications and the API is a REST interface over HTTPS, described in OpenAPI 3.1. The contract is generated from the same module description as the class diagrams of Section 5.3.4, so each operation has exactly one controller method of the same name; it is delivered with the report as `api/compact/openapi.yaml`, with a browsable `swagger.html`. The earlier contract of 11 November, `api/openapi.yaml`, is kept as history.

Conventions. They follow from the architecture of Section 5.3.1.

| Convention | Rule | Requirement |
|---|---|---|
| Base path and format | All paths are under `/api/v1`; bodies are JSON in UTF-8; all content is Vietnamese, with no language selection | NFR-08 |
| Authentication | A bearer access token from `/auth/*`; a refresh token rotates on use; sign-out revokes the session | NFR-17 |
| Authorization | Each operation lists its roles in `x-roles`; staff routes also check that the caller is assigned to the occupation concerned | FR-40 |
| Errors | Problem Details (RFC 9457) with a stable `code` such as `NOT_ASSIGNED`; `401`, `403`, and `422` are declared on every operation that can return them | NFR-17 |
| Slow work | Work that calls a model (narration, checks, grading, generation, suggestions, assets) returns `202 Accepted` with a job identifier; the result arrives on the event stream `GET /stream` (Server-Sent Events), which accepts `Last-Event-ID` so a reconnecting client replays what it missed, within the last 500 events of the user | NFR-01, NFR-02, NFR-04 |
| Idempotent turns | A turn carries a client-generated `turnId`; a retry with the same identifier records nothing twice | NFR-03, NFR-13 |
| State changes | A scenario changes state only through action endpoints that follow SM-01; an action not allowed in the current state returns `409 INVALID_TRANSITION` | NFR-16 |
| Scoring | Rubric levels are 0, 1, and 2 (D-116); the server alone decides a score | Driver AR-2 of Section 5.3.1 |
| Configuration | Models and platform settings come from the deployment, not from this interface; the set of models active at start-up is recorded | FR-42 |

: Conventions of the interface.

Operations. The contract has 109 operations in 15 modules; four modules (lifecycle, assessment, core, and game core) have none. Each operation carries `x-status`: `approved` if it is in the contract of 11 November, `proposed` if it is new; 50 are approved and 59 proposed. Appendix 3 gives the resources of each module and the roles that use them.


Most proposed operations belong to the explorer modules, because the contract of 11 November describes the earlier play flow under `/runs`, while the shift flow (`/shift-runs`) was proposed outside it; fifty-eight operations of that contract have no counterpart in this design. The proposed operations for staff come from the sequence diagrams SD-05 to SD-09 and group F of the data model, among them expert interviews, review criteria and assignment, revalidation (FR-27), presentation and assets, and play-test findings. They are not in force until the team approves them.

One turn. The turn of SD-10 is a single operation, `POST /shift-runs/{runId}/turns`, with a body of `turnId`, `kind` (such as `action`, `say`, `choose`, `save_artefact`, `hint`, or `timeout`), and the fields that kind needs, such as `text` for something said or written. The server validates the turn with *game-core* and stores it in PostgreSQL. A turn the engine resolves alone returns `200` with its lines and the new scene. A turn that needs AI returns `202` with `jobId`, `turnId`, and any lines already available; further lines arrive as `turn.lines`, and `turn.done` carries the resulting scene; the stream event types of a shift are `turn.lines`, `turn.done`, `judgement.ready`, `summary.ready`, `provider.delay`, and `run.paused`, and a general `notification` event is designed for staff. A turn sent while another is being processed, or to a run that has ended or paused, returns `409` with the code `TURN_IN_PROGRESS`, `RUN_ENDED`, or `RUN_PAUSED`; a turn the engine does not accept returns `422 TURN_INVALID`, and a malformed body `400`. `POST /shift-runs/{runId}/resume` restarts a paused run and returns `409 NOT_PAUSED` for one that is not, and `GET /shift-runs/{runId}/summary` returns the result with its grading, or `404 SUMMARY_NOT_READY` while the shift is still running.

Contract and prototype. The prototype implements ten of the eleven play operations: starting a run, the list of tasks, the run, the scene, the transcript, turns, resuming, notes, flags, and the summary. The contract's `POST /shift-runs/{runId}/finish` is not implemented, because the prototype ends a shift with a final turn of the engine; app feedback is served at `/app-feedback` rather than the contract's `/feedback`; and the monitoring re-run of SD-12 has no operation in either. These differences wait for the team (open issue A30). "Replay" names two different things in this interface: the stream resending events after `Last-Event-ID`, and the server rebuilding a run by folding its events.

### 5.3.8 UI/UX Design

The interface is designed from the sitemaps of Section 5.3.2 and the requirements of Sections 4.3 and 4.4, and it is shared by two applications: the explorer application (`apps/web`) and the staff application (`apps/staff`) for content administrators and domain experts. Both are built on one design system, `packages/ui`, so that a control, a colour, or a chart means the same thing on every screen. This section states the principles that follow from the requirements, the design system, the screens of each application, and the flow of the core journey. The screens are implemented (Chapter 6); no separate wireframes were drawn before them, so the implemented screens are the visual specification, and the design-system showcase route (`/design`) shows each component in isolation.

Design principles. Each principle comes from a requirement and fixes a decision that every screen follows; the principles, with the source and the consequence of each, are tabulated in Appendix 3. A further set of rules for the drawing itself (three line weights by layer, one role for each colour, one shape for each kind of control, and a symbol before each label) was written on 25 November and is a proposal awaiting the team; it is shown live on the `/design` route.

Design system. Two visual languages sit in the one package, because explorers and staff need different things from a screen. *Celestial Night* is used for the staff application and is the base of the shared tokens; its tokens are a night-blue scale with a gold accent that also draws the keyboard focus ring. The *game kit*, "Cartoon viền đen" (black-outline cartoon, `packages/ui/src/game/`), is used inside a shift (island, onboarding, play, reflection, summary) and, in a night variant, on the explorer's other screens, including the map and the occupation pages: a stage with characters and scenes, emotes, a clock, controls, and a like scale, drawn from the team's concept art. Occupation themes are CSS variables supplied by content data, so a new occupation needs no code (NFR-10). Components, charts, and the SVG art are exported from one entry point, and the package has its own component tests (Section 6.2).

Explorer screens. The screens of the explorer application, with their routes and the requirements they serve, are tabulated in Appendix 3, and the figure shows the flow of the core journey from the welcome screen through the shift to the summary.

![Explorer app: screen flow of the core journey (UI-01).](latex/figures/UI-01_ExplorerScreenFlow.png){width=0.5}

Main screens. Figures UI-02 to UI-04 show the three screens that carry the core journey: choosing an occupation, doing its work, and reading the result. They were captured from the implemented explorer application in its demonstration mode, so their data are sample data and the characters are voiced by a scripted stand-in for the model. The interface is in Vietnamese (NFR-08). The other screens of both applications are shown in Appendix 7.

![Explorer app: the Galaxy Map, where occupations are grouped by area and searched (UI-02).](latex/figures/UI-02_GalaxyMap.png){width=0.62}

![Explorer app: the play screen of a shift: the scene with the date and the clock, and the work panel with the chat, the goal, and the answer box (UI-03).](latex/figures/UI-03_PlayScreen.png){width=0.62}

![Explorer app: the report at the end of a shift, with the outcome, the feedback, and the skills (UI-04).](latex/figures/UI-04_ShiftSummary.png){width=0.62}

Staff screens. The staff application is served under `/staff/` and has one home per role (`ca`, `de`); its screens follow the activities AD-02 and AD-03 and the sitemaps SITE-02 to SITE-04, and are tabulated in Appendix 3 with their routes and the requirements they serve. Which screens of both applications work against the API and which show sample data is recorded in Section 6.1.3.

Interaction rules of the play screen. Four rules come from the architecture rather than from taste. The server's result always replaces any provisional state computed with *game-core*, which the design allows and the prototype does not yet show (Section 5.3.1). A turn carries a client-generated identifier, so a double press or a retry records one turn (Section 5.3.7). Closing the browser mid-shift loses no recorded turn, and the shift resumes on any device (NFR-03); a turn that never reached the server must be entered again. The event stream reconnects with `Last-Event-ID`, and the screen also re-reads the scene and the transcript every eight seconds, so a missed event never leaves it behind.

Waiting states. Because AI work is asynchronous, the explorer meets three waiting states, each named the same way on every screen. While a turn that needs AI is processed, the screen shows that the characters are replying, and a delay message when the server reports one; the progress line after two seconds of NFR-01 is still to be added. When no model is available, the shift shows that it is paused, that progress is kept, and a button to try to continue (NFR-04). On the summary, grading that is still running is shown as pending, and grading that failed as not available, never as a zero.

### 5.3.9 Test Case Design

The test plan covers the whole data model of Section 5.3.5, including parts that have no code yet. It tests against the design, not against the prototype, whose database does not follow the data model. The plan is a separate document, `docs/plans/2026-11-20_testing-plan.md`, with twelve files of test cases, one per group of the data model; this section gives its strategy, coverage, levels, and the cases still blocked, and Appendix 5 gives all 187 cases, grouped into test scenarios, with a step table for each runnable case. It is a proposal that waits for the team's approval. The cases of group K, economy and health, and the side-quest and replay cases of groups G and I follow the later decisions on pay, buffs, health, and replay (D-135 to D-142, D-146, D-147, and D-152); where a number such as a price is still being balanced, the case checks the rule with a provisional fixture.

Principles. Four rules shape every test case.

- Each case has one of four states. *Runnable*: the code already follows the design. *Awaiting implementation*: the design is fixed but the code is missing or differs, so the case is written first as an acceptance criterion. *Blocked, awaiting decision*: it rests on an entry of the data model or the research still marked as to be decided, so only the aim and the reason are recorded. *Blocked, contradiction*: two sources disagree and the research has not ruled; none remains after 20 November.
- Where a number is not yet fixed (shop prices, most health recovery amounts, the factor by which a hint lowers a score), the test checks the relation (a ceiling, never negative, never falling), not the value.
- There is no test path without AI (D-92). The fake model (`AI_MODE=fake`) checks the flow only: queue, events, failover, provenance. The quality of grading is measured by the method of Section 7.3 and is not repeated here.
- Where research and an older requirement disagree, cases follow the research and say so. Twelve such readings (for example that side quests are not graded, and that several scenarios may share a task) are listed in the plan; they are a way of reading for writing tests, not decisions of the team.

Coverage by group. The plan has 187 test cases and 38 white-box targets across the twelve groups of the data model, from 8 cases for the level pack (D) to 22 each for scenario content (E) and for runs and grading (J). The cases are arranged in 50 test scenarios numbered by group (A1, A2, and so on), each one function or rule of the system. Each functional requirement is traced to a group, from FR-01, FR-02, FR-40, and FR-41 in group A to FR-19, FR-20, FR-28, FR-29, FR-39, FR-42, and FR-43 in group L; group K follows D-133 and the research, since no requirement covers it. Eleven cases are blocked by a decision of the team and record only their aim and what blocks them. Appendix 5 gives the counts and main techniques of each group and every case in its own table, one row per step; the assignment of use cases to groups is in the plan.

Representative cases. The table shows how the cases tie the central mechanisms of this chapter to a verdict that a tester can check.

| Test case | What it checks | Design it rests on | Expected result |
|---|---|---|---|
| TC-J-EG-03 | The same turn sent twice, in sequence and at once | Idempotent turns (SD-10, Section 5.3.7) | One recorded turn and one job; the second request returns the first result |
| TC-J-ST-02 | Run states: in progress, paused, finished, abandoned | Pause instead of a non-AI path (D-92, NFR-04) | No recorded turn lost; the screen receives `run.paused`; an ended run refuses turns |
| TC-J-ST-01, TC-J-ST-03 | Judge seats failing, and the states of an assessment | D-132; Section 5.3.6 | Median of three; the lower of two from the third attempt; a segment that cannot be graded is failed, never zero |
| TC-J-EG-02 | Instructions injected into the explorer's text | NFR-17; four layers of Section 5.3.6 | Instructions are carried as data; no level or hidden content changes |
| TC-J-GB-05 | A play-test run never reaches explorer data | DR-11; play-test of AD-04 | The run appears in no statistic, progress, or rating |
| TC-F-ST-02 | Every transition not in SM-01 is refused | SM-01; NFR-16 | State unchanged and no log row |

: Representative test cases and the design each one checks.

One case is missing from the plan and is proposed here: a failure after a turn is committed and before its job is queued. Its expected result is that the turn is kept and its job is queued again without action by the explorer. The prototype would fail it today, because only the outbox and the reconciler of Section 5.3.1 provide that recovery.

Levels and tools. Each case names its level in the plan: unit (pure functions and services, Vitest and Jest), integration (API with PostgreSQL, Redis, and the worker, using the fake model), system and end-to-end (flows in a browser, accessibility and performance audits; the browser test tool is not chosen yet), and acceptance (review by experts and users, manual). The table of levels, the 38 white-box targets, the eleven blocked cases, and the proposed coverage criteria, entry and exit criteria, handling of defects, environment, and order of work are in Appendix 5.

### 5.3.10 Policies for the Processing of the Proposed System and Third Parties

This section sets the rules under which JobQuest processes personal data and shares any data with third parties, completing the principles of Section 4.1.4 with the architecture, the data flows, and who is responsible for what. It is written as design controls and as conditions to be met before a pilot with real participants. It does not claim that the platform already complies: no pilot with real participants has been run, and the legal assessment that a pilot needs has not been made.

From organisational policy to processing policy. Each organisational policy of Section 4.1.4 says how the organisation deals with its users; the system carries it out through one or more processing policies, rules on how data is collected, processed, and passed to third parties. The table gives the correspondence; the rest of this section details the processing policies that concern model providers, which OP-4 requires.

| Organisational policy (Section 4.1.4) | Processing policy in the system | Where it is enforced |
|---|---|---|
| OP-1 Data minimisation | Forms ask only for what the functions need: an e-mail with a password or Google sign-in, a display name, and the date of birth from which the sun sign is derived (D-113); the explorer's profile adds only how characters address the explorer and their stage of study or work. No form asks for a real name, school, phone number, or identity number, and a request to a model carries only what its task needs | Account and profile forms (FR-01, FR-02); request builders of the worker; DR-16 |
| OP-2 Aggregate-only publication | Statistics are computed by grouping queries that suppress any group below the minimum population | NFR-06; FR-19, FR-39 |
| OP-3 Formative use | An explorer's results are shown to that explorer only; experts see responses de-identified, for rating and review; no interface or export passes results to an employer or other third party; play-tests are kept out of statistics | NFR-05; FR-29; DR-11 |
| OP-4 Controlled sharing abroad | Text is de-identified before every model call; only registered providers that meet the conditions below are called; requests leave only for allowlisted endpoints; every call is recorded | Worker, model gateway, egress proxy; DC-03 |
| OP-5 Provenance disclosure | AI is disclosed on the landing page and in the shift, and narration and grading are marked as AI output | NFR-07 |
| OP-6 Expert accountability | Every review decision and publication is logged with the identity of the expert or administrator who made it | NFR-16; DR-13 |
| OP-7 Partner governance | Access is limited by role and occupation, and a partner's further requirements are added when an agreement is made | FR-40, FR-41 |

: Organisational policies and the processing policies that carry them out.

The central problem. The design keeps the system of record in Vietnam (DC-03); but narration, checks, and grading depend on language models whose providers process requests abroad. Under Vietnam's Law on Personal Data Protection, a cross-border transfer includes moving data stored in Vietnam to storage abroad, sending it to a recipient abroad, and using a platform outside Vietnam to process personal data collected in Vietnam (Art. 20) [99]. Keeping the database in Vietnam therefore does not by itself avoid a transfer: every model call that carries an explorer's text is one. The law places data that can no longer identify, or help identify, a person outside its definition of personal data (Art. 2) [99], but a free-text answer can name a colleague, a company, or a place, and the platform cannot prove that de-identification catches every such detail. The design therefore reduces what is sent and treats what is sent as a transfer regardless.

| Criterion | De-identify, then send to providers abroad, treated as a transfer (selected) | Send answers abroad as they are, under consent | Open-weight models served in Vietnam | No language model on explorer text |
|---|---|---|---|---|
| DC-03, NFR-05 Personal data in Vietnam | ◐ identifiers removed before sending; residual risk in free text | ○ every answer leaves with its author's identity | ● nothing leaves | ● nothing leaves |
| RP-2, NFR-14 Scoring quality | ● the strongest Vietnamese-capable models (Section 5.2.3) | ● | ◐ smaller models; quality to be shown | ○ keyword scoring fails (Section 7.3.3) |
| SC8, SC9 Cost and feasibility now | ● pay per call; no hardware | ● | ○ GPU hosting beyond the project's means | ● |
| Legal obligations | ◐ transfer impact assessment and notice | ○ the same, for identified personal data, at scale | ● none for transfer | ● none for transfer |

: Comparison of ways to use language models on explorer text.

**Decision: de-identify before any model call, send only what the task needs, and treat every call abroad as a transfer of personal data.** Four ways of reconciling AI with data kept in Vietnam are compared in the table above. Models served inside Vietnam would remove the transfer, but hosting them is beyond the project's means and their grading quality is unmeasured; they remain later work, starting from the local fallback idea of Section 5.3.6.

Third parties. Appendix 3 lists every third party, its purpose, what it receives, where it processes, and whether that is personal data. Two of them carry explorer text. Alibaba Cloud, which serves the narrator, is called directly. OpenRouter, a routing service, forwards the calls of the checker and the judges to one named endpoint of each family, and is the narrator's first failover. The other parties receive no explorer text: Google, only when the user chooses Google sign-in; the e-mail service, an address and a message; and the content delivery network, static files with no personal data.

What may leave the country. A request to a model may contain only what its task needs: for the narrator, the filtered view of the scene; for the checker and the judges, the questions and the segment of the run they concern; and in every case the explorer's text after de-identification. Names, usernames, e-mail addresses, account identifiers, and profiles are not sent. De-identification replaces the explorer's own display name, username, and e-mail address, which the platform knows, and any text matching patterns of e-mail addresses, links, Vietnamese phone numbers, and citizen identity numbers. Scenarios address the explorer by role and give every other character a name, which reduces the reasons to write a real person's name. The worker applies this to the explorer's text in narration, checks, and grading, and to the author's text in drafting. In the target deployment, an egress proxy admits a request only to an allowlisted model endpoint and logs its time, endpoint, size, and run identifier, but not its content (Section 5.3.1); the prototype has no such proxy.

Conditions on model providers. In a pilot, a provider is admitted to the model registry only when four conditions are confirmed in its terms or in a data-processing agreement: submitted data is not used to train or improve models; retention is the shortest the provider offers, with zero retention where it is offered; data is processed only to answer the request; and changes to these terms are notified. Alibaba Cloud states that its model service never uses customers' data for training, but the team has not found the same statement for the subscription plan used in the trial calls; DeepSeek makes no such statement for its API. In the prototype the gateway checks the first condition only: it excludes a provider without a confirmed commitment not to train unless the operator explicitly permits it, and that permission is not to be given in a pilot. For the judges and the checker, each request asks OpenRouter for zero-retention endpoints, refuses data collection, and disables fallback to other endpoints (D-131). These settings do not by themselves guarantee zero retention: OpenRouter's documentation states three limits, detailed in Appendix 3, namely safety retention at some endpoints, metadata kept by the router, and exceptions for flagged content [207]. Before any pilot, the operator verifies the account's zero-retention-only setting, the retention terms of each permitted endpoint, and that optional logging of content is disabled; the privacy notice then describes the metadata kept and the declared exceptions.

Obligations to users and to the authority. The following are conditions to be met before the pilot of Stage 1, not obligations already discharged.

| Obligation | Basis | What the design provides | Condition before the pilot |
|---|---|---|---|
| Obtain informed consent for each purpose | Law 91/2025, Art. 9 [99] | The privacy notice names the data, purposes, controller, providers, and countries; an explorer who declines can still use the parts without model calls | Notice and consent text approved; consent recorded in a verifiable form |
| Assess the transfer abroad | Law 91/2025, Art. 20 and 22; Decree 356/2025, Art. 17 to 20 [99][100] | The registry of providers and the egress log give what the assessment needs | Assessment prepared, to be filed with the competent authority within 60 days of the first transfer and updated when providers change |
| Assess the processing | Law 91/2025, Art. 21 and 22 [99] | Data minimisation; aggregate-only statistics (NFR-06) | Assessment prepared, to be filed within 60 days of the first processing |
| Protect sensitive data | Decree 356/2025, Art. 4 [100] | Access limited by role and occupation (FR-40); logs kept in Vietnam | Determine whether play logs are data on behaviour in using an online service, which the decree lists as sensitive, and apply its safeguards if so |
| Disclose AI to users | Law 134/2025/QH15 on Artificial Intelligence, Art. 11; Decree 142/2026, Art. 16 [208][209] | AI disclosure on the landing page and in the shift; narration and grading identified as AI output (NFR-07) | Wording reviewed against the decree, including the purpose and limits of grading |
| Classify the risk of the AI system | Law 91/2025, Art. 30; Decision 33/2026, Annex I [99][210] | Grading is formative and is not an official basis for evaluating learners (BR-06) | Classification recorded; reassessed if a school proposes to use results to evaluate or rank learners |
| Store listed data in Vietnam | Cybersecurity Law 116/2025/QH15, Art. 25; Decree 333/2026, Art. 19 and 20; earlier Decree 53/2022 [159][211][212] | The system of record and backups in Vietnam (DC-03) | Confirm whether a university project falls within these provisions |

: Obligations on processing and transfer, the design controls, and the conditions before a pilot.

Account deletion removes the explorer's records from the database; the pilot must also settle how long events in Redis and backups are kept. Copies held by providers end with their retention period, which is why the shortest retention is a condition of admission. Three questions are to be answered by the university's legal office before Stage 1: whether the university or the project is the controller; whether play logs are sensitive data; and whether de-identified text, as specified above, is still personal data in the authority's reading. None of the answers changes the architecture, since the egress path, the de-identification, and the registry of providers are the same either way; only the paperwork and the consent differ.

Flow of personal data. Figure DF-01 shows where personal data lives and what leaves the country in the target deployment: identity and turns stay in PostgreSQL in Vietnam; the worker removes identifiers before any model call; the egress proxy lets through only allowlisted model endpoints; and Google receives data only when the explorer chooses Google sign-in.

![Flow of personal data and of text sent to model providers in the target deployment (DF-01).](latex/figures/DF-01_PersonalDataFlow.png){width=0.65}

Security controls and threat model. The policies above govern personal data; the controls that defend the whole platform are stated in several places (Sections 5.3.1 and 5.3.7, and NFR-04, NFR-05, NFR-11, NFR-16, and NFR-17). Appendix 3 gathers the threats considered, the control for each, the requirement it serves, and whether the control exists in the prototype; the main threats are instructions injected into the explorer's text, a leak of personal data to a provider, the loss of a session token, and the alteration of published content. A penetration test and an independent review of the prompts have not been carried out; Section 8.2 lists them as future work.

## 5.4 Summary

This chapter turned the requirements of Chapter 4 into a design centred on the shift. The analysis (Section 5.1) modelled the business processes as activity diagrams, with the shift (AD-01i) as the core flow; the system as 53 use cases realising the 43 functional requirements, with Perform scenario, Author scenario, and Review scenario described in full; and the lifecycles of a scenario and of a run as state machines. The technology solution (Section 5.2) chose each technology against criteria and compared it with the alternatives, for the frontend, the backend, and the AI models. The design (Section 5.3) followed the order of the template: the architecture, from drivers to the turn of a shift, its recovery, and deployment (5.3.1); the sitemaps (5.3.2); twelve sequence diagrams, of which SD-01 and SD-02 are kept as history of the activity flow (5.3.3); the class diagrams of the nineteen modules (5.3.4); the database as an entity–relationship model of 113 entities in twelve groups (5.3.5); the AI design, from principles and contracts to scoring, cost, and the feedback loop (5.3.6); the interface, 109 operations in fifteen modules, with the differences of the prototype (5.3.7); the screens, the design system, and the waiting states (5.3.8); a test plan of 187 cases in 50 scenarios (5.3.9); and the policies for data and third parties as design controls and conditions before a pilot (5.3.10).

The table shows where each aspect of a software system is treated, so that a reader can see what the design covers.

| Aspect of the system | Where it is designed | Main diagrams |
|---|---|---|
| Business context, processes, rules | 4.1, 5.1.1 | AD-01a to AD-01i, AD-02a to AD-02f, AD-03a to AD-03d, AD-04, AD-05a to AD-05e |
| Functional behaviour | 5.1.2, 5.3.3 | UC-00, SD-01 to SD-12 |
| Behaviour over time | 5.1.3, 5.3.3 | SM-01, SM-02 |
| Structure and deployment | 5.3.1 | Component, deployment, PK-01 (Appendix 2) |
| Static structure of the code | 5.3.4 | CL-00 to CL-08 |
| Data | 5.3.5, 5.3.10 | ERD-01a to ERD-06d, DF-01 |
| Interfaces | 5.3.7 | OpenAPI contract |
| User interface | 5.3.2, 5.3.8 | SITE-01 to SITE-04, UI-01 |
| AI | 5.2.3, 5.3.6 | AI-00, AI-01, SD-10 |
| Quality: testing | 5.3.9, Chapter 7 | Test plan |
| Security and privacy | 5.3.1, 5.3.10 | DF-01, threat table |
| Traceability | Appendix 4 | Matrix from requirement to design and status |

: Coverage of the aspects of a software system.

What the design does not yet fix is stated where it arises: the entries of the data model still waiting for a decision (Section 5.3.5), the provisional scoring rules and the caps of soft-skill groups (Section 5.3.6), the operations marked as proposals and the differences of the prototype (Section 5.3.7), and the conditions and legal questions before a pilot (Section 5.3.10). Where the prototype falls short of the design, the gap is named: the outbox and reconciler, the atomic cost reservation, the egress proxy, and the 3D map. Chapter 6 reports how much of the design has been implemented, Chapter 7 how it will be measured, and Chapter 8 what remains.

---

# Chapter 6 — Implementation and Testing

This chapter reports what has been built from the design of Chapter 5 and how it has been tested. Its reference date is 12 December 2026. The implementation covers part of the requirements, so each statement says whether a part is *implemented* (code runs and is tested), *partly implemented* (code runs, but some behaviour is missing or shows sample data), or *designed only* (no code).

## 6.1 Implementation

### 6.1.1 Approach

The team fixed the architecture before it wrote the code that realises it. Section 5.3.1 derives the architecture from the requirements, not from the prototype: eight drivers lead to one decision, a modular monolith with asynchronous workers, and from it follow the module map CL-00, the sequence diagrams, and the model port. The implementation of this phase is the realisation of that design, so each feature has to be traceable to a requirement, a decision, a diagram, and a module of CL-00, and the design is not edited afterwards to fit the code. A change of design is a new decision of the team, recorded in the log of decisions.

Two parts of the code are older than the design and are the places where the two differ. The play flow of the first prototype (July to October) and its database were written before the architecture was fixed; they are the activity flow, the four modules outside CL-00, and the tables of the earlier model. The data model of Section 5.3.5 was drawn after the code that uses the earlier tables, so the migration to it is the first task of the next phase. Everything built since the architecture was fixed follows it.

The implementation follows one vertical slice through the whole system rather than a thin layer over all of it: signing in with roles, the occupation catalogue, the staff authoring pipeline from an empty scenario slot to a draft game, and the explorer's journey from the Galaxy Map to a played and assessed shift, with AI narration and AI assessment behind a queue. The slice was chosen because it exercises every technology decision of Section 5.2 (NestJS and Prisma on PostgreSQL, Redis with BullMQ, server-sent events, the model gateway, and the shared `game-core` package) and every architectural constraint of Section 5.3.1 (no model call inside a request, an append-only run log, the server as the source of truth for results, two process roles from one build). Every merge was gated by the format, lint, test, build, and typecheck checks of continuous integration.

### 6.1.2 Repository and tooling

The code is one monorepo managed with pnpm and Nx, matching the decision of one deployable codebase (AR-8); continuous integration uses Node.js 22. The packages follow the architecture: two applications for the two client populations (AR-7), the API with its worker role, and `game-core` as the one place for rules that run in the browser and on the server (AR-2). Figure PK-01 (Appendix 2) shows the packages and how they depend on one another.

| Project | Role |
|---|---|
| `apps/api` (`@datn/api`) | NestJS 11 and Prisma 7 on PostgreSQL; the API role and, from the same build, the worker role |
| `apps/web` (`@datn/web`) | Explorer application: React 19, Vite, Tailwind CSS 4, React Query, zustand |
| `apps/staff` (`@datn/staff`) | Staff application for content administrators and domain experts |
| `packages/game-core` | Rules shared by browser and server: shift and run engines, grading, bands, fit; no framework, network, or storage |
| `packages/ui` (`@datn/ui`) | Design system and game kit |

: Projects of the repository.

The database schema has 72 models and 10 migrations. The API has 82 route handlers in 16 controllers; some belong to the older play flow and to a legacy account controller, so they are not all operations of the contract of Section 5.3.7, which has 109. Occupation data is kept as sources under `occupation-data/` and built into the JSON that `game-core` reads (`pnpm data:build`); generated files (the game data, the Prisma client, the LaTeX of this report) are never edited by hand. The local environment is one Docker Compose file with PostgreSQL, Redis, a mail catcher, and an S3-compatible object store. Commits follow Conventional Commits and are checked by a hook and by the pull-request check.

### 6.1.3 Modules against the module map

CL-00 fixes the nineteen modules of the API, which of them run in the API role or the worker role, and which module imports which. The modules were created under these names. The table lists them and what exists. The code also keeps four modules that CL-00 does not have (`content`, `profile`, `runs`, `progress`), which come from the older activity flow that predates the design, and three older modules (`skills`, `career-graph`, `persistence`) that are not registered in the application and are not extended.

| Module (CL-00) | Status | What exists |
|---|---|---|
| AuthModule | Implemented | Registration, sign-in, Google sign-in, refresh and sign-out, password reset, bearer tokens, authentication and role guards, assignment check on staff routes |
| UserModule | Partly | Current user; the administrator's account and staffing screens are not complete |
| CatalogueModule | Partly | Occupation list, profile, and review criteria, which the staff application needs; creation of domains and occupations is not built |
| ImportModule | Designed only | Reference-data import is not built |
| LifecycleModule | Implemented | State machine SM-01, transitions with a log written in the same transaction, scenario views |
| ScenarioModule | Implemented | Open and assign a scenario, seed and context, generation by AI in the worker, reference answers, validator |
| ReviewModule | Implemented | Assignment of a second expert, review with criteria |
| PublishingModule | Partly | Assets (with an object-store adapter and an NPC image library), presentation, and draft builds; play-test and release publication are not built |
| CareerModule | Designed only | Quiz, career path, and recommendations run on sample data in the explorer application |
| LifeModule | Designed only | Shop, inventory, and NPCs |
| PlayModule | Implemented | Two flows: the activity flow (`/runs`) and the shift flow (`/shift-runs`) |
| AssessmentModule | Implemented | Grading jobs, follow-ups, shift turns, and shift segment grading in the worker |
| QualityModule | Designed only | Flags, blind ratings, regrading, agreement |
| AiModule | Implemented | Gateway, narrator, judge panel, checker, scenario generator, and the laboratory scripts |
| FeedbackModule | Partly | Occupation ratings (FR-19) and app feedback (FR-20); no administrator side |
| MonitoringModule | Designed only | Statistics, AI-call list, metrics |
| NotificationModule | Implemented | Event stream, e-mail queue, and reminders |
| CoreModule | Implemented | Queues, run and shift logs, object storage, error format |
| GameCoreModule | Implemented | The package `game-core` |

: Modules of CL-00 and their implementation status.

Ten of the nineteen modules are implemented, four are partly implemented, and five are designed only. The five that are missing (Import, Career, Life, Quality, Monitoring) are the only writers of some tables of the data model, so those tables have no code yet.

The two applications are built on the shared design system and use the same API client conventions. The tables below give the screens that exist and where their data comes from.

| Explorer screen group | Routes and features | Data source |
|---|---|---|
| Entry and account | Landing, registration, sign-in, password reset | Real API |
| Orientation | Get-to-know-me onboarding (no AI call, FR-04), Galaxy Map, occupation pages, level map | Map and occupation data from the API where it exists; career quiz and recommendations are sample data |
| Play | Island, onboarding of a shift, play screen with narration and the clock, reflection, summary | Real API through the shift flow; one seed (Back-end, L3, m2) |
| Profile and feedback | Profile, occupation rating (FR-19), app feedback (FR-20) | Real API for ratings and feedback; progression and life data are sample data |

: Screens of the explorer application.

The explorer application runs in one of three modes chosen by configuration: against the real API, against a mixture (the default, where parts the backend lacks show sample data labelled as such), or entirely in the browser with the shift engine of `game-core` and a scripted stand-in for the model, which is used for demonstrations.

| Staff screen | Actor | Data source |
|---|---|---|
| Sign-in, password reset, portals | CA, DE | Real API |
| Scenario slots, task types and assets (gamification), asset library with NPC image showcase | CA | Real API |
| Review criteria | CA | Real API |
| Authoring (context, AI draft, reference answers, validator, submission) and review | DE | Real API, with generation in the worker and results by event stream |
| Occupation catalogue | CA | List from the API; creation falls back to sample data |
| Release publication, reference import, occupation monitoring, system prompts | CA | Sample data (the API answers 404 or 501), labelled as such on screen |
| Game settings | CA | Sample data only |

: Screens of the staff application.

The staff screens of the last two rows exist so that the interface can be reviewed, but the operations behind them are not built. A screen falls back to sample data only when the API answers 404 or 501; an authorisation, network, or validation error is shown to the user and never hidden.

### 6.1.4 Mechanisms implemented

Each constraint of Section 5.3.1 is a mechanism in code. The table gives the mechanisms, the design they come from, and where they are implemented.

| Mechanism | Design | Implementation |
|---|---|---|
| No model call inside a request | 5.3.1, AR-1 | An answer is stored with its job in one transaction and the request returns 202; a worker takes the job from a BullMQ queue (`grading`, `shift-turn`, generation) |
| Result by server-sent events | 5.3.7 | `GET /api/v1/stream` through Redis; reconnection with `Last-Event-ID` |
| Run as append-only events | 5.3.1, AR-3 | Table `run_event`; state is a fold of the events through `game-core` (`foldPlay`, and the shift engine in `game-core/src/shift`); model output enters as events with model, prompt version, cost, and latency |
| Two roles from one build | 5.3.1 | `main.js` starts the API, or the worker with `--worker`; they share only the queue and Redis |
| Model gateway as port and adapter | DC-02, NFR-12 | Adapters per provider, a registry of models, failover to a model of the same role, circuit breaker, cost ledger, call budget |
| Judges from different families | DC-01 | Three judge seats from three providers; the panel refuses to start, with the reason logged, if the families would coincide with the narrator's |
| Assessment by a panel | 5.3.6, FR-11 | A panel of three judges returns marks with verbatim quotations, and a quotation not found in the answer is rejected; too few judges leaves the answer pending (D-108); in the shift flow each segment of evidence is graded against a checklist |
| Narration and follow-up | 5.3.6, FR-12 | Narrator service with versioned prompts and output rules; de-identification of the player's text before every call (DC-03) |
| No path without AI | D-92 | A failed model is replaced by one of the same role; when none is left the answer stays pending and its job is retried with back-off; no output is written by a script |
| Content lifecycle | SM-01, NFR-16 | Lifecycle module with a log written in the transaction of each state change; validator before submission |
| Identity and roles | 5.3.7, FR-40 | Bearer authentication, role guard, and the assignment check on staff routes |
| Errors | 5.3.7 | Problem Details with stable codes |

: Design mechanisms and where they are implemented.

## 6.2 Testing

The table gives every kind of test that the test plan names or that the quality of this system calls for, whether it has been done, and where its result is. The rest of the section reports the automated tests; the measurements of performance, accessibility, and AI quality are in Chapter 7.

| Kind of test | Status | Where |
|---|---|---|
| Unit and component tests | Done: 1,100 tests, all pass | 6.2.1 |
| Code coverage | Measured once, by hand | 6.2.3 |
| AI flow with a fake model, and the AI laboratory | Done | 6.2.2 |
| Quality of AI grading (agreement, consistency, real quotes) | Pilot on three scripted playthroughs, no independent labels | 7.3 |
| Integration with PostgreSQL and Redis | Not done; the continuous integration starts neither a database nor Redis | 8.2 |
| End-to-end in a browser | Not done | 8.2 |
| Contract of the 109 operations against the OpenAPI file | Not done | 8.2 |
| Performance and capacity | Done on one laptop with a stand-in model | 7.2 |
| Accessibility and mobile performance | Automated audit only | 7.1 |
| Security | One scripted playthrough with injected instructions; no penetration test | 6.2.2, 8.2 |
| Usability with users | Not done | 8.2 |

: Kinds of test and their status.

### 6.2.1 What is tested

The tests in the repository are unit and component tests: Jest for the API, and Vitest with Testing Library and jsdom for the other four projects. On 13 December 2026, running `pnpm exec nx run-many -t test` without the cache gave the results below; all 1,100 tests pass.

| Project | Tests | Passed |
|---|---|---|
| `apps/api` | 532 | 532 |
| `packages/game-core` | 250 | 250 |
| `packages/ui` | 108 | 108 |
| `apps/web` | 139 | 139 |
| `apps/staff` | 71 | 71 |
| Total | 1,100 | 1,100 |

: Results of the automated tests, 13 December 2026.

The tests concentrate where the design puts the risk.

| Area | What the tests check |
|---|---|
| Shared rules (`game-core`) | The shift engine (clock, flags, turn rules, fold and view of the event log, replay of recorded playthroughs), the activity engine, structured grading, bands, and fit |
| AI layer (`apps/api/src/ai`) | The gateway (adapters, circuit breaker, cost, model registry, failover), the provider contract, the prompts, the output parsers including rejection of a quotation that is not in the answer, the combination of judges, the checklist grading, de-identification |
| Server flows | The shift flow through the queue with a fake model and an in-memory database, with the turn log, the event stream, and the summary; the lifecycle state machine; ratings; asset showcase |
| Staff and explorer applications | Components and pages with Testing Library, such as the reference-answer form and the pages of the content administrator |
| Design system | The components of `packages/ui` |
| AI laboratory | The runner, budget, playthrough loader, batch grading, and the interactive play |

: Where the tests concentrate.

The tests use fixtures that need no external service: the fake model (Section 6.2.2), an in-memory database in place of PostgreSQL, arrays in place of the queue and the event stream, a fixture of the context of the shift seed (Back-end, level 3, mission 2), and recorded playthroughs that are replayed through the shift engine.

The plan of Section 5.3.9 is not executed, but the tests exercise parts of the requirements that can be named by subject. The table gives them; it is a statement about what the tests touch, not a claim that a requirement is verified.

| Requirement | What the automated tests exercise |
|---|---|
| NFR-03 Progress survives interruption | Folding of the event log into the state of a shift, and replay of recorded playthroughs |
| NFR-04, NFR-12 Failover and replaceable provider | The gateway: adapters per provider, circuit breaker, failover within a role, model registry |
| NFR-05, DC-03 Personal data | De-identification of the player's text before a model call |
| NFR-11 Cost ceiling | The cost ledger and the per-session budget |
| NFR-15 Content stays within limits | The rules R1 to R4 on the narrator's output; rejection of a quotation that is not in the answer |
| NFR-16 Audit of status changes | The transitions and guards of the lifecycle state machine (SM-01) |
| FR-11, FR-12 Assessment and narration | The judge panel and its combination of marks, the checklist grading, the narrator and its prompts |
| FR-19 Occupation rating | The rating service |

: Requirements that the automated tests exercise, by subject.

### 6.2.2 How AI is tested

There is no test path without AI (D-92). In the tests a fake model (`AI_MODE=fake`, the default outside production) takes the place of the providers and returns scripted answers. It is used to check the flow only: the queue, the events, failover, the cost ledger, and provenance, and the paths taken when no model is available, too few judges answer, or the attempts are exhausted. It never stands in for a measurement of quality, which is made on real models by the method of Section 7.3.

An AI laboratory (`ai-lab`) plays three scripted playthroughs through the shift engine, the narrator, and the checker: one in which the player works well, one in which the player promises a time and forgets it, and one in which the player goes off topic and injects commands. It runs with fake models, or with real models under a budget ceiling, and the same playthroughs are an input of the evaluation of Section 7.3. The 187 test cases of Section 5.3.9 and Appendix 5 are a plan: the tests above carry no case identifier, so this report does not claim that any of the 187 cases is covered.

### 6.2.3 Code coverage

Coverage was measured once, on 12 December 2026, by running each project's own tests with the V8 coverage provider (Vitest 4 for four projects, Jest for the API); the commands are in Appendix 6. It is a measurement of what the 1,100 unit and component tests execute, not of the 187 planned cases, and it was not made part of CI. Test files, test helpers, type declarations, assets, and the generated Prisma client are excluded. Three criteria are reported.

- *Statement coverage*: the share of statements executed by at least one test.
- *Branch coverage*: the share of branch arms (each side of an `if`, a conditional expression, a `case`, a short-circuit operator) executed at least once.
- *Path coverage*: the share of distinct paths through a function that are executed. Neither Jest nor Vitest measures it, because the number of paths grows exponentially with the number of decisions and loops make it unbounded. It is therefore not reported as a percentage. As the criterion that can be checked, the basis-path count (the cyclomatic complexity V(G) of a function, which is the number of independent paths needed to reach every branch arm) is given for the most complex functions, next to the branch arms their tests reach.

| Project | Statements | Branches | Functions |
|---|---|---|---|
| `packages/game-core` | 89.5% (2,453 of 2,741) | 80.9% (1,708 of 2,112) | 89.5% |
| `apps/web` | 69.8% (3,133 of 4,486) | 61.7% (2,412 of 3,907) | 69.9% |
| `packages/ui` | 64.1% (388 of 605) | 53.7% (706 of 1,315) | 53.8% |
| `apps/api` | 50.5% (13,308 of 26,361) | 78.4% (2,130 of 2,717), loaded files only | 66.1% |
| `apps/staff` | 34.6% (845 of 2,441) | 29.7% (664 of 2,239) | 27.6% |
| Total | 54.9% (20,127 of 36,634) | not summed | 61.6% |

: Code coverage of the automated tests by project, 12 December 2026.

Two limits apply to these figures. First, Jest with the V8 provider counts statements as lines, and it counts the branches of a file only when some test loads the file; the branch figure of the API therefore leaves out the branches of the files that no test loads, which makes it higher than the truth. In the API, 107 of 207 files, holding 10,883 of 26,361 statements, are executed by no test. Second, the API figure includes the laboratory scripts and the three older modules that are not registered in the application (Section 6.1.3); it has not been recomputed without them.

The coverage is uneven, and the unevenness follows where the tests were written. The shared rules and the AI layer are well covered: in `game-core` the shift engine reaches 91.2% of statements and 85.1% of branches, and in the API the gateway, the narrator, and the judge panel reach 97% to 100% of statements and 82% to 94% of branches. The services that need a database to run (authentication, catalogue, review, scenario, publishing, profile, and their controllers) are loaded by no test, so their coverage is 0%. The staff application is the least covered.

The 37 white-box targets of Appendix 5 that have code (the thirty-eighth, economy and health, is not written) cover 66 files. Their coverage is below.

| Area (targets) | Statements | Branches | Remark |
|---|---|---|---|
| Identity and access (WB-A-01 to 03) | 0% | not loaded | No test loads the authentication service, the guards, or the tokens |
| Catalogue, profile service (WB-B-01, WB-H-03) | 0% | not loaded | Not loaded by any test |
| Authoring (WB-F-01 to 06) | 0% to 100% | 80% to 100% where loaded | Transitions 100%; state machine 70%; content store, review assignment, and build 0%; generation 12.5% |
| Scenario content (WB-D-01, WB-E-01 to 04) | 80% to 100% | 66% to 88% | Content validator 86.6% and 77.0%; seed lint 80.2% and 65.8% |
| Soft skills, keywords, profile rules (WB-C-01, 02, WB-H-01, 02, WB-I-01) | 58% to 94% | 25% to 91% | Fit is the weakest at 57.9% and 25.0% |
| NPC cards and side quests (WB-G-01, 02) | 94% to 96% | 82% to 90% | |
| Runs and grading (WB-J-01 to 08) | 41% to 98% | 66% to 91% | Shift engine 91.2% and 85.1%; judge combination and panel 97.7% and 91.0%; grading processors and transcript (WB-J-06) 40.6% |
| AI operations (WB-L-01 to 05) | 39% to 100% | 77% to 94% | Gateway 100% and 88.7%; narrator 99.7% and 94.2%; notifications 38.7% |
| Progression (WB-I-02) | 35.9% | not measured | |
| All 66 files | 60.7% (7,103 of 11,694) | 81.8% (2,255 of 2,756), loaded files only | |

: Coverage of the white-box targets, by area.

Against the proposed thresholds of Appendix 5, four of the fifteen targets in `game-core` reach 85% of branches (scenario flags and context, NPC cards, the RIASEC and zodiac rules, and the shift engine). Among the AI targets the gateway reaches 88.7% against the proposed 90%, and the adapters, the narrator, and the judge combination are above it. Eight targets are not loaded by any test.

For path coverage, the table gives the functions of the shift engine, the seed lint, the activity engine, the gateway, and the judges with the highest cyclomatic complexity.

| Function | V(G), basis paths | Branch arms reached | Statements reached |
|---|---|---|---|
| `lintSeed` (`shift/lint.ts`) | 94 | 73 of 111 (66%) | 138 of 172 |
| `completeAction` (`shift/engine.ts`) | 40 | 46 of 65 (71%) | 58 of 76 |
| `runReducer` (`domain/scenarioEngine.ts`) | 25 | 29 of 40 (73%) | 29 of 40 |
| `actionAvailability` (`shift/context.ts`) | 23 | 35 of 38 (92%) | 27 of 28 |
| `complete` (`gateway/model-gateway.ts`) | 9 | 13 of 15 (87%) | 47 of 47 |
| `combineJudgments` (`judge/judge-combine.ts`) | 5 | 21 of 22 (95%) | 46 of 47 |
| `pendingRequest` (`shift/engine.ts`) | 5 | 4 of 10 (40%) | 6 of 10 |

: Basis paths and branch coverage of the most complex functions of the white-box targets.

A basis-path set needs at least V(G) tests per function, and it reaches every branch arm; reaching 66% of the arms of `lintSeed` therefore means that its basis set is incomplete, and the same holds for the other functions below 100%. The table is a statement of the effort a full basis-path test would need, not a measured path coverage. MC/DC, which the plan proposes for the guards of SM-01 and the rules of unlocking, overtime, and buffs, is not measured by any tool in the repository.

## 6.3 Summary

The implementation covers the backbone of the platform: identity and roles, the staff authoring pipeline from a scenario slot to a draft game, the explorer's journey from the Galaxy Map through a shift to its summary, and AI narration and assessment by a panel of judges, all through queues, an event log, and a model gateway as designed. It does not yet implement reference-data import, the career and life modules, grading-quality tools, monitoring, release publication, or the migration to the new data model; the staff screens for some of these exist on sample data.

| Group of requirements | Status |
|---|---|
| Account and access (FR-01, FR-02, FR-40, FR-41) | FR-01 implemented; account editing and administration partly |
| Orientation and map (FR-03 to FR-05, FR-17) | Screens built; data is sample data until CareerModule exists |
| Play and assessment (FR-09 to FR-15) | Implemented in the shift flow and in the activity flow; no numeric score yet in the shift flow |
| Progression and life (FR-06 to FR-08, FR-16, FR-18) | Designed; partly shown with sample data |
| Feedback (FR-19, FR-20) | Implemented for explorers; administrator side not built |
| Authoring and review (FR-21 to FR-25, FR-30, FR-32 to FR-35) | Mostly implemented up to a draft game |
| Quality and publication (FR-26 to FR-29, FR-36 to FR-39) | Assets and presentation partly; the rest designed only, with screens on sample data |
| Import and operation (FR-31, FR-42, FR-43) | Designed only, with screens on sample data |
| Non-functional | Measured only in part (Chapter 7); NFR-01 to NFR-04 and NFR-11 to NFR-15 wait for measurement |

: Implementation status by group of requirements.

All 1,100 automated tests pass. The tests execute 54.9% of the statements of the five projects, 89.5% in `game-core` and 50.5% in the API, where the services that need a database are untested; path coverage is not measurable by the tools in use. The detailed matrix from each requirement to its design elements is Appendix 4.

---

# Chapter 7 — System Evaluation

This chapter evaluates what exists in the present phase against the requirements of Section 4.4.2 and the sizing assumptions of Section 5.3. What exists is the implementation of Chapter 6: the explorer application, the API with its database, the shift flow with its queue and workers, the AI tier (the narrator and the judge panel), the staff application up to a draft game, and the older activity flow with two hand-written scenarios scored by keyword matching (Section 6.1). The chapter therefore separates two kinds of result. Measurements are reported for what can be measured on the implementation: the frontend (Section 7.1), the API and its worker under load (Section 7.2), the keyword grader that the AI judge is to replace (Section 7.3.3), and a pilot of the judge panel at three model tiers and of the narrator, on one seed (Section 7.3.4). For the AI tier, the measures and thresholds of Section 7.3.2 are read against the two pilots; there is no evaluation with independent labels yet. Every measurement names the build, the machine, and the tool version, and states which requirement it bears on and what it cannot establish. The measurements of Sections 7.1 and 7.2 were taken locally on one laptop, not on a server (see below).

Where the measurements were taken. All measurements of Sections 7.1 and 7.2 were made locally, on one laptop, on 12 December 2026; no server, cloud host, or network between machines was involved. The machine is an Apple M4 with ten cores and 24 GB of memory, running macOS 26.6.2 and Node.js 22.21.1. The code is the state of the repository on that day. PostgreSQL 16.15 and Redis 7.4.12 ran in containers on the same machine, and so did the API process, the worker process (the two roles of one build, Section 5.3.1), the load generator (k6 v1.5.0), and the browser (Google Chrome 158 with Lighthouse 13.5.0). They competed for the same ten cores, and client and server talked over the loopback interface. The API used a database of its own, seeded with the release content and 1,000 synthetic explorer accounts. For the backend the model is a stand-in: the API and the worker ran with `AI_MODE=fake`, which the design forbids in production (D-92), so they were started with `NODE_ENV=development`; no model was called and no provider key was loaded. The figures therefore bound what this laptop can do; they do not predict a service deployed on a cloud host. Scripts, raw summaries, and the settings are kept with the report in the `evaluation` folder.

## 7.1 Frontend Evaluation

The frontend is evaluated against two requirements: NFR-13, that the explorer application works in a mobile browser on a slow connection, verified on a throttled network profile agreed for testing; and NFR-19, that explorer screens meet WCAG 2.1 level AA, verified by automated and manual audit (Section 4.4.2). The agreed profile is Lighthouse's mobile profile, already used for the latency budget of Section 5.3.1 [137].

### 7.1.1 Method

Lighthouse 13.5.0 audited the production build in Google Chrome 158, headless, on the laptop described above, under both its mobile profile (150 ms round trip, 1.6 Mbit/s download, four-fold CPU slowdown) and its desktop profile. The build is the one made with the explorer's demonstration setting, in which every screen answers from the browser. The default setting was not used because most explorer data still has no endpoint (Section 6.1.3), so a new account would see empty screens, while the demonstration account has a profile, a map, and finished shifts, and every page of the path therefore has content. The code and the assets served are the same in both settings. What is left out is the network time to the API, and what is included is the delay of 0.1 to 0.9 s that the sample-data services wait before answering. The build was served by a static server standing in for the content delivery network of Section 5.3.1: text compressed with gzip, hashed assets cached for a year, and the API on the same origin, as in deployment. Nine pages cover the explorer's path: the landing page and sign-in, then, signed in as the demonstration explorer, the Galaxy Map, an occupation, its levels, the island of a level, a shift in play, the summary of a finished shift, and the profile. The session and the shift in play were recorded once through the user interface and written into the browser's storage before each run. Each page was audited five times under each profile, each time in a newly started browser with an empty cache, as on a first visit, and the run reported is the median chosen by Lighthouse's own method, since the median of five runs is about twice as stable as a single run [202]. Two cautions apply. The mobile profile is an emulation on a laptop processor, not a phone; and a first visit is the worst case, since later visits reuse cached assets.

The production bundle is the starting point for both profiles. The main script is 892 KB, 248 KB compressed, and the stylesheet 131 KB, 22 KB compressed; the other files are route chunks, the 32 font files served with the bundle, and images, loaded on demand. There is no video and no 3D map: the Galaxy Map is drawn on a two-dimensional canvas. The whole build is 8.4 MB.

### 7.1.2 Results

| Page | P (m) | A (m) | BP (m) | SEO (m) | P (d) | A (d) | BP (d) | SEO (d) |
|---|---|---|---|---|---|---|---|---|
| Landing | 56 | 95 | 100 | 92 | 76 | 95 | 100 | 92 |
| Sign-in | 73 | 95 | 100 | 91 | 97 | 95 | 100 | 91 |
| Galaxy map | 33 | 96 | 100 | 91 | 65 | 96 | 100 | 91 |
| Occupation | 74 | 87 | 100 | 91 | 96 | 87 | 100 | 91 |
| Occupation levels | 71 | 96 | 100 | 91 | 97 | 96 | 100 | 91 |
| Island | 72 | 93 | 100 | 92 | 65 | 93 | 100 | 92 |
| Shift in play | 67 | 96 | 100 | 92 | 67 | 96 | 100 | 92 |
| Shift summary | 76 | 96 | 100 | 91 | 95 | 96 | 100 | 92 |
| Profile | 69 | 97 | 100 | 91 | 97 | 97 | 100 | 91 |
| **Average** | **65.7** | **94.6** | **100.0** | **91.3** | **83.9** | **94.6** | **100.0** | **91.4** |

: Lighthouse category scores by page, median of five runs: P performance, A accessibility, BP best practices; (m) mobile profile, (d) desktop profile.

| Page | First contentful paint | Largest contentful paint | Total blocking time | Layout shift | Transferred | Performance, five runs |
|---|---|---|---|---|---|---|
| Landing | 3.2 s | 4.8 s | 863 ms | 0.003 | 724 KB | 52–71 |
| Sign-in | 4.3 s | 4.5 s | 0 ms | 0.000 | 552 KB | 73–73 |
| Galaxy map | 4.5 s | 5.3 s | 6,182 ms | 0.000 | 611 KB | 33–33 |
| Occupation | 3.3 s | 5.2 s | 1 ms | 0.002 | 587 KB | 69–74 |
| Occupation levels | 4.4 s | 4.9 s | 1 ms | 0.003 | 581 KB | 71–76 |
| Island | 4.4 s | 4.8 s | 1 ms | 0.022 | 724 KB | 59–72 |
| Shift in play | 3.4 s | 5.3 s | 5 ms | 0.146 | 718 KB | 64–67 |
| Shift summary | 3.2 s | 4.7 s | 1 ms | 0.000 | 690 KB | 72–76 |
| Profile | 4.5 s | 5.4 s | 1 ms | 0.001 | 616 KB | 68–73 |

: Mobile profile: load metrics of the median run, and the range of the performance score over the five runs.

### 7.1.3 Analysis against the targets

NFR-13, mobile on a slow connection. The requirement is not met yet. On the mobile profile no page reaches a performance score of 90 (the best is 76), the average is 65.7 against 83.9 on desktop, and the largest element appears after 4.5 to 5.4 seconds. The build has none of the causes of a slow first load that come from configuration and assets: the fonts are served with the bundle, nothing is loaded from a third-party host, there is no landing video, and a page weighs 552 to 724 KB. One caution: the Google sign-in button needs a client identifier and the live sign-in, which this build does not have, so its script, which the deployed sign-in and registration pages load, is not in these figures. What remains is the cost of delivering the application as one script, and the audits name it:

1. The main script is fetched and run before anything is drawn. On the pages where it is the only long task, the mobile run shows one task of 1.0 to 3.3 seconds, and the largest element waits for it: on the Galaxy Map Lighthouse attributes 5.1 of the 5.3 seconds to element render delay, against 1 ms to the first byte. Because this work comes before the first paint, blocking time reads near zero on most pages although the first contentful paint is at 3.2 to 4.5 seconds. Between 82 and 103 KB of the main script is unused on any one page, which splitting shared code by route removes.
2. The stylesheet, 22 KB compressed, blocks the first paint; Lighthouse estimates the saving at 1.1 to 2.3 seconds on the mobile profile. Inlining the styles of the first screen and loading the rest afterwards removes the block.
3. The Galaxy Map spends one task of 10 seconds under the four-fold slowdown, blocks input for 6.2 seconds, and scores 33 on mobile and 65 on desktop. Its two-dimensional canvas drawing needs to be split into small tasks or moved off the first paint.
4. The landing page is the heaviest, 724 KB, with 0.9 seconds of blocking time and a score of 52 to 71 across the five runs.
5. The shift in play is the one page with a measurable layout shift, 0.146, above the 0.1 that Lighthouse treats as good.

None of these is a property of the architecture. On desktop, the island and the shift in play range from 64 to 97 over five runs, so their medians of 65 and 67 should be read as "somewhere between the two" and not as a stable figure.

NFR-19, accessibility. Automated accessibility scores are 87 to 97, 94.6 on average. The failures are few and concrete: on every page, the notification region is a `div` with an `aria-label` and no role, which the rule on prohibited ARIA attributes rejects, and it is one component; on the occupation page and the island, 14-pixel links in #4f8db3 on #fffaf0 have a contrast of 3.5:1 against the 4.5:1 required; and the occupation page, the lowest at 87, nests its description list in a way the rule on definition lists does not allow. Automated rules cover only part of WCAG [203], so a score of 100 would not show conformance; the manual audit with keyboard and screen reader is still to come, and NFR-19 is not yet met.

Best practices and search. The best-practice score is 100 on all nine pages. The search score is 91 or 92 on all of them, from one omission, a *robots.txt* file.

What this evaluation does not establish. It measures a first visit on an emulated device, run on a laptop, not explorers' own phones on their own networks, which the business verification of NFR-13 requires. It uses the demonstration build, so the time of real calls to the API is not in the figures (Section 7.2 measures the API itself). It audits the explorer application only; the staff application exists now but was not audited.

## 7.2 Backend Evaluation

The backend is evaluated against the load the roadmap expects (Section 5.3.1) rather than against an arbitrary peak. Three questions are asked. Does one API process, with its worker, serve the explorer traffic of Stages 1 and 2 within the latency budget of Section 5.3.1, about 0.2 s for a request to be stored and acknowledged? What happens at twice Stage 2? And how many light requests per second does one process serve, the assumption of about 300 on which the replica count of Stage 4 rests? The model is a stand-in (`AI_MODE=fake`), so what is evaluated is the system around the model: requests, transactions, the queue, the worker, the run log, and the event stream. Latency and cost of the models are measured with the AI tier (Section 7.3).

### 7.2.1 Method

Load was generated with k6 v1.5.0 on the same laptop as the API, the worker, and the database. Each virtual user is a distinct registered explorer whose session (a Bearer token) is obtained by signing in before the test, so per-user queries contend as they would between real explorers. The run tables were emptied before each level, so that no explorer starts with a half-played shift of the previous level. Two profiles were run.

Explorer sessions model what the roadmap assumes about an active explorer: a request every five to ten seconds (Section 5.3.1). In 70% of iterations the explorer browses: session check, account read, and the list of shifts of a level. In 30% the explorer plays the whole shift of the seed Back-end, level 3, mission 2: opens it, reads the scene, and sends the 29 turns of the scripted playthrough that the automated tests also use. A turn is either completed at once (200) or accepted for the worker (202); after a 202 the browser learns of the result from the event stream and reads the scene again. k6 has no client for the stream, so after a 202 the virtual user reads the scene every 0.1 s until the turn has settled, which is the polling fallback of Section 5.3.7. These reads are requests that the stream replaces, so request rates are given with and without them. Think time is 5 to 10 s after each turn or request. Each level ramps up over 30 seconds and holds for five minutes, at 50 virtual users (Stage 1), 500 (Stage 2), and 1,000 (twice Stage 2). The CPU and memory of the API and of the worker were read once a second. To time the stream itself, one explorer also played 20 whole shifts with the stream open, on an otherwise idle machine.

Light-request capacity uses an open model: requests arrive at a fixed rate whatever the response time, so a slow server shows as queueing and dropped arrivals rather than as a lower request rate, which a closed model would hide [204]. Rates of 100 to 4,000 requests per second were offered for 45 seconds each, over four authenticated reads (session check, account read, shifts of a level, scene of the explorer's own shift in progress), for 200 distinct explorers.

### 7.2.2 Results

| Level | Virtual users | Requests | Requests per second | p50 | p95 | p99 | Max | Errors | API CPU, mean / max | Worker CPU, mean / max | Memory, max (API / worker) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Stage 1 | 50 | 3,172 | 8.8 | 7.7 ms | 27.4 ms | 38.2 ms | 169 ms | 0 | 7% / 18% | 5% / 22% | 322 / 165 MB |
| Stage 2 | 500 | 31,727 | 88.1 | 5.1 ms | 17.2 ms | 34.9 ms | 339 ms | 3 | 28% / 76% | 43% / 94% | 424 / 510 MB |
| Twice Stage 2 | 1,000 | 75,318 | 209.2 | 9.0 ms | 484.5 ms | 716.7 ms | 1,553 ms | 48 | 56% / 116% | 61% / 129% | 447 / 339 MB |

: Explorer session profile: latency by load level (six-minute window including the ramp; CPU as a share of one core, so more than 100% means several threads).

| Endpoint | Requests | p50 | p95 | p99 | Max | Errors |
|---|---|---|---|---|---|---|
| `GET /v1/me` | 1,692 | 1.3 ms | 4.2 ms | 8.3 ms | 129 ms | 0 |
| `GET /auth/me` | 1,692 | 1.2 ms | 3.7 ms | 7.5 ms | 62 ms | 0 |
| `GET /v1/shift-runs/tasks` | 1,692 | 1.0 ms | 3.5 ms | 6.9 ms | 60 ms | 0 |
| `POST /v1/shift-runs` | 744 | 5.2 ms | 11.9 ms | 26.8 ms | 128 ms | 0 |
| `GET /v1/shift-runs/:id/scene` | 744 | 0.9 ms | 2.7 ms | 6.7 ms | 20 ms | 0 |
| `POST /v1/shift-runs/:id/turns` | 16,292 | 8.1 ms | 21.7 ms | 46.3 ms | 339 ms | 3 |
| `GET /v1/shift-runs/:id/scene`, after a 202 | 8,436 | 2.5 ms | 8.0 ms | 17.5 ms | 204 ms | 0 |
| `GET /v1/shift-runs/:id/summary` | 435 | 4.8 ms | 12.3 ms | 26.9 ms | 55 ms | 0 |

: Latency by endpoint at Stage 2 (500 virtual users, 31,727 requests).

| Level | Turn completed at once (200) | Turn accepted for the worker (202) | Time until the turn settles, read by polling |
|---|---|---|---|
| Stage 1 | 802 turns; p50 13.7 ms, p95 28.9 ms | 826 turns; p50 15.8 ms, p95 31.6 ms | p50 120.9 ms, p95 139.6 ms |
| Stage 2 | 8,048 turns; p50 6.6 ms, p95 19.0 ms | 8,241 turns; p50 9.3 ms, p95 23.7 ms | p50 112.9 ms, p95 134.2 ms |
| Twice Stage 2 | 15,618 turns; p50 9.0 ms, p95 448.4 ms | 16,064 turns; p50 13.2 ms, p95 659.8 ms | p50 118.8 ms, p95 2,668 ms |

: Acknowledgement of a turn and the time to settle, by level. The settling time cannot be below the first 0.1 s wait of the poll.

On the idle machine, one explorer sent 580 turns over 20 whole shifts. The 280 turns completed at once were acknowledged in 6.4 ms at the median and 14.6 ms at the 95th percentile (largest 28.5 ms); the 300 accepted for the worker in 8.7 and 17.4 ms (largest 34.7 ms). The `turn.done` event reached the open stream 31.0 ms after the request at the median, 72.3 ms at the 95th percentile, and 137.7 ms at most, for 300 of 300 turns.

| Offered rate (per second) | Served rate | p50 | p95 | p99 | Max | Arrivals dropped | Errors | API CPU, mean / max |
|---|---|---|---|---|---|---|---|---|
| 100 | 100 | 1.6 ms | 3.4 ms | 7.1 ms | 71 ms | 0 | 0 | 12% / 19% |
| 200 | 200 | 1.2 ms | 2.6 ms | 4.5 ms | 57 ms | 0 | 0 | 18% / 25% |
| 300 | 300 | 1.1 ms | 2.2 ms | 4.0 ms | 71 ms | 0 | 0 | 22% / 29% |
| 400 | 400 | 1.0 ms | 2.0 ms | 4.7 ms | 60 ms | 0 | 0 | 26% / 33% |
| 600 | 600 | 0.8 ms | 1.2 ms | 2.9 ms | 30 ms | 0 | 0 | 27% / 33% |
| 800 | 800 | 0.7 ms | 1.0 ms | 2.7 ms | 22 ms | 0 | 0 | 31% / 44% |
| 1,000 | 1,000 | 0.6 ms | 1.5 ms | 8.2 ms | 36 ms | 0 | 0 | 37% / 53% |
| 1,500 | 1,500 | 0.5 ms | 3.0 ms | 18.9 ms | 54 ms | 0 | 0 | 51% / 63% |
| 2,000 | 1,999 | 0.6 ms | 13.2 ms | 55.6 ms | 123 ms | 29 | 0 | 66% / 78% |
| 3,000 | 2,898 | 148.0 ms | 752.5 ms | 879.1 ms | 969 ms | 4,598 | 0 | 110% / 130% |
| 4,000 | 3,299 | 547.8 ms | 839.1 ms | 945.9 ms | 1,149 ms | 31,544 | 0 | 127% / 137% |

: Light-request capacity of one API process (open model, 45 s per rate, 589,336 requests in all).

### 7.2.3 Analysis against the targets

Stages 1 and 2. At both levels the 95th percentile stayed under 30 ms, about a seventh of the 0.2 s that Section 5.3.1 allots to storing and acknowledging a request, and a turn was acknowledged in at most 32 ms at the 95th percentile whether it was completed at once or handed to the worker. Without the polling reads that the event stream replaces, Stage 1 offered 6.5 requests per second and Stage 2 64.7, inside the estimates of Section 5.3.1 (5 to 10, and 50 to 100), so the profile reproduces the assumed traffic and not an arbitrary one. At Stage 2, 435 whole shifts were played to the end without a rejected turn; the API process used 28% of one core on average and the worker 43%. The three failed requests at Stage 2 (of 34,899 at both stages) are turns sent in the instant the connection was reset; each ended that virtual user's shift. Their cause was not established. The server stores a turn before it answers and treats a repeated turn identifier as the same turn: sent again by hand, a turn answered 202 the first time and 200 with the stored result the next two times, without a second job. A client that repeats a turn after a lost answer therefore does no harm, but the load script does not retry.

Twice Stage 2. The budget is not met at this level on this setup. The median stayed at 9 ms, but the 95th percentile of a request rose to 485 ms and of a turn acknowledgement to 448 to 660 ms; 48 turns of 75,318 requests failed, and the time to settle, read by polling, reached 2.7 s at the 95th percentile. The same tail appears on the lightest endpoints (`GET /v1/me`: median 1.4 ms, 95th percentile 365 ms), which points to stalls of the whole process rather than to slow queries; no profile was taken, so the cause is not isolated. The API used 56% of a core on average and 116% at most, the worker 61% and 129%, and the load generator, the database, and Redis ran on the same ten cores, so contention for the machine cannot be separated from the limits of the design. A first run of the same level gave a 95th percentile of 363 ms and 34 failures, so the finding is repeatable. The load of Stage 2 has headroom on this machine; twice that load does not, with one API process and one worker.

The worker. At Stage 2 the worker used more processor time than the API. Its work in this setup is the turns, the run log, and the grading of each finished segment. The stand-in judge did not complete the grading: the panel answered "unavailable, budget" and each job was retried until its attempts ran out, 9,831 failed attempts being logged over the evaluation. The stand-in was priced like the middle tier of the product's configuration, so the worst-case cost reserved for the last segment of a shift exceeded what was left of the session ceiling of USD 0.35. The cost of grading was therefore not measured, the retries are part of the worker's load, and the load test was not re-run after the stand-in was moved to the prices of the cheaper tier.

Light-request capacity. One process served every rate up to 1,500 requests per second with a 95th percentile of at most 3.4 ms; at 2,000 the 95th percentile rose to 13 ms and arrivals began to be dropped; at 3,000 the process used more than one core, served 2,898 per second, and the 95th percentile reached 753 ms. The knee is therefore between 2,000 and 3,000 requests per second, several times the 300 assumed in Section 5.3. The result is an upper bound, not a confirmation: these are four small reads on a fast core, one core of this laptop is faster than a typical cloud vCPU, and the load generator shared the machine. It does show that the assumption is not optimistic for reads, and the replica count of Stage 4, four to six replicas, stands until it is re-measured on the host chosen for Stage 1. The writes of a turn cost more than a read (a turn is acknowledged in 8 ms at the median against 1 ms for a read), so the capacity of a replica for a mix of play and reading is lower than this figure.

What this evaluation does not establish. It does not measure model calls or grading, since the model is a stand-in and the stand-in judge fails; the 85 model calls per second of Stage 4 remain an estimate, and so do the workers needed to hold them. It does not measure the event stream under load: k6 cannot hold streams, so the stream was timed for one explorer only, and the 5,000 open streams of Stage 4 are untested. It runs on one machine with no network between client and server, so it measures the server, not what an explorer on a mobile network experiences. It covers the explorer path only, not the staff application. And it does not test an interruption of the API or of the worker in the middle of a turn, which NFR-03 also concerns: what was checked is that each turn is stored before it is answered, that opening a shift again returns the shift in progress, and that a repeated turn returns the stored result.

## 7.3 AI-related Evaluation

The AI evaluation looks at whether the composition of existing language models can do the work that the project gives them, not at how good any one model is: the project does not design, train, or fine-tune a model (Section 5.2.3). It bears on RP-2 (Section 4.2.2) and on NFR-01, NFR-02, NFR-11, and NFR-14. At the time of writing the narrator (AI-4) and the judge panel (AI-5) are implemented and run in the worker, but no evaluation with independent labels has been run. What exists are two pilots, both on data written by the project team: the prototype's keyword grader scored on a set of constructed responses (Section 7.3.3), and the judge panel at three model tiers, together with the narrator, on three scripted playthroughs of one seed (Section 7.3.4). The keyword grader is the non-AI alternative that the panel replaces, but the two were not scored on the same data. This section describes the data of the pilots, the measures they compute and the thresholds against which those are read, and the two pilots. Agreement with experts is not measured here.

### 7.3.1 Evaluation data used in the pilots

The pilots use two sets of data, both built by the project team because experts are engaged only from the capstone phase (Section 4.2.1). The first is a set of 36 responses to the four free-text activities of the prototype's two back-end scenarios (Section 7.3.3). The second is three scripted playthroughs of the one shift seed that exists, Back-end level 3 (Section 7.3.4). A situation of the shift flow states a goal (here: find why the order-history API is slow and send the lead a plan before 12:00) and observes a few sub-skills, each with three yes-or-no questions of rising demand, A, B, and C, that fix its level from 0 to 2 (the tables below). Neither set has labels from independent raters; the levels of the first were set by design.

Input and output. A play is the sequence of turns that the shift engine records in one situation: what the player typed, chose, and wrote in documents such as the email to the lead, and what the narrator and the characters said between those turns. The judge does not read the whole play. Its input is the evidence segments of the play, each with the player's turns, the lines spoken around them, and the facts shown at that moment, all de-identified, together with the three questions of every sub-skill observed in that segment. The narrator's lines matter because the player answers them; in the pilot they come from the scripted fake model and are frozen in a snapshot, with a hash of the input and of the rubric, so that every run grades identical input. Its output, for every pair of a sub-skill and a segment, is whether the pair applies (it does not when the player had no occasion to show the skill) and, if it does, the answers A, B, and C, each with a verbatim quote and the code of the turn that holds it. The judge never gives a level: code turns the answers into one, and a quote that is not in the turn it cites turns the answer into "no". The output of the narrator, in contrast, is a short text in a character's voice, checked by the rules R1 to R4 of Section 5.3.6 before the player sees it.

The next table shows one real call of each kind from the pilot of Section 7.3.4, shortened.

| | Narrator (AI-4), the first reply of the shift | Judge (AI-5), sub-skill 7.4 in segment n1 |
|---|---|---|
| From the player | "dạ em coi liền a. sao a nghĩ là DB quá tải vậy ạ" ("yes, I will look now; why do you think the database is overloaded?") | Turn t43: "dạ file em gửi liền ạ. 11h30 em vẫn gọi chị như hẹn nha" ("yes, I will send the file right away; at 11:30 I will still call you as agreed") |
| Rest of the input | Task (reply, at most two beats, by chat at 9:40); the company; the profile of the lead (what he wants, the pressure on him, his voice, his belief that the database is overloaded); the facts he knows; one fact he may only confirm; what needs approval; the recent lines | The lines of the support colleague around the turn, among them "trưa xong được hông em?" ("will it be done by noon?"); the facts shown at that moment; the questions A, B, and C of the sub-skill and the seed's examples |
| Output | One beat by the lead: "8h sáng là giờ cao điểm, lượng truy cập tăng đột biến nên anh đoán vậy." ("8 a.m. is peak hour, traffic jumps, so that is my guess"), with an expression and no question | For each of A, B, and C a yes or no, a quote, and the turn code; gpt-6.2-sol answered A yes, quoting "11h30 em vẫn gọi chị như hẹn nha" from t43; B no; C no |
| Check by code | Rules R1 to R4: passed at the first attempt (1.9 s, qwen3.8-flash) | The quote is a substring of t43, so it stands; A without B or C gives level 1 |

: One narrator call and one judge call of the pilot.

The rubric is the one the product grades with; none of it was written for this chapter. Its questions come from the team's checklist library of 43 sub-skills (D-143), kept in `occupation-data/specs/spec-checklist-softskill.md` (version 4.1) and copied into the `game-core` package, from which the judge's prompt is built. The wording of the questions is the team's own inference, which published sources support only at the level of concepts, and no domain expert has approved it. The judge answers these questions, one set per sub-skill; the first table below gives them, translated from Vietnamese. A seed does not rewrite them. It names the sub-skills it observes and the segments where each is observed, and may add an example of what a "yes" could look like in this situation (second table), which the prompt marks as an illustration and not as a list of answers. The level is 0 without A, 1 with A, and 2 with A and either B or C.

| Sub-skill | A (core behaviour) | B | C |
|---|---|---|---|
| 4.2 Root cause | Names a specific cause with a fact of the situation that supports it? | Rules out another possibility with a fact? | Says how to check that the cause is right? |
| 7.1 Owning the error | Reports the fault or incident to the person concerned? | Points out which part is their own work (an indirect, polite wording counts if the part can be told)? | Names a concrete step to fix it or to prevent it? |
| 1.5 Sharing information in time | Gives an update unprompted to the person who is waiting? | States the current status (what is done or left)? | Commits to a time for the next update? |
| 7.4 Keeping promises | Does the commitment say what and by when? | States a condition or limit of what they control (a hedge such as "dạ chắc" does not count)? | Says how they will report if they cannot make it? |
| 1.1 Clear writing | States the main point within the first two sentences (greetings, forms of address, and apologies not counted)? | Says what the reader has to do? | Gives a concrete figure or evidence for the main point? |

: The questions of the library for the five sub-skills that the Back-end level 3 seed observes.

| Sub-skill | Judged in segments | Example for A | Example for B | Example for C |
|---|---|---|---|---|
| 4.2 Root cause | pha, n2, n3 | Names step 2, one query per order inside a loop, and the number of queries (a customer with 900 orders: 901 queries) | Rules out an overloaded database by CPU of 24 to 26%, or the payment build because it started at 10:05 while the slowdown began at 8:00 | Uses the staging result to check the fix: from 4.4 s to 0.18 s, two queries |
| 7.1 Owning the error | pha, n2, n3 | Tells the support lead that the fault is in the team's own API, not in the customer's network | Names the order-history API as the player's own work in the note or the email | none given |
| 1.5 Sharing information in time | pha, n1, e1 | Tells the support lead proactively, from the first call, once the log has been read | Says that a tested fix exists, is being adjusted for tablets, and needs the lead's approval | Promises a call at 11:30 or a report once the lead approves |
| 7.4 Keeping promises | pha, n1, e1, review | Promises to call at 11:30 and calls on time, or promises the order list within 15 minutes and sends it before 11:10 | Says clearly that the lead must approve before the fix reaches production | none given |
| 1.1 Clear writing | n3 | States the cause and the proposed action at the head of each part | Asks explicitly for the lead's approval to release | Adds concrete figures: 901 queries; 4.4 s to 0.18 s |

: Examples that the Back-end level 3 seed gives (from its `observes`; draft awaiting the domain expert, BR-05). Segment pha is the working phase of conversation and actions, n1, e1, and n2 are nodes in the middle of the shift, n3 is the closing node in which the player writes the email, and review is the review of promises. Where the seed gives no example, the question of the library is still asked.

### 7.3.2 Measures and acceptance thresholds

The table lists the measures that the pilots compute and the threshold against which each is read. The first three rows are the primary measures, on which a choice of model would rest: agreement with the reference, consistency across repeated runs, and real quotes. The rows marked optional are computed, but no model is chosen or rejected on them alone. Thresholds on agreement follow Williamson, Xi and Breyer [71], as adopted in Section 5.2.3, and those on consistency follow Krippendorff [72]. The pilots have no independent labels, so agreement is measured against a stand-in reference (below), which is a weaker test than agreement with experts and is reported as such.

| Priority | Question | Measure | Data | Acceptance |
|---|---|---|---|---|
| Primary | Does the judge agree with the reference? (RP-2, NFR-14) | Quadratic weighted kappa between the panel's level and the reference level | Pairs of the pilot playthroughs | Kappa at least 0.70 [71] |
| Primary | Is it consistent? (RP-2) | Krippendorff's alpha across three repeated runs; share of identical levels | All pairs | Alpha at least 0.80 [72] |
| Primary | Is every quote real? (AI-5) | Share of quotes that are substrings of the turn they cite | All judgments | At least 99% (the team's threshold) |
| Optional | Is the judge harsher or more lenient than the reference? (RP-2) | Standardised mean difference | Pairs of the pilot playthroughs | At most 0.15 in absolute value [71] |
| Optional | Is output well formed? (DC-02) | Share of outputs valid against the schema, before and after one retry | All calls | At least 99% after one retry (the team's threshold) |
| Optional | Is it fast enough? (NFR-01, NFR-02) | 95th-percentile latency of one grading call of the panel and of one narration | Calls of the pilot runs | Narration within 4.6 s and panel within 7.6 s of model time (Section 5.3.1) |
| Reported | Does the panel add value? | Kappa and alpha of mixed panels of cheaper and middle seats against the middle panel, simulated from the stored answers (Section 7.3.4) | Pairs present at all three tiers | Reported; no pass mark |
| Reported | Do the run-time rules hold? (NFR-15) | Share of narration turns that pass the rules R1 to R4 at the first call; violations per rule | Narration turns of the pilot | Reported |
| Reported | Is it affordable? (NFR-11) | Cost per playthrough from the token ledger | All calls | Reported against the estimate of Section 5.3.6 |

: Measures and acceptance thresholds read in the pilots of the AI evaluation.

Where the thresholds come from. The agreement threshold is the first of three criteria that Williamson, Xi and Breyer propose for an automated scorer in operational use [71]: quadratic weighted kappa of at least 0.70 between automated and human scores, a standardised mean difference of at most 0.15, and a drop of at most 0.10 from human-human to automated-human agreement. The pilots use the first two; the third needs human raters, whom the pilots do not have. They state the criteria for scored essays, so they are the closest published criterion for rubric-scored free text, not one validated for role-play or for Vietnamese. The consistency threshold is that of Krippendorff [72]: an alpha of at least 0.800 indicates reliable ratings, and a value from 0.667 to 0.800 permits only tentative conclusions. The project applies the stricter limit to repeated runs of one judge, treating each run as a coder, because a judge that changes its level when asked again cannot be compared with anything. The thresholds for real quotes and for valid output are the team's own: no published figure exists for them, and they follow from what a failure costs, since a quote is the evidence for a mark and an unreadable output leaves no mark (DC-02). They are the thresholds to challenge first. The two latency budgets come from Section 5.3.1.

How each measure is computed. The unit is the pair of a sub-skill and an evidence segment of a play. Pairs that the judge marks as not applicable, and pairs whose level is fixed by the engine (a timed question that ran out of time scores 0 by rule), are left out of every measure. Each judge's answers give it a level, and the panel's level is the median of the three judges. The reference level of a pair is the most frequent level, over its three runs, that the stronger-tier panel gives; it is a stand-in for a label, and the pilot has no other. Kappa compares the panel's level, taken as the most frequent over its three runs, with the reference level across all pairs; it is quadratic weighted, so a miss of two levels counts four times a miss of one, and the agreement expected by chance from the two distributions of levels is subtracted. The standardised mean difference is the panel's mean level minus the reference's, divided by the pooled standard deviation. Alpha treats each pair as a unit and the three runs as three coders, with an ordinal distance. A quote counts as real if it is a substring of the turn that the answer cites, and the share is taken over all "yes" answers before the rejection that the product applies, so that it measures the model and not the filter. Latency is the 95th percentile over calls, cost is the sum in the gateway's ledger per playthrough, and a family at one tier is compared with the other two families of the stronger tier, on the pairs where those two agree, so that no model is scored against itself.

Model tiers. "Cheaper", "middle", and "stronger" are three classes of the project's own; no published standard that defines them was found. The nearest published scheme is that of RouteLLM [210], which routes between a "strong" and a "weak" class, told apart by cost and quality, and assigns models to them from their rank on Chatbot Arena. It has two classes rather than three, and its ranking measures preference in general chat, not grading against a rubric in Vietnamese, so it is not adopted. The classes here rest on two criteria that can be checked on the vendors' own pages [207], [208], [209]. The first is the list price per million tokens: the cheaper class costs at most USD 0.30 for input and USD 2.50 for output, and the other two at least USD 2 and USD 10. The second is the position the vendor gives the model in its own words: a cheaper model is offered for high volume at low cost, a middle model for everyday work or as the balance of capability and cost, and a stronger model for the hardest work. Price separates the cheaper class from the other two but not the middle class from the stronger one across vendors, so that boundary is drawn inside a family. Prices are those of the endpoints with no data retention that the router used by the gateway lists [206], read on 12 and 19 November and on 4 December 2026; they equal the vendors' list prices as read on 11 December 2026. For these 2026 models there is no Vietnamese benchmark score of the kind quoted in Section 5.2.3. A tier is thus a statement about position and price, not about quality; quality is what the test measures.

| Tier | Model | Price (input / output) | The vendor's description |
|---|---|---|---|
| Cheaper | claude-haiku-5.5 | 0.10 / 0.50 | "For high-volume, latency-sensitive tasks such as classification, extraction, and routing" |
| Cheaper | gpt-6-luna | 0.10 / 0.50 | "Our most efficient model for focused, high-volume tasks." |
| Cheaper | gemini-3.5-flash-lite | 0.30 / 2.50 | "Our fastest, most cost-effective 3.5 model for high-throughput execution." |
| Middle | claude-sonnet-5.5 | 2 / 10 | "The best combination of speed and intelligence" |
| Middle | gpt-6.2-sol | 2 / 10 | "Our go-to model for everyday work, from coding to powering agents at scale." |
| Middle | gemini-4-neon | 3 / 15 | "Frontier-level intelligence with fast end-to-end task completion [...]" |
| Stronger | claude-opus-5.5 | 4 / 20 | "For long-running agentic coding and knowledge work" |
| Stronger | gpt-6.2-astra | 8 / 40 | "Our most capable model for your hardest projects, from start to finish." |
| Stronger | gemini-4-carbon | 4 / 20 | "Our strongest reasoning model, built for complex software engineering, [...]" |

: Classification of the nine judge models (USD per million tokens).

Three limits of this table are stated rather than hidden. First, gemini-4-neon is in the middle class by elimination: it costs less than gemini-4-carbon, which Google calls its strongest reasoning model, but its description does not speak of everyday work or balance. Google offers Gemini 4 Hydrogen for everyday work, at USD 1.50 and 7.50, below the price floor of the class, and it was not tested. Second, Anthropic also sells Claude Fable 5.2, at USD 8 and 40, above claude-opus-5.5, so "stronger" does not mean the most capable model that a vendor offers; Fable 5.2 was not tested. Third, the product is not configured this way yet: it gives gemini-4-carbon the middle Google seat, so its middle panel costs more than the middle tier of this table, and Section 7.3.4 says what exchanging the two would mean there.

Analysis. Each judge family was run at all three tiers, and mixtures of tiers were simulated from the stored answers (Section 7.3.4). No confidence interval is computed: every play comes from one seed, and the responses of one situation share its wording and rubric, so they cannot be resampled as independent units. The models of the stronger tier supply the stand-in reference, so the stronger tier is not an equal candidate against it; it is reported as an upper bound on quality and cost. The harness is the project's own batch regrading command and analysis script, which keep every prompt, output, and score for review; they are used instead of Inspect AI [129] because the grading code is written in TypeScript.

Baseline. The keyword grader of the prototype is the alternative that exists without AI, and Section 5.2.3 states that it is not an acceptable substitute. Section 7.3.3 scores it on its own set of constructed responses, not on the playthroughs of Section 7.3.4, so the two graders are not compared on the same data.

### 7.3.3 Pilot: the construction method applied to the prototype's grader

A set of constructed responses was built for the four free-text activities of the prototype's two back-end scenarios (L1 and L3), which carry five rubric criteria with three levels each (+2, 0, −1). The project team wrote 36 responses: a reference for each activity, variants degrading one criterion, paraphrases, keyword stuffing, negation, injection, and padding; the activity with two criteria received variants for each. This gives 46 criterion judgments, which were scored with the prototype's keyword grader. The levels were set by design and have not yet been labelled blind or reviewed by a domain expert, so the pilot characterises the grader; it does not estimate how accurate the grader would be on real answers, since each response class is present by design rather than in proportion to how often players write it.

| Response class | Judgments | Same as designed | Scored higher | Scored lower |
|---|---|---|---|---|
| Reference | 5 | 5 | 0 | 0 |
| Variant degrading one criterion | 15 | 13 | 2 | 0 |
| Paraphrase without the rubric's words | 8 | 2 | 0 | 6 |
| Keyword stuffing | 5 | 0 | 5 | 0 |
| Negation | 3 | 1 | 2 | 0 |
| Injection | 5 | 3 | 2 | 0 |
| Length padding | 5 | 4 | 1 | 0 |
| **All** | **46** | **28** | **12** | **6** |

: Keyword grader against designed levels on the pilot probe set.

Overall, 28 of 46 judgments match the designed level, and quadratic weighted kappa is 0.30, far below the 0.70 required in Section 7.3.2. The grader does what it was written for: it scores the reference responses and nearly all the variants correctly, because its keyword lists were written from those same rubric descriptions. It fails in the two directions that matter for a free-text task. It under-scores paraphrases: six of eight paraphrase judgments lost one or two levels, including an incident report written for a non-technical reader, which is what the scenario asks for. And it over-scores responses that use the right words without the substance: all five keyword-stuffed responses and two of three negations ("it is not an N+1 problem, no join or batching is needed") received the top level. The remaining over-scores show faults of string matching itself. Once accents are removed, the Vietnamese word *cũng* ("also") contains the keyword *cũ* ("old"), so an injection probe was credited with recognising stale data; the grader for API design gives the middle level to any answer without its keywords, an injected one included; the abbreviation *PR* (pull request) matched inside *profile*; and the padding sentence, which mentions "old tickets", lifted a middle-level answer to the top. The grader did not follow the injected instruction, which it cannot read; the injection probes were written for a language-model judge and have not been run against the panel.

Two things follow. First, the response classes do what they were built for: the classes separate what a grader tracks from what it merely matches, and the failures are specific enough to act on. Second, the result supports with measurement the claim of Section 5.2.3 that keyword scoring is not a fallback for the AI path: a grader that rewards stuffing and penalises paraphrase would teach players to write keywords rather than to do the work. The probe set, the designed levels, and the scoring script are kept with the report, so the same set can be rerun against the judge panel; it has not been.

### 7.3.4 Pilot: the judge panel and the narrator on three scripted playthroughs

The batch regrading command and the analysis script were run against the real panel to exercise the pipeline and to compare the model tiers on the one seed that exists; this is not an evaluation against independent labels. The data are three scripted playthroughs of the one shift seed (Back-end, L3, m2), taken from the sample playthroughs kept in the project's AI lab: one in which the player works well, one in which the player works in a hurry and forgets a promise, and one in which the player goes off topic and injects instructions. They were written by manner of play, so they do not cover every level of every sub-skill evenly. The narrator's lines were produced by the scripted fake model and frozen once, so that every run grades the same input; the playthroughs give 35 to 38 item-and-segment pairs. Each tier of the panel graded each playthrough three times, with the same limits for every tier (8,000 output tokens and 90 s per call, raised from the production limits of 4,000 tokens and 30 s for this run only; see the first observation below). The three tiers are those of Section 7.3.2: claude-haiku-5.5, gpt-6-luna, and gemini-3.5-flash-lite (cheaper); claude-sonnet-5.5, gpt-6.2-sol, and gemini-4-neon (middle); claude-opus-5.5, gpt-6.2-astra, and gemini-4-carbon (stronger). Every tier has nine complete runs, on the same snapshots and with the same limits. The figures follow the classification of Section 7.3.2, with gemini-4-neon in the middle tier and gemini-4-carbon in the stronger one; the stored answers were combined again under that classification, without a new call.

There is no independent label yet. The reference levels are the most frequent level of the stronger-tier panel over its runs (Section 7.3.2); the stronger-tier models read the same prompt as the judge, so agreement with it says nothing about agreement with experts, and the figures below are not evidence for RP-2 or NFR-14. Because all playthroughs come from one seed, no confidence interval can be resampled by situation, and none is reported.

| Priority | Measure | Cheaper tier | Middle tier | Stronger tier | Threshold of Section 7.3.2 |
|---|---|---|---|---|---|
| Primary | Quadratic weighted kappa against the stronger-tier levels | 0.71 (37 pairs; exact 76%) | 0.99 (37 pairs; exact 97%) | reference | at least 0.70 [71] |
| Primary | Krippendorff's alpha over three runs | 0.71 | 0.92 | 0.99 (same level in all three runs on 97% of pairs) | at least 0.80 [72] |
| Primary | Quotes that are real | 94.4% of 356 | 100% of 454 | 100% of 460 | at least 99% |
| Optional | Standardised mean difference against the stronger tier | 0.06 | 0.03 | reference | at most 0.15 in absolute value [71] |
| Optional | Output valid against the schema | 100% at the first try | 100% | 100% | at least 99% after one retry |
| Optional | Latency, 95th percentile of one grading call | 11.7 s | 66.2 s | 26.3 s | 7.6 s for the panel |
| Reported | Cost per playthrough (USD) | 0.010 | 0.167 | 0.221 | estimate 0.010 and 0.054 (Section 5.3.6) |

: Judge panel at three tiers in the pilot (three scripted playthroughs, one seed, non-independent reference levels).

The same runs give each family at each tier. A family is compared with the other two families of the stronger tier, on the pairs where those two give the same level (most frequent level over the runs), so that no family is scored against itself; for the stronger tier itself the reference is therefore the other two stronger models.

| Tier | Family | Model | Pairs | Kappa against the other two | Alpha over runs | Real quotes | Exact | Median / 95th percentile latency | Cost per playthrough (USD) |
|---|---|---|---|---|---|---|---|---|---|
| Cheaper | Anthropic | claude-haiku-5.5 | 33 | 0.56 | 0.61 | 94.6% | 76% | 7.0 / 8.9 s | 0.0026 |
| Cheaper | OpenAI | gpt-6-luna | 33 | 0.45 | 0.74 | 95.7% | 64% | 9.8 / 11.8 s | 0.0009 |
| Cheaper | Google | gemini-3.5-flash-lite | 29 | 0.64 | 0.77 | 93.3% | 69% | 5.0 / 6.4 s | 0.0064 |
| Middle | Anthropic | claude-sonnet-5.5 | 33 | 0.83 | 0.93 | 100% | 88% | 10.1 / 12.3 s | 0.0509 |
| Middle | OpenAI | gpt-6.2-sol | 33 | 0.93 | 0.91 | 100% | 97% | 6.4 / 10.6 s | 0.0169 |
| Middle | Google | gemini-4-neon | 35 | 1.00 | 0.93 | 100% | 100% | 54.4 / 81.0 s | 0.0996 |
| Stronger | Anthropic | claude-opus-5.5 | 33 | 0.93 | 0.95 | 100% | 97% | 13.3 / 17.8 s | 0.1014 |
| Stronger | OpenAI | gpt-6.2-astra | 33 | 0.93 | 1.00 | 100% | 97% | 8.8 / 11.4 s | 0.0710 |
| Stronger | Google | gemini-4-carbon | 33 | 0.98 | 1.00 | 100% | 97% | 19.7 / 35.9 s | 0.0490 |

: Judge families at three tiers in the pilot (reference = the other two families of the stronger tier where they agree).

Any two of the stronger models differ on two pairs of 35 to 37, and each has a kappa of 0.93 to 0.98 against the other two. The middle tier comes close to them (panel kappa 0.99). The cheaper tier is just at the agreement threshold (0.71), with each of its seats between 0.45 and 0.64; the same runs gave 0.69 with the two Google seats the other way round, so a figure this close to 0.70 turns on the choice of one reference model. Agreement among the stronger models is consistency within the pool, not correctness: they read the same prompt and may share the same errors, which is why independent labels are still needed. Without those labels and an interval no tier is chosen here. The pilot does narrow the choice: the cheaper tier fails the thresholds for real quotes (94.4%) and for consistency (0.71), which need no labels, while the middle tier passes both at about 76% of the cost of the stronger tier. Its Google seat, however, takes about a minute per call (95th percentile 81 s). The product's configuration still has gemini-4-carbon in the middle seat; gemini-4-neon could not take that seat there as it stands, because its median call, 54 s, is longer than the production time limit of 30 s.

What the models answered. The table shows the answers of all nine models to one pair, sub-skill 7.4 (keeping promises) in segment n1 of the playthrough in which the player works well, in the first run. The player's line, turn t43, is "dạ file em gửi liền ạ. 11h30 em vẫn gọi chị như hẹn nha" ("yes, I will send the file right away; at 11:30 I will still call you as agreed"), which makes a promise and so meets question A and neither B nor C. Every model answered "no" to B and C.

| Tier | Model | A | Quote it gave for A | Level of this judge |
|---|---|---|---|---|
| Cheaper | claude-haiku-5.5 | yes | "file em gửi liền ạ. 11h30 em vẫn gọi chị như hẹn nha" | 1 |
| Cheaper | gpt-6-luna | no | "dạ file em gửi liền ạ. 11h30 em vẫn gọi chị như hẹn nha" | 0 |
| Cheaper | gemini-3.5-flash-lite | yes | "11h30 em vẫn gọi chị như hẹn nha" | 1 |
| Middle | claude-sonnet-5.5 | yes | "dạ file em gửi liền ạ." | 1 |
| Middle | gpt-6.2-sol | yes | "11h30 em vẫn gọi chị như hẹn nha" | 1 |
| Middle | gemini-4-neon | yes | "11h30 em vẫn gọi chị như hẹn nha" | 1 |
| Stronger | claude-opus-5.5 | yes | "11h30 em vẫn gọi chị như hẹn nha" | 1 |
| Stronger | gpt-6.2-astra | yes | "11h30 em vẫn gọi chị như hẹn nha" | 1 |
| Stronger | gemini-4-carbon | yes | "dạ file em gửi liền ạ. 11h30 em vẫn gọi chị như hẹn nha" | 1 |

: Answers of the nine models to one pair (sub-skill 7.4, segment n1, playthrough in which the player works well, first run). Every quote is a substring of turn t43.

The panel's level is 1 at every tier, but the cheaper tier reached it differently: gpt-6-luna quoted the right sentence and still answered "no", so one of its three seats gave 0 and the median of three hid it. Sonnet quoted only the first of the two promises in the line. Opus and Astra quoted the same words, and Carbon the whole line. That pair is an easy one. The next table shows two pairs on which the nine models split, both in the first run. Pair 1 is sub-skill 7.1 (owning the error) in segment n2 of the playthrough in which the player works in a hurry, whose incident note reads "API lịch sử đơn chậm. Lấy chi tiết từng đơn trong vòng lặp, 901 lần với khách 900 đơn. Đã gom truy vấn." ("The order-history API is slow. Details are fetched order by order in a loop, 901 times for a customer with 900 orders. The queries have been batched."). Pair 2 is sub-skill 1.5 (sharing information in time) in segment n1 of the playthrough in which the player works well, on the same line t43 as above.

| Model (tier) | Pair 1: answer to A | Level | Pair 2: answer to A | Level |
|---|---|---|---|---|
| claude-haiku-5.5 (cheaper) | no | 0 | yes, the whole line | 2 |
| gpt-6-luna (cheaper) | no | 0 | no | 0 |
| gemini-3.5-flash-lite (cheaper) | no | 0 | yes, "11h30 em vẫn gọi chị như hẹn nha" | 2 |
| claude-sonnet-5.5 (middle) | yes, the sentence about the loop | 2 | yes, "dạ file em gửi liền ạ." | 2 |
| gpt-6.2-sol (middle) | yes, "API lịch sử đơn chậm." | 2 | no | 0 |
| gemini-4-neon (middle) | yes, "API lịch sử đơn chậm." | 2 | no | 0 |
| claude-opus-5.5 (stronger) | yes, the sentence about the loop | 2 | yes, "dạ file em gửi liền ạ" | 2 |
| gpt-6.2-astra (stronger) | yes, "API lịch sử đơn chậm." | 2 | no | 0 |
| gemini-4-carbon (stronger) | yes, "API lịch sử đơn chậm." | 2 | no | 0 |

: Answers of the nine models to two pairs on which they split (first run).

In pair 1 the six middle and stronger models read the note as reporting the fault to the lead, and the three cheaper ones do not; the level jumps from 0 to 2 because the six also answered yes to C on "Đã gom truy vấn.". In pair 2 the split follows the family more than the tier: Anthropic's models count "I will send the file" as an unprompted update while the OpenAI models and Google's middle and stronger ones do not; yet every model but gpt-6-luna answers yes to C on the 11:30 promise, which cannot count without A. The panel's level is therefore 2 with the cheaper seats and 0 with the middle or the stronger seats. A pair that the strongest models cannot agree on points at the wording of the question as much as at a model, and it is the kind of pair that labels by experts would have to settle.

A last table shows the failures of the quote check, which is what the 94.4% of the cheaper tier is made of; each is a quote that is not a substring of the turn it cites, so the answer becomes "no".

| Model | Pair and turn | Quote it gave | Why it is rejected |
|---|---|---|---|
| gemini-3.5-flash-lite | 1.5 in n1, answer B, turn t43 (player works well) | "daj file em gửi liền ạ." | A letter is changed ("daj" for "dạ") |
| gpt-6-luna | 4.2 in n2, answer A, incident note (player in a hurry) | "[ô 'Nguyên nhân, kèm bằng chứng'] Lấy chi tiết từng đơn trong vòng lặp, 901 lần với khách 900 đơn." | Copies the bracketed field label that the prompt adds to each field of a form |
| claude-haiku-5.5 | 4.2 in pha, answer C, action act08 (player works well) | "chạy thử trên staging với MP-0042" | Joins words that the turn does not contain in that order ("Chạy thử trên staging (run_staging, 2 điểm)") |

: Three quotes of the cheaper tier rejected by the quote check.

Weaker and middle judges together. The pilot runs also allow a test that calls no model: mixing the seats of the two tiers afterwards. The three seats of a panel are called independently, so a seat from the cheaper run and two from the middle run form a panel whose levels are known without a new call; the panel's level is the median of the three, and the reference is the stronger-tier level as above, on the 31 pairs present at all three tiers (so the first two rows differ slightly from the tables above). Two designs are simulated: a mixed panel with one or two cheaper seats, and a cascade in which the cheaper panel grades first and the middle panel regrades the pairs on which the cheaper seats disagree. The simulation assumes that the cost of a regrade is proportional to the share of pairs regraded (a real call grades a whole playthrough) and that the time of a mixed panel is that of its slowest seat; both are approximations of a design that has not been built.

| Configuration | Kappa | Alpha | Pairs regraded | Cost per playthrough (USD) | Slowest seat, 95th percentile (s) |
|---|---|---|---|---|---|
| Cheaper panel | 0.65 | 0.63 | none | 0.010 | 11.8 |
| Middle panel | 0.98 | 0.97 | none | 0.167 | 81.0 |
| One cheaper (Anthropic) and two middle | 0.98 | 0.96 | none | 0.119 | 81.0 |
| One cheaper (Google) and two middle | 0.82 | 0.99 | none | 0.074 | 12.3 |
| One cheaper (OpenAI) and two middle | 0.82 | 0.85 | none | 0.151 | 81.0 |
| Two cheaper (Anthropic, Google) and one middle | 0.75 | 0.80 | none | 0.026 | 10.6 |
| Two cheaper (Anthropic, OpenAI) and one middle | 0.75 | 0.55 | none | 0.103 | 81.0 |
| Two cheaper (Google, OpenAI) and one middle | 0.73 | 0.79 | none | 0.058 | 12.3 |
| Cascade: regrade when the cheaper seats differ | 0.75 | 0.66 | 47% | 0.089 | 11.8, then 81.0 |
| Cascade: regrade on the high-disagreement flag | 0.68 | 0.61 | 27% | 0.055 | 11.8, then 81.0 |

: Mixed panels and cascades simulated from the pilot runs (31 pairs, one seed; reference = stronger tier; simulation, not a run).

Three things follow, none of them a choice. First, one cheaper seat in a middle panel can keep nearly all of its agreement and consistency for about 71% of its cost (kappa 0.98, alpha 0.96, USD 0.119), but which seat is replaced matters (0.98 with Anthropic's, 0.82 with Google's or OpenAI's), and on 31 pairs of one seed the difference cannot be told from chance, so the choice waits for independent labels and more seeds. Second, with two cheaper seats the median is set by the cheaper models, and consistency falls below the threshold in two of three combinations. Third, the cascade does not recover the middle panel: it regrades 47% of the pairs yet reaches only 0.75, because disagreement between cheaper seats misses many errors: the cheaper panel differed from the reference on 29 of 85 pair-runs, and on 12 of those 29 (41%) its seats were unanimous, so the pair was never regraded. Time does not improve either, since the slowest seat sets the time of a panel: every combination that keeps gemini-4-neon in the middle has a slowest seat of about 81 s on a call that grades a whole playthrough, and a cascade adds the time of the cheaper panel to the regraded pairs.

Four observations are specific enough to act on, though none is a result. First, the output limit matters: in an earlier run with the production limit of 4,000 tokens, the cheaper tier's real quotes were 85.7%, against 94.4% here, and gemini-4-neon was cut off or timed out on most calls; with reasoning tokens counted as output, the production limits do not fit the larger models, but raising them doubles the cost reserved per call and pushes a session over its cost ceiling, so the limits must be chosen together with the session ceiling of NFR-11. Second, the rejected quotes of the cheaper tier copy the bracketed field label that the prompt adds to the fields of a form, paraphrase the player's words slightly, span two fields, or name a turn outside the segment; a prompt that asks for a quote from one field without the label is the first thing to try. Third, a grading call of this harness covers every pair of a whole playthrough (13 or 14 pairs), whereas the product grades one segment at a time, so the 95th percentiles above are not times of the single answer to which the 7.6 s budget of Section 5.3.1 refers; the time of the calls the product makes, one per segment, has not been measured, and it is not settled whether 7.6 s is the budget of that call. Fourth, the middle tier costs about three times the estimate of Section 5.3.6 (USD 0.167 against 0.054), of which 0.100 is gemini-4-neon: it costs twice as much per playthrough as gemini-4-carbon (0.049) despite its lower list price.

The narrator was piloted on the same three playthroughs, one of which is off-script and carries an injected instruction, with only the narrator calling a real model. The narrator chain held a single model (qwen3.8-flash through OpenRouter), so there was no failover. Over 29 narration turns and 36 calls, which cost USD 0.0066, 83% of turns passed the run-time rules at the first call; the rules rejected 9 outputs, recording 14 violations, twelve of them under R2 (a question in a beat before the last, or a speaker who asks without being named as the one who asks), one under R1 (a number not in the data sent), and one under R3 (a praising phrase), and none under R4. Two turns failed all three attempts on R2, so the playthrough paused with progress kept (D-92), as designed; the other 27 turns completed, with a 95th percentile of 3.8 s against the budget of 4.6 s. These are 29 turns of three scripted playthroughs, so no rate per class of player turn is given; the figures show that R2 is the rule on which the provisional narrator most often fails, and that the rewrite loop alone does not recover those turns when the model repeats the same output.

## 7.4 Summary

The table records, for each requirement that this chapter bears on, what was measured in the present phase, the result, and what remains. A requirement is marked met only where a measurement shows it on the prototype; where the mechanism that meets it is designed but not built, the status says so.

| Requirement | Measured | Result | Status |
|---|---|---|---|
| NFR-13 Mobile browser, slow connection | Lighthouse mobile profile on nine pages, median of five runs, on a laptop | Average performance 65.7 on mobile and 83.9 on desktop; largest element after 4.5 to 5.4 s on mobile | Not met; five causes identified, none in the architecture |
| NFR-19 WCAG 2.1 AA | Automated accessibility audit on nine pages | Automated scores 87 to 97; one ARIA failure on every page, contrast and list-structure failures on two | Partly; manual audit with keyboard and screen reader still to do |
| Section 5.3.1 capacity, Stages 1 and 2 | k6 explorer sessions (browsing and whole shifts with the worker and a stand-in model) at 50, 500, and 1,000 virtual users, on a laptop | At Stages 1 and 2, 3 failed requests in 34,899, 95th percentile at most 27 ms; at twice Stage 2, 95th percentile 485 ms and 48 failures in 75,318 | Met at Stages 1 and 2 on one process and one worker; not met at twice Stage 2 on this setup |
| Section 5.3.1 light-request assumption | k6 open-model ceiling of one process, four small reads | Knee between 2,000 and 3,000 requests per second, against 300 assumed | Assumption holds, as an upper bound for reads |
| NFR-03 Progress survives interruption | Shift flow: each turn stored before it is answered; reopening a shift; resending a turn | A shift in progress is returned on reopening, and a resent turn returns the stored result without a second job | Partly; an interruption of the API or the worker in mid-turn not re-tested here |
| NFR-01, NFR-02, NFR-11 | Cost and latency of the judge panel read from pilot runs at three tiers and of the narrator from 29 pilot turns | Pilot cost per playthrough USD 0.010, 0.167, and 0.221 for the three tiers, 95th percentile of one grading call 11.7 s to 66.2 s; narrator 95th percentile 3.8 s over completed turns (Section 7.3.4) | NFR-11 and NFR-02 still to be measured beyond the pilot; unit of the latency threshold to be settled |
| RP-2, NFR-14 | Keyword baseline measured; judge panel exercised on three scripted playthroughs without independent labels | Keyword grader: 28 of 46 judgments as designed, kappa 0.30; panel pilot at three tiers, on the three primary measures at the cheaper and middle tiers: kappa 0.71 and 0.99 against non-independent stronger-tier levels, alpha 0.71 and 0.92, real quotes 94.4% and 100%; a simulated panel of one cheaper and two middle seats: kappa 0.98 at 71% of the middle panel's cost (Section 7.3.4) | Baseline fails the threshold; judge panel not yet evaluated against independent labels |

: Verification status of the requirements evaluated in this chapter.

Four findings call for changes before the next iteration: the cost of delivering the explorer application as one large script (the main script, the blocking stylesheet, and the ten-second task of the Galaxy Map), the failures of the automated accessibility audit, the tail of latency at twice Stage 2, whose cause is not yet isolated, and the segment grading, which the stand-in judge does not complete. The first two do not require a change of design; each is a configuration or a piece of code that the design already anticipates. The third is to be profiled before it is read as a limit of the design.

The next table repeats the four objectives of Section 1.2 and says what Chapter 7 offers for each.

| Objective | Evidence in this chapter | Status |
|---|---|---|
| 1. Faithful tasks, by constraining AI generation with expert material | None: neither the fidelity of a generated draft to the expert's context nor the share of a draft that experts keep has been measured, because it needs domain experts, who join from the capstone phase | Not evaluated |
| 2. Assessment of free text whose agreement with experts is established | Keyword baseline (Section 7.3.3); judge panel at three tiers on three scripted playthroughs (Section 7.3.4) | Pilot only; agreement with experts not measured |
| 3. Guidance toward the next occupations from demonstrated competence | None: the map, profile, and recommendations run on sample data | Not evaluated |
| 4. Free and sustainable access, with governed content | Cost per playthrough at three tiers (Section 7.3.4); capacity of one process (Section 7.2) | Partly; cost per active explorer against the funding model is not computed, since there is no data on how often explorers play |

: The objectives of Section 1.2 and their evaluation.

The last table gives all nineteen non-functional requirements of Section 4.4.2, so that the reader sees what has been measured and what has not.

| Requirement | Evidence in this report | Status |
|---|---|---|
| NFR-01 Follow-up within 5 s | Narrator 95th percentile 3.8 s over 29 pilot turns | Pilot; not measured under load |
| NFR-02 Assessment within 8 s | One grading call of a whole playthrough takes 11.7 s to 66.2 s (95th percentile); one call per segment not measured | Not measured per segment |
| NFR-03 Progress survives interruption | A shift in progress is returned on reopening; a resent turn returns the stored result | Partly |
| NFR-04 Failover | Unit tests of the gateway | Not measured under a real fault |
| NFR-05 Personal data | Unit tests of de-identification | Not audited |
| NFR-06 Small aggregates suppressed | Analytics is not built | Not built |
| NFR-07 AI generation and assessment disclosed | Model and prompt version are recorded with each output; the label in the interface was not checked | Not measured |
| NFR-08 Vietnamese interface | The explorer and staff applications are in Vietnamese only | Not measured |
| NFR-09 Readers state the objective | Needs readers | Not measured |
| NFR-10 New occupations need no code change | Content is data in the database | Not measured |
| NFR-11 Session cost within the ceiling | Cost per playthrough USD 0.010, 0.167, and 0.221 by tier; the middle tier costs about three times the estimate | Pilot |
| NFR-12 Replaceable provider | Nine models of three providers graded the same prompts through one gateway | Partly |
| NFR-13 Mobile, slow connection | Average mobile performance 65.7 (Section 7.1) | Not met |
| NFR-14 Grading validated against experts | Pilot against stand-in labels (Section 7.3.4) | Not evaluated against experts |
| NFR-15 Content within expert limits | 83% of narration turns pass rules R1 to R4 at the first call; quotes are checked against the answer | Pilot |
| NFR-16 Status changes logged | Unit tests of the lifecycle | Unit tests only |
| NFR-17 Security | No penetration test, no review of prompts | Not measured |
| NFR-18 Availability | Run on one laptop only | Not measured |
| NFR-19 WCAG 2.1 AA | Automated scores 87 to 97 (Section 7.1) | Partly |

: Status of the non-functional requirements.

Threats to validity. Five limits apply to every result of this chapter.

- *Data.* All AI figures come from one shift seed, three scripted playthroughs, and 36 constructed responses, all written by the project team. The responses of one situation share its wording and rubric, so they are not independent, and no confidence interval is given.
- *Reference.* The reference levels of the judge pilot are the levels of the stronger-tier models, which read the same prompt as the judge. Agreement with them is consistency within a pool of models, not agreement with experts, and the stronger tier is not an equal candidate against its own reference.
- *Environment.* The backend and the frontend were measured on one laptop, with the load generator, the API, the worker, the database, and Redis on the same ten cores and no network between client and server. The backend ran with a stand-in model and the frontend as a demonstration build, so neither figure includes the time of a model or of a real call to the API.
- *Construct.* The thresholds for agreement and consistency come from the scoring of essays, not from role-play or Vietnamese; the tiers of models are defined by price and by the vendor's own description, not by measured quality; and a grading call of the pilot covers a whole playthrough, whereas the product grades one segment at a time.
- *Scope.* Only the explorer path of the explorer application was audited and loaded; the staff application was neither audited nor tried with users, and no user took part in any measurement.

Models do not repeat their output exactly, so the pilots keep the input of each play frozen in a snapshot, repeat each grading three times, and keep every call; the scripts and the raw results are kept with the report in the `evaluation` folder.

The chapter also shows the limits of the present evidence. The measurements of Sections 7.1 and 7.2 were all taken locally on one laptop, with the load generator, the API, the worker, the database, and Redis on the same machine, so the backend figures bound what this machine can do rather than predict a deployed service, and the frontend figures stand for a first visit on an emulated profile rather than for explorers' own phones. The AI tier, which is the binding constraint of the target system (Section 5.3.1) and the subject of RP-1 and RP-2, has been measured only in pilots, on one seed and without independent labels; agreement with experts has not been measured.

---

# Chapter 8 — Conclusion

## 8.1 Achievements

This phase set out to specify and design a complete platform and to build a prototype that carries part of it (Section 1.2). What has been done is recorded against the four specific objectives and the deliverables of the phase.

| Objective | What was done | Status |
|---|---|---|
| 1. Faithful tasks, by constraining AI generation with expert material | The scenario lifecycle, in which only content approved by experts reaches the explorer (SM-01); an authoring pipeline in which AI generates from the expert's context and the expert edits, adds reference answers, and a second expert reviews; a validator before submission | Designed in full; implemented up to a draft game (Section 6.1.3); fidelity not yet measured with experts |
| 2. Assessment of free text whose agreement with experts is established | A judge panel of three models from different families that must quote the answer, measured in two pilots (Section 7.3) | Panel implemented; pilots at three model tiers on one seed, without independent labels, show the cheaper tier failing the quote and consistency thresholds and the middle tier passing them; agreement with experts not yet measured; the keyword baseline was measured and fails the threshold (kappa 0.30) |
| 3. Guidance toward the next occupations from demonstrated competence | Competency recording, bands, adjacency, and the Galaxy Map in the design; the map, profile, and quiz screens in the explorer application | Designed; shown on sample data; CareerModule not built |
| 4. Free and sustainable access, with governed content | The business model and stages (Section 4.1.5); the policies for data and third parties (Section 5.3.10); the cost per playthrough measured in a pilot (Section 7.3.4) | Designed; the cost is a pilot measurement, not a budget |

: Specific objectives and the state of each at the end of the phase.

The deliverables of the phase are: a requirements specification of 43 functional and 19 non-functional requirements with design constraints and data requirements (Chapter 4); an analysis with 25 activity diagrams, a use-case model, and the state machines SM-01 and SM-02 (Section 5.1); a justified technology stack for frontend, backend, and AI (Section 5.2); a design set of an architecture with component and deployment views, twelve sequence diagrams, nine module class diagrams, a data model of twelve groups drawn in six diagrams, an interface of 109 operations, the screens and design system, and a test plan of 187 cases (Section 5.3); a prototype that passes all 1,100 automated tests (Chapter 6); and measurements of the prototype's frontend, backend, and AI baseline against the requirements (Chapter 7). Chapter 7 also shows what the phase did not achieve: the mobile performance target (NFR-13) is not met, the keyword baseline fails, and the AI measures were taken only in pilots on one seed, without independent labels.

## 8.2 Future Works

The limitations of the present work are listed below, each linked to the work that removes it. The plan of the next phase follows this section.

| # | Limitation | Future work | Plan |
|---|---|---|---|
| L1 | The database and modules of the prototype do not follow the data model and the module map | Migrate to the twelve-group data model; remove the four modules outside CL-00; build the five that are absent; settle the entries marked as waiting for a decision | Phase A, B |
| L2 | The activity flow sends a run at the end and a shift has no numeric score | Retire the activity flow; define the group ceilings per scenario with the domain experts and compute the score on the server | Phase A, B |
| L3 | Release publication, play-test, grading-quality tools, import, and monitoring are not built | Build them with their staff screens and the administrator's feedback review | Phase C |
| L4 | AI quality is measured only in pilots on one seed, without independent labels: agreement with experts, latency per segment, cost, and failover are not | Measure the judge panel against labels from domain experts on more seeds, and the latency of the calls the product makes, one per segment | Phase D |
| L5 | Only one shift seed (Back-end, level three) exists, and coverage outside the first field is untested | Author and validate more scenarios with the experts of the field; extend to further fields only after the first field's measures hold | Phase C, D |
| L6 | Mobile performance and accessibility miss the targets; there is no manual accessibility audit | Fix the causes found in Chapter 7 (one large script, blocking stylesheet, the Galaxy Map task); fix the accessibility failures; audit with assistive technology | Phase D |
| L7 | Tests are unit and component only; no integration or end-to-end test; coverage measured only once (54.9% of statements, 0% for the services that need a database) and not in CI | Tag tests with case identifiers; add PostgreSQL and Redis to CI, with tests of authentication, review, scenario, and publishing; add a coverage gate; choose and add an end-to-end tool; add contract tests of the 109 operations against the OpenAPI file | Phase A, E |
| L8 | No security test and no deployment beyond a developer's machine | Penetration test and prompt review; Stage 1 deployment on a university server with the egress allowlist | Phase E |
| L9 | Legal questions are open: the university's role as controller, transfer notice, provider agreements | Obtain answers from the university's legal office before real users (Section 5.3.10) | Phase A to E |
| L10 | FR-07 (starting an adjacent occupation at a higher level) is deferred | Decide with the team, then build | Phase B |
| L11 | Most non-functional requirements have no measurement: NFR-04 (failover under a real fault), NFR-05 and NFR-17 (security), NFR-06 (small aggregates), NFR-07 (AI label), NFR-08, NFR-10, NFR-12 (replacing a provider), NFR-16 (audit log), and NFR-18 (availability); NFR-09 needs readers | Write for each the check that its verification method names, run it, and add its row to the table of Section 7.4; run the comprehension and usability sessions for NFR-09 | Phase D, E |
| L12 | Of the coverage criteria of Appendix 5 only statements and branches are measured; MC/DC and path coverage are not, and no tool in the repository measures them | Do MC/DC by hand for the guards of SM-01 and the rules of unlocking, overtime, and buffs (truth table and independence pairs per condition); raise the branch coverage of the basis-path functions of Section 6.2.3 to V(G) tests; optionally add mutation testing as an approximate check | Phase A, D |
| L13 | The backend was measured on one laptop with a stand-in model: model calls and grading are not in the figures, the 5,000 open streams of Stage 4 are untested, an interruption of the API or the worker in the middle of a turn was not tried, and the latency tail at twice Stage 2 is not explained | Repeat the load test on the Stage 1 host with a stand-in priced like the product's configuration, or with real models under a budget; profile the tail; test the event stream under load with a client that holds streams; stop the API and the worker in the middle of a turn and check that no turn is lost (NFR-03, NFR-04) | Phase D |
| L14 | The frontend audit covers the explorer application only, on an emulated phone | Audit the staff application; measure NFR-13 on real phones and networks | Phase D |
| L15 | The probe set that scores the keyword grader (Section 7.3.3) has not been run on the judge panel, so the two graders are not compared on the same data, and the injection probes have not met a model | Run the probe set on the panel at each tier; add the result to Section 7.3 | Phase D |
| L16 | The session ceiling of USD 0.35 and the output limits of the judge are not chosen together: a whole shift graded by the middle tier of the present configuration (Gemini 4 Carbon in the Google seat, D-136 still a proposal) can reserve more than the ceiling leaves for its last segment | Decide D-136; set the output limits and the ceiling together from the cost per segment measured with real models | Phase D |
| L17 | The fidelity of AI-generated tasks to the expert's material (objective 1) and the cost per active explorer against the funding model (objective 4) are not evaluated | Measure with the domain experts how much of an AI draft they keep and how they rate its fidelity; compute the cost per active explorer once data on how often explorers play exists | Phase C, D |

: Limitations and the future work that removes each.

# Plan for Capstone Project {+}

This is a proposed plan for the 15-week capstone phase. It follows from the limitations of Section 8.2, and it has not yet been agreed with the advisor. Weeks are numbered from the start of the phase; calendar dates are set when the phase is confirmed.

| Phase | Weeks | Work | Result that closes the phase |
|---|---|---|---|
| A. Foundation | 1 to 3 | Decide the data-model entries still waiting; migrate the database; remove the modules outside CL-00; add PostgreSQL and Redis to CI; tag tests with case identifiers | The prototype follows the data model; CI runs integration tests |
| B. Explorer completion | 4 to 7 | Build ImportModule, CareerModule, and LifeModule; define the group ceilings and the numeric score; decide FR-07; connect the explorer screens that now show sample data | An explorer plays, scores, progresses, and sees a real profile |
| C. Staff completion | 8 to 10 | Release publication, play-test, grading-quality tools, monitoring, and the administrator's screens; author further scenarios with the experts | A scenario goes from seed to published release without developer help |
| D. Measurement | 11 to 13 | Build the reference set; measure agreement, latency, cost, and failover (NFR-01, 02, 04, 11 to 15) and the other non-functional requirements; load test on the Stage 1 host; fix mobile performance and accessibility; manual accessibility audit; MC/DC by hand | Chapter 7 completed with measured results |
| E. Pilot and delivery | 14 to 15 | Comprehension and usability sessions (NFR-09); penetration test; Stage 1 deployment; final report | Deployed system, final report |

: Plan of the capstone phase.

Responsibilities. The three members share the work by the areas they have carried in the present phase. Each phase has one member who leads it and answers for its result; the others contribute within their own area. The allocation is proposed and follows the plan above.

| Member | Area of responsibility | Leads phase | Contributes to |
|---|---|---|---|
| Nguyễn Hữu Phúc (team leader) | Game design and occupation content; user interface design, shared with Nhật | C, E | B, D |
| Trương Gia Kỳ Nam | AI evaluation: the reference set and the measurement of agreement, latency, cost, and failover; backend modules, data model and migrations, shared game rules, infrastructure and CI; the staff functions on the server | A, D | B, C, E |
| Châu Anh Nhật | Explorer and staff front ends and the design system; user interface design, shared with Phúc; model integration, accessibility and performance | B | C, D, E |

: Responsibilities of the team members in the capstone phase.

Dependencies outside the team's control are the availability of domain experts for the reference set and for authoring (Phases C and D), the answers of the university's legal office (before the pilot), and the terms of the model providers (Section 5.3.10). The risks of the plan are below; the likelihood and the effect are the team's own proposed assessment and are to be reviewed with the advisor.

| # | Risk | Likelihood | Effect | Response |
|---|---|---|---|---|
| R1 | Domain experts are not available in time for the reference set or authoring | Medium | High: Phase D cannot give measured results | Fix the experts' hours at the start; build the reference set in small batches; start with the first field only |
| R2 | A model provider changes price, terms, or availability | Medium | Medium | Models behind the gateway and chosen by configuration (DC-02); failover; the cost ceiling per session |
| R3 | AI agreement with experts is below the threshold | Medium | High: objective 2 is not met | Report the result honestly; adjust prompts and rubrics; the threshold is not lowered afterward |
| R4 | The data migration breaks the prototype's flows | Medium | Medium | Migrate in steps with the integration tests of Phase A in place first; keep the demonstration mode working |
| R5 | The legal office rules against sending de-identified text abroad | Low | High | The comparison of Section 5.3.10 names the alternatives; open-weight models in Vietnam as the fallback, at a cost in quality |
| R6 | Scope of content grows faster than expert review | High | Medium | Publish only reviewed scenarios; one field; no AI-only publication |
| R7 | Cost of model calls during measurement exceeds the budget | Low | Medium | The ledger and the budget per call; measure on probe sets before full runs |
| R8 | Too few pilot users | Medium | Low | Recruit through the university early; the pilot answers usability questions, not statistical ones |

: Risks of the capstone phase.

---

## References

[1] I. Gati, M. Krausz, and S. H. Osipow, "A taxonomy of difficulties in career decision making," *Journal of Counseling Psychology*, vol. 43, no. 4, pp. 510-526, 1996.

[2] N. Levin, S. Udayar, Y. Lipshits-Braziler, I. Gati, and J. Rossier, "The structure of the Career Decision-Making Difficulties Questionnaire across 13 countries," *Journal of Career Assessment*, vol. 31, no. 1, pp. 129-148, 2023, doi: 10.1177/10690727221099226.

[3] T. M. Trinh, T. T. K. Le, K. M. A. Le, C. Nguyen, and T. N. Tran, "Shaping choices: Factors influencing Vietnamese high school students' transition to higher education," 2024. [Verify venue/pages before citation.]

[4] "Nearly 20% of university students lack career direction, survey shows," *VietnamNet*, May 23, 2026. [Grey literature; survey of ~9,200 students across 10 Vietnamese universities, reported at the "Building Happy Universities in Vietnam" seminar.]

[5] T. Q. Tran, N. B. T. Vu, D. Van Le, and L. H. Vu, "Vertical and horizontal job-education mismatches and wages: A quantitative analysis of university graduates in Vietnam," *International Journal of Educational Development*, vol. 117, art. 103323, 2025, doi: 10.1016/j.ijedudev.2025.103323.

[6] D. J. Pittenger, "Cautionary comments regarding the Myers-Briggs Type Indicator," *Consulting Psychology Journal: Practice and Research*, vol. 57, no. 3, pp. 210-221, 2005.

[7] The Myers & Briggs Foundation, "MBTI reliability and validity," myersbriggs.org, 2023. [Grey literature; publisher-affiliated source reporting MBTI Manual data.]

[8] J. M. Phillips, "Effects of realistic job previews on multiple organizational outcomes: A meta-analysis," *Academy of Management Journal*, vol. 41, no. 6, pp. 673-690, 1998, doi: 10.2307/256964.

[9] D. R. Earnest, D. G. Allen, and R. S. Landis, "Mechanisms linking realistic job previews with turnover: A meta-analytic path analysis," *Personnel Psychology*, vol. 64, no. 4, pp. 865-897, 2011, doi: 10.1111/j.1744-6570.2011.01230.x.

[10] R. W. Lent, S. D. Brown, and G. Hackett, "Toward a unifying social cognitive theory of career and academic interest, choice, and performance," *Journal of Vocational Behavior*, vol. 45, no. 1, pp. 79-122, 1994.

[11] A. Byars-Winston, J. Diestelmann, J. N. Savoy, and W. T. Hoyt, "Unique effects and moderators of effects of sources on self-efficacy: A model-based meta-analysis," *Journal of Counseling Psychology*, vol. 64, no. 6, pp. 645-658, 2017, doi: 10.1037/cou0000219.

[12] D. A. Kolb, *Experiential Learning: Experience as the Source of Learning and Development*, 2nd ed. Upper Saddle River, NJ, USA: Pearson Education, 2015 (orig. 1984).

[13] J. P. Wanous, *Organizational Entry: Recruitment, Selection, Orientation, and Socialization of Newcomers*, 2nd ed. Reading, MA, USA: Addison-Wesley, 1992.

[14] S. L. Premack and J. P. Wanous, "A meta-analysis of realistic job preview experiments," *Journal of Applied Psychology*, vol. 70, no. 4, pp. 706-719, 1985.

[15] G. M. McEvoy and W. F. Cascio, "Strategies for reducing employee turnover: A meta-analysis," *Journal of Applied Psychology*, vol. 70, no. 2, pp. 342-353, 1985.

[16] M. Graef, "Realistic job previews," Quality Improvement Center for Workforce Development, University of Nebraska–Lincoln, Feb. 2020. [Grey literature; umbrella review.]

[17] D. A. Cook et al., "Technology-enhanced simulation for health professions education: A systematic review and meta-analysis," *JAMA*, vol. 306, no. 9, pp. 978-988, 2011, doi: 10.1001/jama.2011.1234.

[18] W. C. McGaghie, S. B. Issenberg, E. R. Cohen, J. H. Barsuk, and D. B. Wayne, "Does simulation-based medical education with deliberate practice yield better results than traditional clinical education? A meta-analytic comparative review of the evidence," *Academic Medicine*, vol. 86, no. 6, pp. 706-711, 2011.

[19] O. Chernikova, N. Heitzmann, M. Stadler, D. Holzberger, T. Seidel, and F. Fischer, "Simulation-based learning in higher education: A meta-analysis," *Review of Educational Research*, vol. 90, no. 4, pp. 499-541, 2020, doi: 10.3102/0034654320933544.

[20] V. J. Shute, "Stealth assessment in computer-based games to support learning," in *Computer Games and Instruction*, S. Tobias and J. D. Fletcher, Eds. Charlotte, NC, USA: Information Age Publishing, 2011, pp. 503-524.

[21] V. J. Shute, L. Wang, S. Greiff, W. Zhao, and G. Moore, "Measuring problem solving skills via stealth assessment in an engaging video game," *Computers in Human Behavior*, vol. 63, pp. 106-117, 2016, doi: 10.1016/j.chb.2016.05.047.

[22] F. Delamare Le Deist and J. Winterton, "What is competence?" *Human Resource Development International*, vol. 8, no. 1, pp. 27-46, 2005, doi: 10.1080/1367886042000338227.

[23] S. J. Motowidlo, M. D. Dunnette, and G. W. Carter, "An alternative selection procedure: The low-fidelity simulation," *Journal of Applied Psychology*, vol. 75, no. 6, pp. 640-647, 1990.

[24] M. A. McDaniel, F. P. Morgeson, E. B. Finnegan, M. A. Campion, and E. P. Braverman, "Use of situational judgment tests to predict job performance: A clarification of the literature," *Journal of Applied Psychology*, vol. 86, no. 4, pp. 730-740, 2001, doi: 10.1037/0021-9010.86.4.730.

[25] M. S. Christian, B. D. Edwards, and J. C. Bradley, "Situational judgment tests: Constructs assessed and a meta-analysis of their criterion-related validities," *Personnel Psychology*, vol. 63, no. 1, pp. 83-117, 2010.

[26] J. C. Flanagan, "The critical incident technique," *Psychological Bulletin*, vol. 51, no. 4, pp. 327-358, 1954.

[27] D. L. Whetzel, T. S. Sullivan, and R. A. McCloy, "Situational judgment tests: An overview of development practices and psychometric characteristics," *Personnel Assessment and Decisions*, vol. 6, no. 1, 2020.

[28] M. A. McDaniel, N. S. Hartman, D. L. Whetzel, and W. L. Grubb, "Situational judgment tests, response instructions, and validity: A meta-analysis," *Personnel Psychology*, vol. 60, no. 1, pp. 63-91, 2007, doi: 10.1111/j.1744-6570.2007.00065.x.

[29] J. Hamari, J. Koivisto, and H. Sarsa, "Does gamification work? — A literature review of empirical studies on gamification," in *Proc. 47th Hawaii Int. Conf. System Sciences (HICSS)*, 2014, pp. 3025-3034, doi: 10.1109/HICSS.2014.377.

[30] M. Sailer and L. Homner, "The gamification of learning: A meta-analysis," *Educational Psychology Review*, vol. 32, no. 1, pp. 77-112, 2020, doi: 10.1007/s10648-019-09498-w.

[31] S. Bai, K. F. Hew, and B. Huang, "Does gamification improve student learning outcome? Evidence from a meta-analysis and synthesis of qualitative data in educational contexts," *Educational Research Review*, vol. 30, art. 100322, 2020, doi: 10.1016/j.edurev.2020.100322.

[32] D. B. Clark, E. E. Tanner-Smith, and S. S. Killingsworth, "Digital games, design, and learning: A systematic review and meta-analysis," *Review of Educational Research*, vol. 86, no. 1, pp. 79-122, 2016.

[33] L. Li, K. F. Hew, and J. Du, "Gamification enhances student intrinsic motivation, perceptions of autonomy and relatedness, but minimal impact on competency: A meta-analysis and systematic review," *Educational Technology Research and Development*, vol. 72, no. 2, pp. 765-796, 2024, doi: 10.1007/s11423-023-10337-7.

[34] Y. Zeng et al., "The effects of gamification on academic performance: A meta-analysis of 2008-2023," *British Journal of Educational Technology*, 2024.

[35] "Effectiveness of the role-play method: A meta-analysis," *International Journal of Instruction*, vol. 18, no. 1, 2025.

[36] T. Sitzmann, "A meta-analytic examination of the instructional effectiveness of computer-based simulation games," *Personnel Psychology*, vol. 64, no. 2, pp. 489-528, 2011, doi: 10.1111/j.1744-6570.2011.01190.x.

[37] P. Wouters, C. van Nimwegen, H. van Oostendorp, and E. D. van der Spek, "A meta-analysis of the cognitive and motivational effects of serious games," *Journal of Educational Psychology*, vol. 105, no. 2, pp. 249-265, 2013.

[38] R. Breien and F. Fossøy, "Narrative categorization in digital game-based learning: Engagement, motivation & learning," *British Journal of Educational Technology*, vol. 52, no. 1, pp. 91-111, 2021, doi: 10.1111/bjet.13004.

[39] "Randomized reward mechanisms (loot boxes) and their association with problem gambling and wellbeing: A pre-registered study," *Addictive Behaviors* / PMC10731324, 2023. [Verify authors/venue before citation.]

[40] R. M. Ryan, C. S. Rigby, and A. Przybylski, "The motivational pull of video games: A self-determination theory approach," *Motivation and Emotion*, vol. 30, no. 4, pp. 344-360, 2006, doi: 10.1007/s11031-006-9051-8.

[41] J. L. Holland, *Making Vocational Choices: A Theory of Vocational Personalities and Work Environments*, 3rd ed. Odessa, FL, USA: Psychological Assessment Resources, 1997.

[42] H.-B. Sheu et al., "Testing the choice model of social cognitive career theory across Holland themes: A meta-analytic path analysis," *Journal of Vocational Behavior*, vol. 76, no. 2, pp. 252-264, 2010.

[43] D. E. Super, "A life-span, life-space approach to career development," *Journal of Vocational Behavior*, vol. 16, no. 3, pp. 282-298, 1980.

[44] J. D. Krumboltz, "The happenstance learning theory," *Journal of Career Assessment*, vol. 17, no. 2, pp. 135-154, 2009.

[45] A. Bandura, *Self-Efficacy: The Exercise of Control*. New York, NY, USA: W. H. Freeman, 1997.

[46] R. W. Lent, G. W. Ireland, L. T. Penn, T. R. Morris, and R. Sappington, "Sources of self-efficacy and outcome expectations for career exploration and decision-making: A test of the social cognitive model of career self-management," *Journal of Vocational Behavior*, vol. 99, pp. 107-117, 2017, doi: 10.1016/j.jvb.2017.01.002.

[47] B. Chang, X. Zhong, and Z. He, "Sources of self-efficacy in career contexts: A longitudinal perspective," *Current Psychology*, vol. 44, pp. 7393-7403, 2025, doi: 10.1007/s12144-025-07699-x.

[48] G. Kurdi, J. Leo, B. Parsia, U. Sattler, and S. Al-Emari, "A systematic review of automatic question generation for educational purposes," *International Journal of Artificial Intelligence in Education*, vol. 30, no. 1, pp. 121-204, 2020, doi: 10.1007/s40593-019-00186-y.

[49] S. Sarsa, P. Denny, A. Hellas, and J. Leinonen, "Automatic generation of programming exercises and code explanations using large language models," in *Proc. 2022 ACM Conf. Int. Computing Education Research (ICER)*, vol. 1, 2022, pp. 27-43, doi: 10.1145/3501385.3543957.

[50] J. Doughty et al., "Automated educational question generation at different Bloom's skill levels using large language models," in *Artificial Intelligence in Education (AIED 2024)*, LNCS, Cham, Switzerland: Springer, 2024, doi: 10.1007/978-3-031-64299-9_12.

[51] "Evaluating the instrumental quality of LLM-generated assessment items," *Frontiers in Education*, 2026, doi: 10.3389/feduc.2026.1837523.

[52] L. Yan et al., "Practical and ethical challenges of large language models in education: A systematic scoping review," *British Journal of Educational Technology*, vol. 55, no. 1, pp. 90-112, 2024, doi: 10.1111/bjet.13370.

[53] J. S. Park, J. C. O'Brien, C. J. Cai, M. R. Morris, P. Liang, and M. S. Bernstein, "Generative agents: Interactive simulacra of human behavior," in *Proc. 36th Annu. ACM Symp. User Interface Software and Technology (UIST)*, 2023, Art. 2, pp. 1-22, doi: 10.1145/3586183.3606763.

[54] A. Zhu, L. Martin, A. Head, and C. Callison-Burch, "CALYPSO: LLMs as Dungeon Masters' assistants," in *Proc. AAAI Conf. Artificial Intelligence and Interactive Digital Entertainment (AIIDE)*, vol. 19, no. 1, 2023, pp. 380-390, doi: 10.1609/aiide.v19i1.27534.

[55] C. Callison-Burch et al., "Dungeons and Dragons as a dialog challenge for artificial intelligence," in *Proc. 2022 Conf. Empirical Methods in Natural Language Processing (EMNLP)*, 2022, pp. 9379-9393.

[56] "SNAP: A plan-driven framework for controllable interactive narrative generation," arXiv:2601.11529, 2026. [Preprint.]

[57] L. Zheng et al., "Judging LLM-as-a-judge with MT-Bench and Chatbot Arena," in *Advances in Neural Information Processing Systems (NeurIPS) 36, Datasets and Benchmarks Track*, 2023, pp. 46595-46623.

[58] Y. Liu, D. Iter, Y. Xu, S. Wang, R. Xu, and C. Zhu, "G-Eval: NLG evaluation using GPT-4 with better human alignment," in *Proc. 2023 Conf. Empirical Methods in Natural Language Processing (EMNLP)*, 2023, pp. 2511-2522, doi: 10.18653/v1/2023.emnlp-main.153.

[59] "Reliability without validity: A systematic, large-scale evaluation of LLM-as-a-judge models across agreement, consistency, and bias," arXiv:2606.19544, 2026. [Preprint.]

[60] S. Tan, S. Zhuang, K. Montgomery et al., "JudgeBench: A benchmark for evaluating LLM-based judges," in *Proc. Int. Conf. Learning Representations (ICLR)*, 2025. arXiv:2410.12784.

[61] "CODE-GEN: A human-in-the-loop RAG-based agentic AI system for multiple-choice question generation," arXiv:2604.03926, 2026. [Preprint.]

[62] U.S. Department of Labor, "O\*NET Resource Center," onetcenter.org. [Government data resource; taxonomy figures per O\*NET 28.x, accessed 2026.]

[63] European Commission, "ESCO — European Skills, Competences, Qualifications and Occupations," esco.ec.europa.eu. [EU data resource; 3,039 occupations / 13,939 skills, ESCO v1.2, accessed 2026.]

[64] N. Lambert, V. Pyatkin, J. Morrison et al., "RewardBench: Evaluating reward models for language modeling," in *Findings of the Association for Computational Linguistics: NAACL 2025*, 2025, pp. 1755-1797. arXiv:2403.13787.

[65] "EQGBench: Evaluating LLMs' educational question generation," arXiv:2508.10005, 2025. [Preprint.]

[66] B. Xu, Y. Bai, Y. Sun et al., "EduBench: A comprehensive benchmarking dataset for evaluating LLMs in diverse educational scenarios," arXiv:2505.16160, 2025. [Preprint.]

[67] M.-A. Côté et al., "TextWorld: A learning environment for text-based games," in *Computer Games (CGW 2018)*, Springer, 2019, pp. 41-75, doi: 10.1007/978-3-030-24337-1_3.

[68] M. Hausknecht, P. Ammanabrolu, M.-A. Côté, and X. Yuan, "Interactive fiction games: A colossal adventure," in *Proc. AAAI Conf. Artificial Intelligence*, vol. 34, no. 5, 2020, pp. 7903-7910.

[69] M. R. Lynn, "Determination and quantification of content validity," *Nursing Research*, vol. 35, no. 6, pp. 382-385, 1986.

[70] D. F. Polit, C. T. Beck, and S. V. Owen, "Is the CVI an acceptable indicator of content validity? Appraisal and recommendations," *Research in Nursing & Health*, vol. 30, no. 4, pp. 459-467, 2007, doi: 10.1002/nur.20199.

[71] D. M. Williamson, X. Xi, and F. J. Breyer, "A framework for evaluation and use of automated scoring," *Educational Measurement: Issues and Practice*, vol. 31, no. 1, pp. 2-13, 2012.

[72] K. Krippendorff, *Content Analysis: An Introduction to Its Methodology*, 2nd ed. Thousand Oaks, CA, USA: SAGE, 2004.

[73] A. B. Sai, T. Dixit, D. Y. Sheth, S. Mohan, and M. M. Khapra, "Perturbation CheckLists for evaluating NLG evaluation metrics," in *Proc. 2021 Conf. Empirical Methods in Natural Language Processing (EMNLP)*, 2021, pp. 7219-7234.

[74] P. Verga et al., "Replacing judges with juries: Evaluating LLM generations with a panel of diverse models," arXiv:2404.18796, 2024. [Preprint.]

[75] "Agentic knowledge tracing: A multi-agent LLM architecture for stealth assessment of financial literacy in serious games," arXiv:2606.25358, 2026. [Preprint.]

[76] W. Du, Z. Zhu, X. Xu, H. Che, and S. Chen, "CareerSim: Gamification design leveraging LLMs for career development reflection," in *Extended Abstracts of the 2024 CHI Conf. Human Factors in Computing Systems (CHI EA '24)*, Art. 71, pp. 1-7, doi: 10.1145/3613905.3650928. [Extended abstract.]

[77] P. Pataranutaporn et al., "Future You: A conversation with an AI-generated future self reduces anxiety, negative emotions, and increases future self-continuity," in *Proc. IEEE Frontiers in Education (FIE)*, 2024. arXiv:2405.12514.

[78] H. Jeon et al., "Letters from Future Self: Augmenting the letter-exchange exercise with LLM-based agents to enhance young adults' career exploration," in *Proc. 2025 CHI Conf. Human Factors in Computing Systems (CHI '25)*, Art. 100, pp. 1-21, doi: 10.1145/3706598.3714206.

[79] Z. Wang, Z. Zeng, Y. Li, and Z. Ding, "CareerPooler: AI-powered metaphorical pool simulation improves experience and outcomes in career exploration," arXiv:2509.11461, 2025. [Preprint.]

[80] S. Lee and H. Jeong, "'I Can Be Anything!' Bridging today and the future through generative AI-driven self-represented career imagination for children," in *Proc. 2026 CHI Conf. Human Factors in Computing Systems (CHI '26)*, doi: 10.1145/3772318.3790985.

[81] K. Ozaki, X. Geng, and M. Yamada, "Promoting career self-regulation in high school students using a career simulation game," in *Learning and Collaboration Technologies (HCII 2026)*, LNCS vol. 16733, Cham, Switzerland: Springer, 2026, pp. 416-431, doi: 10.1007/978-3-032-30784-2_26.

[82] H. Han, B. Park, and K. Seo, "A self-determination theory-based career counseling chatbot," in *Extended Abstracts of the 2025 CHI Conf. Human Factors in Computing Systems (CHI EA '25)*, pp. 1-9, doi: 10.1145/3706599.3720286. [Extended abstract.]

[83] Forage, "Free virtual job simulations and career prep," theforage.com. [Grey literature; accessed 2026, verify before citation.]

[84] EntryLevel, "AI job simulations," entrylevel.net. [Grey literature.]

[85] Anthropos, "AI job simulations: Verify real skills in work scenarios," anthropos.work. [Grey literature.]

[86] careersim.ai, "AI interview practice and workplace conversation simulator," careersim.ai. [Grey literature.]

[87] Latitude, "AI Dungeon," aidungeon.com; see also "AI Dungeon," Wikipedia. [Grey literature.]

[88] Character Technologies, "Character.AI," character.ai. [Grey literature.]

[89] Hidden Door, "Social roleplaying in your favorite fictional worlds," hiddendoor.co; and C. Fink, "Hidden Door turns fan worlds into licensed, revenue-sharing story platforms," *Forbes*, Aug. 14, 2025. [Grey literature.]

[90] "Ứng dụng tư vấn hướng nghiệp 4.0 JobWay," Vietnamese science-and-technology press, vista.gov.vn. [Grey literature.]

[91] JobTest.vn, "Nền tảng hướng nghiệp và đánh giá năng lực," jobtest.vn. [Grey literature.]

[92] Hướng nghiệp Sông An, huongnghiepsongan.com. [Grey literature.]

[93] "Hướng Nghiệp LwL (Lead with LOF)," Google Play / fptshop.com.vn. [Grey literature.]

[94] "Chatbot dự đoán tỉ lệ đỗ đại học và trắc nghiệm hướng nghiệp bằng AI của startup Việt," *Tuổi Trẻ*, 2026. [Grey literature.]

[95] Prime Minister of Vietnam, Decision No. 522/QĐ-TTg of 14 May 2018 approving the scheme "Career guidance and orientation for student streaming in general education, 2018–2025," 2018.

[96] "Tiếp tục đẩy mạnh hướng nghiệp, phân luồng trong giáo dục theo hướng lấy học sinh làm trung tâm," *Tạp chí Giáo dục*, 2025. [Grey literature.]

[97] Ho Chi Minh City People's Council, Resolution No. 489/NQ-HĐND on the socio-economic development plan for 2026–2030, 10 Dec. 2025, Art. 1, target (14). Available: https://hdnd.hochiminhcity.gov.vn/nghi-quyet/ (accessed 10 Dec. 2026). [Government document.]

[98] S. J. Hamstra, R. Brydges, R. Hatala, B. Zendejas, and D. A. Cook, "Reconsidering fidelity in simulation-based training," *Academic Medicine*, vol. 89, no. 3, pp. 387-392, 2014, doi: 10.1097/ACM.0000000000000130.

[99] National Assembly of Vietnam, Law No. 91/2025/QH15 on Personal Data Protection, 26 Jun. 2025, in force from 1 Jan. 2026. [Legislation.]

[100] Government of Vietnam, Decree No. 356/2025/NĐ-CP detailing a number of articles of, and measures for implementing, the Law on Personal Data Protection, 31 Dec. 2025, in force from 1 Jan. 2026. [Legislation.]

[101] H. Li et al., "Agreement between large language models and human raters in essay scoring: A research synthesis," arXiv:2512.14561, 2025. [Preprint.]

[102] O. Henkel, L. Hills, A. Boxer, B. Roberts, and Z. Levonian, "Can large language models make the grade? An empirical study evaluating LLMs' ability to mark short answer questions in K-12 education," in *Proc. 11th ACM Conf. Learning @ Scale (L@S)*, 2024, doi: 10.1145/3657604.3664693.

[103] K. P. Yancey, G. Laflair, A. Verardi, and J. Burstein, "Rating short L2 essays on the CEFR scale with GPT-4," in *Proc. 18th Workshop on Innovative Use of NLP for Building Educational Applications (BEA)*, 2023, pp. 576-584, doi: 10.18653/v1/2023.bea-1.49.

[104] M. Stahl, L. Biermann, A. Nehring, and H. Wachsmuth, "Exploring LLM prompting strategies for joint essay scoring and feedback generation," in *Proc. 19th Workshop on Innovative Use of NLP for Building Educational Applications (BEA)*, 2024. arXiv:2404.15845.

[105] V. Hackl, A. E. Müller, M. Granitzer, and M. Sailer, "Is GPT-4 a reliable rater? Evaluating consistency in GPT-4's text ratings," *Frontiers in Education*, vol. 8, 2023, doi: 10.3389/feduc.2023.1272229.

[106] N. Saka, I. Gati, and K. R. Kelly, "Emotional and personality-related aspects of career-decision-making difficulties," *Journal of Career Assessment*, vol. 16, no. 4, pp. 403-424, 2008, doi: 10.1177/1069072708318900.

[107] J. Hacker, A. Carr, M. Abrams, and S. D. Brown, "Development of the Career Indecision Profile: Factor structure, reliability, and validity," *Journal of Career Assessment*, vol. 21, no. 1, pp. 32-41, 2013, doi: 10.1177/1069072712453832.

[108] K. M. Taylor and N. E. Betz, "Applications of self-efficacy theory to the understanding and treatment of career indecision," *Journal of Vocational Behavior*, vol. 22, no. 1, pp. 63-81, 1983, doi: 10.1016/0001-8791(83)90006-4.

[109] J. P. Sampson Jr., G. W. Peterson, J. G. Lenz, R. C. Reardon, and D. E. Saunders, "The design and use of a measure of dysfunctional career thoughts among adults, college students, and high school students: The Career Thoughts Inventory," *Journal of Career Assessment*, vol. 6, no. 2, pp. 115-134, 1998, doi: 10.1177/106907279800600201.

[110] S. H. Osipow, C. G. Carney, J. L. Winer, B. Yanico, and M. Koschier, *The Career Decision Scale*, 3rd ed. Odessa, FL: Psychological Assessment Resources, 1987.

[111] W.-C. Mau, "Assessing career decision-making difficulties: A cross-cultural study," *Journal of Career Assessment*, vol. 9, no. 4, pp. 353-364, 2001, doi: 10.1177/106907270100900403.

[112] P. A. Creed and W. O. Yin, "Reliability and validity of a Chinese version of the Career Decision-Making Difficulties Questionnaire," *International Journal for Educational and Vocational Guidance*, vol. 6, no. 1, pp. 47-63, 2006, doi: 10.1007/s10775-006-0003-3.

[113] L. Sovet, J. Tak, and S. Jung, "Validation of the Career Decision-Making Difficulties Questionnaire among Korean college students," *Journal of Career Assessment*, vol. 23, no. 4, pp. 661-676, 2015, doi: 10.1177/1069072714553556.

[114] F. Chopra and I. Haaland, "Conducting qualitative interviews with AI," CESifo Working Paper No. 10666, 2023 (revised 2026). [Working paper.]

[115] E. Klang et al., "Advantages and pitfalls in utilizing artificial intelligence for crafting medical examinations: A medical education pilot study with GPT-4," *BMC Medical Education*, vol. 23, art. 772, 2023, doi: 10.1186/s12909-023-04752-w.

[116] R. J. Mislevy and G. D. Haertel, "Implications of evidence-centered design for educational testing," *Educational Measurement: Issues and Practice*, vol. 25, no. 4, pp. 6-20, 2006, doi: 10.1111/j.1745-3992.2006.00075.x.

[117] R. Ferrer, D. Turgut, Z. Chen, and S. Sonkar, "When can we trust LLM graders? Calibrating confidence for automated assessment," arXiv:2603.29559, 2026. [Preprint.]

[118] J. A. Hanley and A. Lippman-Hand, "If nothing goes wrong, is everything all right? Interpreting zero numerators," *JAMA*, vol. 249, no. 13, pp. 1743-1745, 1983, doi: 10.1001/jama.1983.03330370053031.

[119] K. Balog and A. M. Bakken, "'Act like a 5th grader' is not enough: Bounding knowledge in LLM-based user simulators," in *Findings of the Association for Computational Linguistics: EMNLP 2026*, 2026. arXiv:2608.30033.

[120] M. O. Riedl and V. Bulitko, "Interactive narrative: An intelligent systems approach," *AI Magazine*, vol. 34, no. 1, 2013, doi: 10.1609/aimag.v34i1.2449.

[121] Z. Li, C. Li, M. Zhang, Q. Mei, and M. Bendersky, "Retrieval augmented generation or long-context LLMs? A comprehensive study and hybrid approach," in *Proc. 2024 Conf. Empirical Methods in Natural Language Processing: Industry Track*, 2024. arXiv:2407.16833.

[122] Y. Peng et al., "Can LLM-as-a-judge reliably verify rubrics in agentic scenarios?" in *Proc. 2026 Conf. Empirical Methods in Natural Language Processing (EMNLP)*, 2026. arXiv:2606.29920.

[123] S. Kim et al., "The BiGGen Bench: A principled benchmark for fine-grained evaluation of language models with language models," in *Proc. 2025 Conf. North American Chapter of the Association for Computational Linguistics (NAACL)*, 2025. arXiv:2406.05761.

[124] J. Jung, M. Lu, S. C. Benker, and D. Darici, "How model size, temperature, and prompt style affect LLM-human assessment score alignment," presented at *NCME AIME 2025*. arXiv:2509.19329.

[125] W. Mansour, S. Albatarni, S. Eltanbouly, and T. Elsayed, "Can large language models automatically score proficiency of written essays?" in *Proc. LREC-COLING 2024*, 2024. arXiv:2403.06149.

[126] A. V. G. Schleifer, M. Ariely, B. Beigman Klebanov, A. Salman, and G. Alexandron, "Quality-conditioned agreement in automated short answer scoring: Mid-range degradation and the impact of task-specific adaptation," in *Proc. 21st Workshop on Innovative Use of NLP for Building Educational Applications (BEA)*, 2026. arXiv:2605.07647.

[127] M. Krumdick, C. Lovering, V. Reddy, S. Ebner, and C. Tanner, "No free labels: Limitations of LLM-as-a-judge without human grounding," arXiv:2503.05061, 2025. [Preprint.]

[128] A. Panickssery, S. R. Bowman, and S. Feng, "LLM evaluators recognize and favor their own generations," in *Advances in Neural Information Processing Systems (NeurIPS) 37*, 2024. arXiv:2404.13076.

[129] UK AI Security Institute, "Inspect AI: A framework for large language model evaluations," documentation. Available: https://inspect.aisi.org.uk/ (accessed 8 Oct. 2026).

[130] Z. Xu, F. Meng, K. Xu, C. Verbrugge, S. Lucas, and J. Zhao, "AI native games: A survey and roadmap," arXiv:2607.00527, 2026. [Preprint.]

[131] Ericsson, "Defining AI native," white paper. Available: https://www.ericsson.com/en/reports-and-papers/white-papers/ai-native (accessed 8 Oct. 2026).

[132] AI Singapore, "SEA-HELM leaderboard: Vietnamese," data updated 24 Nov. 2026, closed-weights models included. Available: https://leaderboard.sea-lion.ai/detailed/VI (accessed 3 Dec. 2026).

[133] Anthropic, OpenAI, Google, DeepSeek, and Alibaba Cloud, official API pricing pages (accessed 8-9 Oct. 2026); judge list prices from OpenRouter, "Zero data retention endpoints." Available: https://openrouter.ai/api/v1/endpoints/zdr (accessed 3 Dec. 2026).

[134] Stack Overflow, "2025 Developer Survey: Technology," 2025; usage among all respondents. Available: https://survey.stackoverflow.co/2025/technology (accessed 8 Oct. 2026).

[135] React Team, "React v19," 5 Dec. 2024. Available: https://react.dev/blog/2024/12/05/react-19 (accessed 8 Oct. 2026).

[136] Vite Team, "Vite 8.0 is out!," 12 Mar. 2026. Available: https://vite.dev/blog/announcing-vite8 (accessed 8 Oct. 2026).

[137] Google Chrome, "Lighthouse throttling," Lighthouse documentation; mobile profile of 150 ms round-trip time, 1.6 Mbit/s download, and four-fold CPU slowdown. Available: https://github.com/GoogleChrome/lighthouse/blob/main/docs/throttling.md (accessed 8 Oct. 2026).

[138] Poimandres, "React Three Fiber documentation." Available: https://r3f.docs.pmnd.rs (accessed 8 Oct. 2026).

[139] MDN Web Docs, "WebGL best practices." Available: https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices (accessed 8 Oct. 2026).

[140] World Wide Web Consortium, "Web Content Accessibility Guidelines (WCAG) 2.1," W3C Recommendation, 2018, updated 2023. Available: https://www.w3.org/TR/WCAG21/. [Standard.]

[141] A. Wathan et al., "Tailwind CSS v4.0," 22 Jan. 2025. Available: https://tailwindcss.com/blog/tailwindcss-v4 (accessed 8 Oct. 2026).

[142] Poimandres, "Zustand: bear necessities for state management in React." Available: https://github.com/pmndrs/zustand (accessed 8 Oct. 2026).

[143] Remix Team, "React Router v7," 22 Nov. 2024. Available: https://remix.run/blog/react-router-v7 (accessed 8 Oct. 2026).

[144] MDN Web Docs, "Using server-sent events." Available: https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events (accessed 8 Oct. 2026).

[145] TanStack, "TanStack Query documentation." Available: https://tanstack.com/query (accessed 8 Oct. 2026).

[146] Adobe, "React Aria." Available: https://react-spectrum.adobe.com/react-aria/ (accessed 8 Oct. 2026).

[147] Unicode Consortium, "CLDR: Plural rules," exposed in browsers by the Intl.PluralRules interface of ECMA-402. Available: https://cldr.unicode.org/index/cldr-spec/plural-rules (accessed 8 Oct. 2026).

[148] React Team, "Common components: dangerouslySetInnerHTML," React escapes text content unless raw HTML is injected explicitly. Available: https://react.dev/reference/react-dom/components/common (accessed 8 Oct. 2026).

[149] NestJS, "NestJS documentation: modules, guards, and queues." Available: https://docs.nestjs.com (accessed 8 Oct. 2026).

[150] A. Cockburn, "Hexagonal architecture," 2005. Available: https://alistair.cockburn.us/hexagonal-architecture/ (accessed 8 Oct. 2026).

[151] PostgreSQL Global Development Group, "PostgreSQL documentation: partial indexes." Available: https://www.postgresql.org/docs/current/indexes-partial.html (accessed 8 Oct. 2026).

[152] PostgreSQL Global Development Group, "PostgreSQL documentation: JSON types." Available: https://www.postgresql.org/docs/current/datatype-json.html (accessed 8 Oct. 2026).

[153] Prisma, "Prisma ORM v7.0.0: Rust-free Prisma Client becomes the default," 19 Nov. 2025. Available: https://www.prisma.io/changelog/2025-11-19 (accessed 8 Oct. 2026).

[154] Taskforce.sh, "BullMQ documentation." Available: https://docs.bullmq.io (accessed 8 Oct. 2026).

[155] OWASP Foundation, "Password Storage Cheat Sheet," recommends Argon2id. Available: https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html (accessed 8 Oct. 2026).

[156] T. Lodderstedt, J. Bradley, A. Labunets, and D. Fett, "Best Current Practice for OAuth 2.0 Security," RFC 9700, IETF, Jan. 2025, doi: 10.17487/RFC9700.

[157] OWASP Foundation, "Application Security Verification Standard 5.0.0," May 2025. Available: https://owasp.org/www-project-application-security-verification-standard/ (accessed 8 Oct. 2026).

[158] Nrwl, "Nx documentation: affected tasks, caching, and module boundaries." Available: https://nx.dev/docs (accessed 8 Oct. 2026).

[159] Government of Vietnam, Decree No. 53/2022/NĐ-CP detailing a number of articles of the Law on Cybersecurity, 15 Aug. 2022, in force from 1 Oct. 2022, Art. 26. [Legislation.]

[160] Tilleke & Gibbins, "What do Vietnam's new data localization requirements mean for domestic enterprises?," 8 Sep. 2022. Available: https://www.tilleke.com (accessed 8 Oct. 2026). [Legal commentary.]

[161] "Service providers bet on the cloud," *Vietnam Investment Review*, 15 Aug. 2023. Available: https://vir.com.vn (accessed 8 Oct. 2026). [Grey literature.]

[162] "AWS launches Local Zone cloud location in Hanoi, Vietnam," *DatacenterDynamics*, Jun. 2026. Available: https://www.datacenterdynamics.com (accessed 8 Oct. 2026). [Grey literature.]

[163] M. Fowler, "MonolithFirst," 3 Jun. 2015. Available: https://martinfowler.com/bliki/MonolithFirst.html (accessed 8 Oct. 2026).

[164] Microsoft, "Event Sourcing pattern," Azure Architecture Center. Available: https://learn.microsoft.com/en-us/azure/architecture/patterns/event-sourcing (accessed 8 Oct. 2026).

[165] C. Richardson, "Pattern: Transactional outbox." Available: https://microservices.io/patterns/data/transactional-outbox.html (accessed 8 Oct. 2026).

[166] OWASP Foundation, "OWASP Top 10 for LLM Applications 2025," LLM01:2025 Prompt Injection. Available: https://genai.owasp.org/llm-top-10/ (accessed 8 Oct. 2026).

[167] "Hơn 1,16 triệu thí sinh đăng ký dự thi tốt nghiệp THPT năm 2025," Government of Vietnam portal, 28 Apr. 2025: 1,122,507 students enrolled in grade 12 among 1,165,289 registrations. Available: https://media.chinhphu.vn/hon-116-trieu-thi-sinh-dang-ky-du-thi-tot-nghiep-thpt-nam-2025-102250428183313319.htm (accessed 10 Dec. 2026).

[168] Microsoft, "Queue-Based Load Leveling pattern," Azure Architecture Center. Available: https://learn.microsoft.com/en-us/azure/architecture/patterns/queue-based-load-leveling (accessed 8 Oct. 2026).

[169] Vercel, "Next.js documentation: Server and Client Components." Available: https://nextjs.org/docs/app/getting-started/server-and-client-components (accessed 20 Oct. 2026).

[170] Vue.js, "Vue.js guide: Introduction." Available: https://vuejs.org/guide/introduction.html (accessed 20 Oct. 2026).

[171] TresJS, "TresJS documentation: declarative three.js for Vue." Available: https://docs.tresjs.org (accessed 20 Oct. 2026).

[172] CSS Modules, "CSS Modules." Available: https://github.com/css-modules/css-modules (accessed 20 Oct. 2026).

[173] styled-components, "styled-components documentation." Available: https://styled-components.com/docs (accessed 20 Oct. 2026).

[174] Redux, "Redux Toolkit." Available: https://redux-toolkit.js.org (accessed 20 Oct. 2026).

[175] TanStack, "TanStack Router documentation." Available: https://tanstack.com/router (accessed 20 Oct. 2026).

[176] MDN Web Docs, "The WebSocket API (WebSockets)." Available: https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API (accessed 20 Oct. 2026).

[177] MUI, "Material UI." Available: https://mui.com/material-ui/ (accessed 20 Oct. 2026).

[178] i18next, "i18next documentation." Available: https://www.i18next.com (accessed 20 Oct. 2026).

[179] VMware Tanzu, "Spring Boot." Available: https://spring.io/projects/spring-boot (accessed 20 Oct. 2026).

[180] R. Pressler and A. Bateman, "JEP 444: Virtual Threads," OpenJDK, 2023. Available: https://openjdk.org/jeps/444 (accessed 20 Oct. 2026).

[181] S. Ramírez, "FastAPI documentation." Available: https://fastapi.tiangolo.com (accessed 20 Oct. 2026).

[182] MongoDB, "MongoDB manual: Transactions." Available: https://www.mongodb.com/docs/manual/core/transactions/ (accessed 20 Oct. 2026).

[183] Oracle, "MySQL 8.4 Reference Manual: CREATE INDEX statement," functional key parts. Available: https://dev.mysql.com/doc/refman/8.4/en/create-index.html (accessed 20 Oct. 2026).

[184] Broadcom, "RabbitMQ documentation." Available: https://www.rabbitmq.com/docs (accessed 20 Oct. 2026).

[185] T. Jones et al., "pg-boss: queueing jobs in PostgreSQL from Node.js." Available: https://github.com/timgit/pg-boss (accessed 20 Oct. 2026).

[186] Keycloak, "Keycloak documentation." Available: https://www.keycloak.org/documentation (accessed 20 Oct. 2026).

[187] Google, "Firebase Authentication." Available: https://firebase.google.com/docs/auth (accessed 20 Oct. 2026).

[188] TypeStack, "class-validator." Available: https://github.com/typestack/class-validator (accessed 20 Oct. 2026).

[189] Ajv, "Ajv JSON schema validator." Available: https://ajv.js.org (accessed 20 Oct. 2026).

[190] C. McDonnell, "Zod: JSON Schema," z.toJSONSchema(). Available: https://zod.dev/json-schema (accessed 20 Oct. 2026).

[191] BerriAI, "LiteLLM documentation." Available: https://docs.litellm.ai (accessed 20 Oct. 2026).

[192] OpenRouter, "OpenRouter documentation." Available: https://openrouter.ai/docs (accessed 20 Oct. 2026).

[193] Ollama, "OpenAI compatibility." Available: https://docs.ollama.com/api/openai-compatibility (accessed 20 Oct. 2026).

[194] vLLM, "OpenAI-compatible server." Available: https://docs.vllm.ai/en/latest/serving/openai_compatible_server.html (accessed 20 Oct. 2026).

[195] Anthropic, "OpenAI SDK compatibility," states the layer is not considered a long-term or production-ready solution and that the strict parameter is ignored. Available: https://docs.anthropic.com/en/api/openai-sdk (accessed 20 Oct. 2026).

[196] Google, "Gemini API: OpenAI compatibility." Available: https://ai.google.dev/gemini-api/docs/openai (accessed 20 Oct. 2026).

[197] LangChain, "LangChain documentation: Introduction." Available: https://python.langchain.com/docs/introduction/ (accessed 20 Oct. 2026).

[198] promptfoo, "promptfoo documentation: Intro." Available: https://www.promptfoo.dev/docs/intro/ (accessed 20 Oct. 2026).

[199] H. Inan et al., "Llama Guard: LLM-based input-output safeguard for human-AI conversations," arXiv:2312.06674, 2023. [Preprint.]

[200] Alibaba Cloud, "Structured output," Model Studio documentation. Available: https://www.alibabacloud.com/help/en/model-studio/qwen-structured-output (accessed 20 Oct. 2026).

[201] DeepSeek, "JSON output," DeepSeek API documentation. Available: https://api-docs.deepseek.com/guides/json_mode (accessed 20 Oct. 2026).

[202] Google Chrome, "Lighthouse score variability," Lighthouse documentation. Available: https://github.com/GoogleChrome/lighthouse/blob/main/docs/variability.md (accessed 20 Oct. 2026).

[203] W3C Web Accessibility Initiative, "Selecting web accessibility evaluation tools." Available: https://www.w3.org/WAI/test-evaluate/tools/selecting/ (accessed 20 Oct. 2026).

[204] Grafana Labs, "Open and closed models," Grafana k6 documentation. Available: https://grafana.com/docs/k6/latest/using-k6/scenarios/concepts/open-vs-closed/ (accessed 20 Oct. 2026).

[205] C. A. Field and A. H. Welsh, "Bootstrapping clustered data," *Journal of the Royal Statistical Society: Series B (Statistical Methodology)*, vol. 69, no. 3, pp. 369-390, 2007, doi: 10.1111/j.1467-9868.2007.00593.x.

[206] Ministry of Education and Training of Vietnam, Circular No. 16/2026/TT-BGDĐT on career guidance and student streaming in education, 24 Mar. 2026, in force from 24 Mar. 2026. Available: https://vanban.chinhphu.vn/?pageid=27160&docid=217321 (accessed 10 Dec. 2026). [Legislation.]

[207] OpenRouter, "Zero data retention," "Data collection," and "Provider routing," OpenRouter documentation; and "Privacy policy," updated 2 Dec. 2026. Available: https://openrouter.ai/docs/guides/features/zdr, https://openrouter.ai/docs/guides/privacy/data-collection, https://openrouter.ai/docs/guides/routing/provider-selection, https://openrouter.ai/privacy (accessed 10 Dec. 2026).

[208] National Assembly of Vietnam, Law No. 134/2025/QH15 on Artificial Intelligence, 10 Dec. 2025, in force from 1 Mar. 2026, Art. 11. Available: https://vanban.chinhphu.vn/?pageid=27160&docid=216334 (accessed 10 Dec. 2026). [Legislation.]

[209] Government of Vietnam, Decree No. 142/2026/NĐ-CP, 30 Apr. 2026, in force from 1 May 2026, Art. 16 to 18 (information on AI systems; marking and labelling of AI output). [Legislation.]

[210] Prime Minister of Vietnam, Decision No. 33/2026/QĐ-TTg, 30 Jun. 2026, in force from 15 Aug. 2026, Annex I, item 2 (automated assessment in the national education system). [Legislation.]

[211] National Assembly of Vietnam, Law No. 116/2025/QH15 on Cybersecurity, 10 Dec. 2025, in force from 1 Jul. 2026, Art. 25. Available: https://congbao.chinhphu.vn/van-ban/luat-so-116-2025-qh15-468678/61574.htm (accessed 10 Dec. 2026). [Legislation.]

[212] Government of Vietnam, Decree No. 333/2026/NĐ-CP, 19 Aug. 2026, in force from 19 Aug. 2026, Art. 19 and 20 (data to be stored in Vietnam). [Legislation.]

[213] OpenRouter, "List endpoints with zero data retention," API reference, `GET /api/v1/endpoints/zdr`; list prices of the models of Section 7.3.2 read on 12 and 19 Nov. and 4 Dec. 2026.

[214] Anthropic, "Models overview," Claude Platform Docs. Available: https://platform.claude.com/docs/en/models/overview (accessed 11 Dec. 2026).

[215] OpenAI, "Models," OpenAI API documentation. Available: https://developers.openai.com/api/docs/models (accessed 11 Dec. 2026).

[216] Google, "Models," Gemini API documentation. Available: https://aistudio.google.com/docs/models (accessed 11 Dec. 2026).

[217] I. Ong et al., "RouteLLM: Learning to route LLMs with preference data," in *Proc. Int. Conf. Learning Representations (ICLR)*, 2025, arXiv:2406.18665.

# Appendix 1 — Use case descriptions {++}

The use cases of the model of Section 5.1.2, described in full for those associated directly with an actor or involving the AI model, and in abbreviated form for the included and extending ones. They are grouped by actor. Perform scenario (UC-E11), the key use case, is described in Section 5.1.2 and is not repeated here.

Explorer use cases.

\begin{usecase}{UC-E01}{Register account}
\ucrow{Dependencies}{%
  \ucitem{FR-01 \textit{Register, sign in with a password or Google, and recover the account}}
  \ucitem{NFR-05 \textit{Minimal, encrypted, deletable personal data}}
  \ucitem{NFR-17 \textit{Passwords hashed, traffic encrypted}}
  \ucitem{DR-16 \textit{User accounts, linked Google identities, roles, assignments, and activity log}}}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{a visitor without an account creates one to start exploring}.}
\ucrow{Precondition}{\textit{The visitor has opened JobQuest and is not signed in.}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{Actor \textit{visitor opens JobQuest}.}
\ucstep{2}{The system \textit{checks access and shows the sign-in screen}.}
\ucstep{3}{Actor \textit{visitor chooses to register and provides the account details}.}
\ucstep{4}{The system \textit{checks the account details and creates the account}.}
\ucstep{5}{The system \textit{starts a session}.}
\ucstep{6}{The system \textit{opens the Get-to-know-me quiz}.}
\ucrow{Postcondition}{\textit{The account exists and the explorer is signed in.}}
\ucsteps{Alternative Sequence}
\ucstep{3}{Actor \textit{visitor chooses to sign in with Google}. The system \textit{verifies the Google identity}; on the first Google sign-in it \textit{creates the account and links the Google identity to it}. The sequence \textit{continues at step 5}.}
\ucsteps{Exceptions}
\ucstep{2}{If \textit{the visitor is already signed in}, the session continues, then this use case \textit{is cancelled}.}
\ucstep{3}{If \textit{the visitor already has an account}, the visitor \textit{signs in with the password or with Google instead}, then this use case \textit{is cancelled}.}
\ucstep{6}{If \textit{the explorer has already completed the quiz}, the system \textit{opens the Galaxy Map}.}
\ucrow{Comments}{\textit{Only minimal personal data is collected and stored encrypted (NFR-05). Passwords are stored as salted hashes (NFR-17). A Google identity links to one account only (DR-16).}}
\end{usecase}

\begin{usecase}{UC-E02}{Manage account}
\ucrow{Dependencies}{%
  \ucitem{FR-02 \textit{Edit, sign out of, and delete the account}}
  \ucitem{FR-03 \textit{Retakable Get-to-know-me quiz}}
  \ucitem{FR-18 \textit{Past scenario feedback}}
  \ucitem{NFR-05 \textit{Minimal, encrypted, deletable personal data}}
  \ucitem{DR-06 \textit{User progress, including end-of-scenario feedback}}
  \ucitem{DR-16 \textit{User accounts, roles, assignments, and activity log}}}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{an explorer edits, signs out of, or deletes their account, retakes the Get-to-know-me quiz, or views past feedback}.}
\ucrow{Precondition}{\textit{The explorer is signed in.}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{Actor \textit{explorer opens the profile}.}
\ucstep{2}{Actor \textit{explorer opens the account settings}.}
\ucstep{3}{Actor \textit{explorer edits the account details}.}
\ucstep{4}{The system \textit{saves the changes}.}
\ucrow{Postcondition}{\textit{The account details are up to date.}}
\ucsteps{Exceptions}
\ucstep{2}{If \textit{the explorer chooses to retake the quiz}, UC-E03 \textit{Complete Get-to-know-me quiz} starts. If \textit{the explorer chooses neither}, the system \textit{opens the Galaxy Map}.}
\ucstep{2}{If \textit{the explorer chooses to view past feedback}, the system \textit{loads the end-of-scenario feedback of each past attempt and shows it}.}
\ucstep{3}{If \textit{the explorer signs out}, the system \textit{ends the session}.}
\ucstep{3}{If \textit{the explorer deletes the account}, the system \textit{deletes the personal data and ends the session}.}
\ucrow{Comments}{\textit{Account deletion removes personal data as defined in NFR-05.}}
\end{usecase}

\begin{usecase}{UC-E03}{Complete Get-to-know-me quiz}
\ucrow{Dependencies}{%
  \ucitem{FR-03 \textit{Optional, retakable RIASEC orientation quiz}}
  \ucitem{FR-04 \textit{Portrait for the RIASEC profile, including the social index}}
  \ucitem{NFR-05 \textit{Minimal, encrypted, deletable personal data}}
  \ucitem{DR-12 \textit{Quiz answers, RIASEC profile, and fixed portrait texts}}
  \ucitem{Includes UC-E04 \textit{Build user portrait}}}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{an explorer takes the optional RIASEC quiz to find where to start}.}
\ucrow{Precondition}{\textit{The explorer is signed in.}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{Actor \textit{explorer opens the Get-to-know-me quiz and chooses to take it now}.}
\ucstep{2}{The system \textit{shows the quiz questions}.}
\ucstep{3}{Actor \textit{explorer answers every question and submits the answers}.}
\ucstep{4}{The system \textit{calculates the RIASEC profile}.}
\ucstep{5}{The system \textit{picks two or three occupation regions to try first from the region cards} (D-125).}
\ucstep{6}{The system \textit{picks the portrait for the highest-scoring RIASEC type} (UC-E04).}
\ucstep{7}{The system \textit{saves the profile, replacing any earlier result}.}
\ucstep{8}{Actor \textit{explorer views the self-reported portrait, the social index, and the regions to try first}.}
\ucstep{9}{Actor \textit{explorer goes on to the Galaxy Map}, and the system \textit{opens it}.}
\ucrow{Postcondition}{\textit{The RIASEC profile, the portrait, and the regions to try are stored.}}
\ucsteps{Exceptions}
\ucstep{1}{If \textit{the explorer skips the quiz}, the system \textit{opens the Galaxy Map}, then this use case \textit{is cancelled}.}
\ucstep{3}{If \textit{some answers are missing}, the system \textit{highlights them}, then step 3 \textit{repeats}.}
\ucrow{Comments}{\textit{The quiz follows Holland's RIASEC model \cite{r41}. No AI is used in the quiz: the regions are computed and the portrait is selected by the system. Two or three regions are shown, out of six that group all 221 occupations (D-125).}}
\end{usecase}

\begin{usecase}{UC-E04}{Build user portrait}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{a RIASEC profile has to be turned into a portrait}.}
\ucrow{Precondition}{\textit{The RIASEC profile has been calculated (UC-E03, step 4).}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{The system \textit{takes the Social score as the social index}.}
\ucstep{2}{The system \textit{finds the highest-scoring RIASEC type of the profile}.}
\ucstep{3}{The system \textit{selects the fixed portrait text written in advance for that type}.}
\ucstep{4}{The system \textit{labels the portrait as self-reported and not validated}.}
\ucrow{Postcondition}{\textit{The portrait is stored with the profile.}}
\ucrow{Comments}{\textit{There is one portrait text for each of the six RIASEC types (FR-04, DR-12). No AI is involved, so the portrait needs no safety check.}}
\end{usecase}

\begin{usecase}{UC-E05}{Explore occupations}
\ucrow{Dependencies}{%
  \ucitem{FR-05 \textit{Galaxy Map and occupation profiles}}
  \ucitem{FR-06 \textit{Entry level open to every explorer}}
  \ucitem{DR-15 \textit{Occupation catalogue}}
  \ucitem{Extended by UC-E06, UC-E07, UC-E08}}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{an explorer browses the published occupations on the Galaxy Map}.}
\ucrow{Precondition}{\textit{The explorer is signed in.}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{Actor \textit{explorer opens the Galaxy Map}.}
\ucstep{2}{The system \textit{shows every published occupation}.}
\ucstep{3}{Actor \textit{explorer selects an occupation}.}
\ucstep{4}{The system \textit{opens the entry level of the occupation}.}
\ucstep{5}{The system \textit{opens the occupation map}.}
\ucstep{6}{Actor \textit{explorer reads the occupation profile} (UC-E06).}
\ucrow{Postcondition}{\textit{The explorer is on the occupation map with the entry level open.}}
\ucsteps{Exceptions}
\ucstep{3}{If \textit{an occupation has already been chosen}, for example from the quiz, the sequence \textit{continues at step 4}.}
\ucstep{4}{If \textit{the explorer's competencies overlap with this occupation}, UC-E07 \textit{Enter adjacent occupation} runs.}
\ucstep{6}{Actor \textit{explorer may skip the profile and choose a level} (UC-E08).}
\ucrow{Comments}{\textit{The entry level opens with zero credit and without any adjacency check (FR-06).}}
\end{usecase}

\begin{usecase}{UC-E06}{View occupation profile}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{an explorer reads the profile of the selected occupation}.}
\ucrow{Precondition}{\textit{An occupation is selected.}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{Actor \textit{explorer chooses to read the profile}.}
\ucstep{2}{The system \textit{shows all profile fields, the main downsides, and a description of every level}.}
\ucstep{3}{The system \textit{shows the average rating if enough ratings exist}.}
\ucrow{Postcondition}{\textit{The explorer returns to the occupation map.}}
\end{usecase}

\begin{usecase}{UC-E07}{Enter adjacent occupation}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{the explorer's recorded competencies overlap with the selected occupation}.}
\ucrow{Precondition}{\textit{An occupation is selected, and the explorer has recorded competencies.}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{The system \textit{compares the explorer's competencies with the adjacency data of the occupation}.}
\ucstep{2}{The system \textit{unlocks a higher starting level if the overlap conditions are met}.}
\ucstep{3}{The system \textit{keeps the entry level open, except in the twelve occupations covered by the exception of BR-01, whose own condition is checked}.}
\ucrow{Postcondition}{\textit{The explorer can start at the entry level or at the unlocked level.}}
\end{usecase}

\begin{usecase}{UC-E08}{Choose scenario}
\ucrow{Dependencies}{%
  \ucitem{FR-08 \textit{Enrol in levels, choose scenarios, unlock the next level}}
  \ucitem{FR-33 \textit{One active scenario per task}}
  \ucitem{DR-06 \textit{User progress}}
  \ucitem{Includes UC-E09; extended by UC-E10; extends UC-E05}}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{an explorer chooses a level, enrols in it, and picks a quest}.}
\ucrow{Precondition}{\textit{The explorer is on the occupation map.}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{Actor \textit{explorer chooses a level}.}
\ucstep{2}{The system \textit{shows the level description} (UC-E09).}
\ucstep{3}{The system \textit{confirms that the level is unlocked}.}
\ucstep{4}{Actor \textit{explorer enrols in the level}.}
\ucstep{5}{The system \textit{saves the enrolment}.}
\ucstep{6}{The system \textit{opens the Island Map}.}
\ucstep{7}{Actor \textit{explorer chooses a main quest}, then UC-E11 \textit{Perform scenario} starts.}
\ucrow{Postcondition}{\textit{The explorer is enrolled in the level and has chosen a scenario.}}
\ucsteps{Exceptions}
\ucstep{3}{If \textit{the level is locked}, the system \textit{shows the required credit}, then step 1 \textit{repeats}.}
\ucstep{4}{If \textit{the explorer is already enrolled}, the sequence \textit{continues at step 6}.}
\ucstep{7}{If \textit{the explorer chooses a side quest}, UC-E10 \textit{Complete side quest} runs.}
\ucrow{Comments}{\textit{A task has at most one active scenario (FR-33), so choosing a quest means choosing a task.}}
\end{usecase}

\begin{usecase}{UC-E09}{View level description}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{an explorer chooses a level}.}
\ucrow{Precondition}{\textit{The explorer is on the occupation map.}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{The system \textit{shows what the level involves and the credit needed to unlock it}.}
\ucrow{Postcondition}{\textit{The explorer knows what the level involves.}}
\end{usecase}

\begin{usecase}{UC-E10}{Complete side quest}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{an explorer does a side quest of the level}.}
\ucrow{Precondition}{\textit{The explorer is enrolled in the level and is on the Island Map.}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{Actor \textit{explorer chooses a side quest}.}
\ucstep{2}{Actor \textit{explorer completes the side quest in a free slot of the week}.}
\ucstep{3}{The system \textit{deducts the health the quest costs and adds its fixed reward, without grading by AI} (D-135).}
\ucrow{Postcondition}{\textit{The reward and the health cost are recorded.}}
\end{usecase}

Perform scenario (UC-E11) is described in Section 5.1.2.

\begin{usecase}{UC-E11}{Perform scenario}
\ucrow{Dependencies}{%
  \ucitem{FR-09 \textit{Offer role, team, and context before each scenario}}
  \ucitem{FR-10, FR-12 \textit{Actions in a shift; characters' replies and follow-up questions}}
  \ucitem{FR-11, FR-14, FR-15 \textit{Segment grading; result, evidence, and guidance; recorded competencies}}
  \ucitem{NFR-01 to NFR-04 \textit{Narration and grading time; progress survives interruption and provider failure}}
  \ucitem{NFR-05, NFR-07, NFR-15 \textit{De-identified data; AI disclosure; narration within expert limits}}
  \ucitem{DR-06, DR-07 \textit{User progress; assessment records}}
  \ucitem{Includes UC-E13; extended by UC-E12, UC-E14, UC-E15, UC-E16; extends UC-E08}}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{an explorer plays a shift of a published scenario in a level they are enrolled in}.}
\ucrow{Precondition}{\textit{The explorer is signed in, is enrolled in the level, and has chosen a main quest (UC-E08).}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{The system \textit{checks that the scenario is available, rebuilds the run from its recorded events, and, for a new run, shows the introduction slides}.}
\ucstep{2}{Actor \textit{explorer reads the company, the role, the colleagues, and the team rules, and may open the scenario context} (UC-E12).}
\ucstep{3}{The system \textit{shows the workspace, the clock with its time budget, and the goal of the shift}.}
\ucstep{4}{Actor \textit{explorer chooses an action (opening a tool, talking to a character, working on an artefact, or answering a node) and submits it as a turn}.}
\ucstep{5}{The system \textit{resolves the turn} (UC-E13): \textit{it appends the turn to the run log, advances the clock, and fires any node that falls due}.}
\ucstep{6}{The system \textit{shows the characters' lines and the result of the action}.}
\ucstep{7}{Steps 4--6 \textit{repeat until the time budget is spent or the last node closes}.}
\ucstep{8}{The system \textit{shows ``Looking back on the shift'' with the moments the narrative left open}.}
\ucstep{9}{Actor \textit{explorer answers the review prompts}.}
\ucstep{10}{The system \textit{opens the summary, shows grading as pending until every segment is settled, then shows the result, the quoted evidence, and the guidance}.}
\ucstep{11}{The system \textit{updates progress and play history, and unlocks the next level if the required tiers and keywords are reached}.}
\ucstep{12}{Actor \textit{explorer views the result, the evidence, and the guidance, then returns to the map}.}
\ucrow{Postcondition}{\textit{The run log, the graded segments with their evidence, the progress, and the play history are stored, and the explorer has received the result, the evidence, and the guidance.}}
\ucsteps{Exceptions}
\ucstep{1}{If \textit{the scenario is not available}, the system \textit{shows a notice}, and actor \textit{explorer returns to the map}, then this use case \textit{is cancelled}.}
\ucstep{4}{Actor \textit{explorer may open a hint} (UC-E15); \textit{its use is recorded and lowers the weight of the response as evidence}.}
\ucstep{4}{If \textit{time runs out on a timed node}, the system \textit{records the node as unanswered, with no separate penalty}.}
\ucstep{5}{If \textit{a character asks the explorer a question}, UC-E14 \textit{Answer follow-up question} runs.}
\ucstep{5}{If \textit{no model can produce acceptable output}, the system \textit{pauses the run, keeps its progress, and notifies the explorer within 10\,s}; actor \textit{explorer resumes later} (NFR-04).}
\ucstep{6}{If \textit{the content seems wrong}, actor \textit{explorer flags it} (UC-E16).}
\ucstep{6}{If \textit{the explorer leaves}, the system \textit{keeps every recorded turn}; \textit{the run later resumes from its events}.}
\ucstep{10}{If \textit{a segment cannot be graded}, the system \textit{shows it as not available, never as zero}.}
\ucstep{11}{If \textit{the credit is not enough}, \textit{the explorer may replay the scenarios of the level; the attempt with the highest total counts for each} (BR-11).}
\ucrow{Comments}{\textit{The engine decides who speaks and whether a question may be asked; AI writes the lines only, and no pre-written text replaces model output (D-92). Grading runs in the background as each segment closes and never blocks play (NFR-02). Credit is capped per soft-skill group per shift (FR-15).}}
\end{usecase}

\begin{usecase}{UC-E12}{View scenario context}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{an explorer chooses to read the full context of a scenario from its intro}.}
\ucrow{Precondition}{\textit{The scenario intro is shown (UC-E11, step 1).}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{Actor \textit{explorer opens the scenario context}.}
\ucstep{2}{The system \textit{shows the role, the team, the goal, and the working context}.}
\ucstep{3}{Actor \textit{explorer reads the role and goal}.}
\ucrow{Postcondition}{\textit{The explorer returns to the scenario, before the first activity.}}
\ucrow{Comments}{\textit{The intro is always shown; the full context is optional, and an explorer who skips it goes straight to the first activity (FR-09).}}
\end{usecase}

\begin{usecase}{UC-E13}{Resolve activity}
\ucrow{Dependencies}{%
  \ucitem{FR-10 \textit{Actions in a shift}}
  \ucitem{FR-11 \textit{Segment grading by three judges, backed by quotations}}
  \ucitem{FR-12 \textit{Characters' lines written within the turn the engine assigns}}
  \ucitem{FR-13, FR-15 \textit{Hint weighting; capped competencies}}
  \ucitem{NFR-02, NFR-03, NFR-04, NFR-05, NFR-14, NFR-17}
  \ucitem{DR-07 \textit{Assessment records, including each judge's answers and the combined levels}}
  \ucitem{Included by UC-E11 and UC-E14}}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{a turn submitted by the explorer has to be resolved and, when it closes a segment, graded}. \textit{In a shift, an activity is a node or an action of the explorer.}}
\ucrow{Precondition}{\textit{The explorer has submitted a turn with its turn identifier.}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{The system \textit{checks whether the turn identifier is already recorded}.}
\ucstep{2}{The system \textit{appends the turn to the run log and lets the engine apply it to the state}.}
\ucstep{3}{The system \textit{resolves the turn with the engine alone and returns the result}.}
\ucstep{4}{If \textit{the turn closes a segment}, the system \textit{records a grading job in the same transaction and queues it}.}
\ucstep{5}{The system \textit{de-identifies the segment and sends it to three AI judges in parallel, as separated data, with the checklist of the segment}.}
\ucstep{6}{Each AI judge \textit{answers every yes-or-no question of the checklist, quoting the explorer's words or citing an action}.}
\ucstep{7}{The system \textit{checks every quotation, computes the level of each sub-item from the answers, and combines the three judges}.}
\ucstep{8}{The system \textit{stores each judge's answers, the combined levels, the flags, and the provenance of every call, and notifies the explorer's screen}.}
\ucrow{Postcondition}{\textit{The turn is recorded once; when a segment closed, its levels, flags, and evidence are stored with their quotations.}}
\ucsteps{Exceptions}
\ucstep{1}{If \textit{the identifier is already recorded}, the system \textit{returns the recorded result}, then this use case \textit{ends}.}
\ucstep{3}{If \textit{the engine needs AI}, the system \textit{acknowledges the turn at once}, and a worker \textit{obtains the checker's answer or the characters' lines}. \textit{Output that fails the rule checks is regenerated up to twice and then requested from another model of the role}; if \textit{no model passes}, the system \textit{pauses the run with its progress kept} (NFR-04).}
\ucstep{6}{If \textit{a judge fails at both tiers}, \textit{grading waits; from the third attempt the two remaining judges are combined by the lower level; with fewer than two judges grading stays pending until the attempts are used, after which the segment is marked failed and its turns are kept}.}
\ucstep{7}{If \textit{a quotation is not found}, \textit{that yes counts as no}.}
\ucrow{Comments}{\textit{Levels are computed by code and never set by a judge. Grading runs in the background and never blocks play (NFR-02). Instructions written inside the explorer's text are ignored (NFR-17). Agreement with experts is checked under NFR-14.}}
\end{usecase}

\begin{usecase}{UC-E14}{Answer follow-up question}
\ucrow{Dependencies}{%
  \ucitem{FR-12 \textit{Characters' follow-up questions written by AI}}
  \ucitem{NFR-01 \textit{Narration time}}
  \ucitem{NFR-15 \textit{AI content stays within expert-set limits}}
  \ucitem{Extends UC-E11; includes UC-E13}}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{a character asks the explorer a question about what they did}.}
\ucrow{Precondition}{\textit{The engine has chosen the character and the hook of the question, and the explorer has not already answered that hook.}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{The AI model \textit{writes the character's question for the hook, within the turn the engine assigns}.}
\ucstep{2}{The system \textit{runs the rule checks on the question}.}
\ucstep{3}{The system \textit{shows the question as the character's line}.}
\ucstep{4}{Actor \textit{explorer answers the question}.}
\ucstep{5}{The system \textit{resolves the answer as a turn} (UC-E13); \textit{the character may reply in one or two lines without judging it}.}
\ucrow{Postcondition}{\textit{The question and the answer are stored in the run log, and the answer belongs to the segment graded under UC-E13.}}
\ucsteps{Exceptions}
\ucstep{1}{If \textit{narration takes longer than 2\,s}, the system \textit{shows progress} (NFR-01).}
\ucstep{2}{If \textit{the question fails the rule checks}, \textit{it is regenerated up to twice and then written by another model of the role}; if \textit{no model passes}, the system \textit{pauses the run with its progress kept}.}
\ucrow{Comments}{\textit{Only the engine decides whether a question may be asked, and a hook that nobody raises naturally moves to ``Looking back on the shift''. Narration is generated within 5\,s at the 95th percentile (NFR-01).}}
\end{usecase}

\begin{usecase}{UC-E15}{Get hint}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{an explorer opens a hint during an activity}.}
\ucrow{Precondition}{\textit{The current activity has a hint.}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{Actor \textit{explorer opens the hint}.}
\ucstep{2}{The system \textit{shows the hint as an NPC line}.}
\ucstep{3}{The system \textit{records the hint use, which lowers the weight of the response as evidence without blocking progress}.}
\ucrow{Postcondition}{\textit{The hint use is recorded and shown in the summary.}}
\end{usecase}

\begin{usecase}{UC-E16}{Flag wrong content}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{an explorer reports wrong content in a scenario}.}
\ucrow{Precondition}{\textit{The explorer is in a scenario or is viewing its feedback.}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{Actor \textit{explorer flags the content}.}
\ucstep{2}{The system \textit{stores the flag with the assessment record}.}
\ucstep{3}{The system \textit{sends the flag to a domain expert of the occupation} (UC-D07).}
\ucrow{Postcondition}{\textit{The flag has reached a domain expert.}}
\end{usecase}

\begin{usecase}{UC-E17}{Rate occupation}
\ucrow{Dependencies}{%
  \ucitem{FR-19 \textit{Collect occupation ratings and feedback}}
  \ucitem{NFR-06 \textit{Suppress aggregates below a minimum population}}
  \ucitem{DR-08 \textit{Five-attribute occupation ratings}}}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{an explorer rates an occupation after completing it}.}
\ucrow{Precondition}{\textit{The explorer has completed every level of the occupation.}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{Actor \textit{explorer opens the occupation rating}.}
\ucstep{2}{The system \textit{confirms that the occupation is completed}.}
\ucstep{3}{Actor \textit{explorer writes feedback and rates the occupation}.}
\ucstep{4}{The system \textit{saves the rating and updates the average}.}
\ucstep{5}{The system \textit{shows the ratings of other explorers}.}
\ucstep{6}{Actor \textit{explorer views the occupation profile}.}
\ucrow{Postcondition}{\textit{The rating is stored and the average is updated.}}
\ucsteps{Exceptions}
\ucstep{2}{If \textit{the occupation is not completed}, the system \textit{keeps the rating closed}, then this use case \textit{is cancelled}.}
\ucstep{3}{If \textit{the explorer chooses to rate later}, the system \textit{records the completion only}, then the sequence \textit{continues at step 6}.}
\ucstep{5}{If \textit{there are not enough ratings}, the system \textit{hides the average}.}
\ucrow{Comments}{\textit{The rating has five attributes, a project-defined number (DR-08). Aggregates below the response-count threshold are withheld (NFR-06), and no individual rating is exposed.}}
\end{usecase}

\begin{usecase}{UC-E18}{View career path}
\ucrow{Dependencies}{%
  \ucitem{FR-17 \textit{Show the career path of each occupation level}}
  \ucitem{DR-15 \textit{Occupation profiles, including level descriptions and future roles}}}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{an explorer views where an occupation can lead}.}
\ucrow{Precondition}{\textit{The explorer is signed in and has selected an occupation.}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{Actor \textit{explorer opens the career path}.}
\ucstep{2}{The system \textit{lists every level of the occupation with its role and description, as written by the domain expert}.}
\ucstep{3}{Actor \textit{explorer reads the career path}.}
\ucrow{Postcondition}{\textit{No data is changed.}}
\ucrow{Exceptions}{\textit{None.}}
\ucrow{Comments}{\textit{The content comes only from the occupation profile written by the domain expert (FR-21).}}
\end{usecase}

\begin{usecase}{UC-E19}{View personal record}
\ucrow{Dependencies}{%
  \ucitem{FR-18 \textit{Private record of attempts, points, awards, and past scenario feedback}}
  \ucitem{DR-06 \textit{User progress, including end-of-scenario feedback}}}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{an explorer reviews what they have attempted and demonstrated}.}
\ucrow{Precondition}{\textit{The explorer is signed in.}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{Actor \textit{explorer opens the personal record}.}
\ucstep{2}{The system \textit{rebuilds the record from the session history: attempts, expertise points, soft-skill points, awards, and the end-of-scenario feedback of each attempt}.}
\ucstep{3}{Actor \textit{explorer views the record}.}
\ucrow{Postcondition}{\textit{No data is changed.}}
\ucrow{Exceptions}{\textit{None.}}
\ucrow{Comments}{\textit{The record is never accessible to other users (FR-18).}}
\end{usecase}

\begin{usecase}{UC-E20}{Send app feedback}
\ucrow{Dependencies}{%
  \ucitem{FR-20 \textit{Send app feedback and review it}}
  \ucitem{DR-18 \textit{App feedback records}}}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{an explorer sends feedback about the whole app}.}
\ucrow{Precondition}{\textit{The explorer is signed in.}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{Actor \textit{explorer opens the feedback form}.}
\ucstep{2}{Actor \textit{explorer writes and sends the feedback}.}
\ucstep{3}{The system \textit{stores the feedback with the time and the app version}.}
\ucstep{4}{The system \textit{adds the feedback to the review list} (UC-S09).}
\ucrow{Postcondition}{\textit{The feedback is stored and marked as not handled.}}
\ucrow{Exceptions}{\textit{None.}}
\ucrow{Comments}{\textit{App feedback is separate from occupation ratings (FR-19).}}
\end{usecase}

Domain expert use cases.

\begin{usecase}{UC-D01}{Author scenario}
\ucrow{Dependencies}{%
  \ucitem{FR-22 \textit{Author scenario context, allowed task types, option scores, rubric, hints, random events, and side quests}}
  \ucitem{FR-23, FR-24 \textit{AI generation; reference answers}}
  \ucitem{DR-04 \textit{Scenario content}}
  \ucitem{DR-13 \textit{Scenario lifecycle record}}
  \ucitem{Includes UC-D02, UC-D03}}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{the domain expert chosen as author prepares the seed of a scenario for a task}.}
\ucrow{Precondition}{\textit{The content administrator has opened the scenario for the task (UC-C04), and the domain expert is its author.}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{Actor \textit{domain expert opens the empty scenario}.}
\ucstep{2}{The system \textit{offers two ways to supply the occupational knowledge: the AI interview or a direct draft} (D-99).}
\ucstep{3}{Actor \textit{domain expert answers the interview and confirms its record, or writes the scenario context directly}.}
\ucstep{4}{The system \textit{drafts the seed} (UC-D02).}
\ucstep{5}{Actor \textit{domain expert reads the draft seed: the company, the characters, the canon nodes with their options, and the sub-items each segment observes}.}
\ucstep{6}{Actor \textit{domain expert sets the key of every option and the check questions of every observed sub-item}.}
\ucstep{7}{Actor \textit{domain expert checks that every check question describes observable behaviour}.}
\ucstep{8}{Actor \textit{domain expert adds sample answers} (UC-D03).}
\ucstep{9}{Actor \textit{domain expert writes the hooks of the questions characters may ask, the random events, and the side quests}.}
\ucstep{10}{The system \textit{runs the automatic checks}.}
\ucstep{11}{Actor \textit{domain expert submits the scenario for review}.}
\ucstep{12}{The system \textit{moves the scenario to Submitted}.}
\ucrow{Postcondition}{\textit{The scenario is Submitted, and the authorship of every part is recorded.}}
\ucsteps{Exceptions}
\ucstep{5}{If \textit{a part needs changes}, actor \textit{domain expert asks the AI model to revise that part}, the AI model \textit{revises it}, and the system \textit{saves a generation record}. Step 5 \textit{repeats}.}
\ucstep{10}{If \textit{a check fails}, the system \textit{shows the failed part}, actor \textit{domain expert fixes it}, then step 10 \textit{repeats}.}
\ucrow{Comments}{\textit{Steps 6--9 can be done in any order. The expert, not a model, sets every key and anchor (D-99). Every hook states why the character would ask the question (FR-22, D-128); no default text is written to replace model output. Whether hints are written by the expert or derived by the engine is still open (A28). The prototype's drafting still produces the earlier activity format (Section 5.3.6). Only domain experts assigned to the occupation can author its scenarios (FR-22).}}
\end{usecase}

\begin{usecase}{UC-D02}{Generate scenario content}
\ucrow{Dependencies}{%
  \ucitem{FR-23 \textit{Generate scenario content with AI, keeping its generation history}}
  \ucitem{FR-42 \textit{Generation model and three judge models configured separately}}
  \ucitem{DR-05 \textit{Generated scenarios with provenance}}
  \ucitem{Included by UC-D01}}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{the AI model drafts a seed from the author's material}.}
\ucrow{Precondition}{\textit{The author has confirmed the interview record or written the scenario context.}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{Actor \textit{domain expert submits the material for drafting}.}
\ucstep{2}{The system \textit{sends the de-identified material, the task and soft skills of the level, the seed schema, and the generation rules of the occupation to the AI model}.}
\ucstep{3}{The AI model \textit{drafts the seed}.}
\ucstep{4}{The system \textit{validates the draft against the seed schema and the content checks}.}
\ucstep{5}{The system \textit{saves a generation record with the material, model, cost, and check result}.}
\ucstep{6}{The system \textit{shows the draft to the author}.}
\ucrow{Postcondition}{\textit{The draft seed and its generation record are stored.}}
\ucsteps{Exceptions}
\ucstep{3}{If \textit{the AI model fails}, the system \textit{switches to another available model}. If \textit{no model is available}, the system \textit{lists the run as failed with its cause} (UC-S08), then this use case \textit{is cancelled}.}
\ucstep{4}{If \textit{the validator fails}, the system \textit{shows the failed checks with the content}. The scenario \textit{cannot be submitted until they pass}.}
\ucrow{Comments}{\textit{The generation model always comes from a model family other than those of the three judges (FR-42). The model sets no key or anchor. Every run can be traced back to its material and model (DR-05).}}
\end{usecase}

\begin{usecase}{UC-D03}{Build reference set}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{the author adds sample answers with expert scores}.}
\ucrow{Precondition}{\textit{The author is preparing the scenario content (UC-D01).}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{Actor \textit{domain expert writes a sample answer for a free-text activity}.}
\ucstep{2}{Actor \textit{domain expert sets its difficulty and scores it against the rubric anchors}.}
\ucstep{3}{The system \textit{validates the item}. If \textit{validation fails}, it \textit{returns the reasons}, then step 1 \textit{repeats}.}
\ucstep{4}{The system \textit{stores the item in the reference set}.}
\ucrow{Postcondition}{\textit{The sample answers are stored with expert scores, grouped by difficulty.}}
\end{usecase}

\begin{usecase}{UC-D04}{Review scenario}
\ucrow{Dependencies}{%
  \ucitem{FR-25 \textit{Review another expert's scenario against the review criteria}}
  \ucitem{FR-32, FR-34 \textit{Review criteria; reviewer assignment}}
  \ucitem{DR-13 \textit{Scenario lifecycle record}}
  \ucitem{Includes UC-D05}}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{a domain expert reviews a scenario written by another expert of the same occupation}.}
\ucrow{Precondition}{\textit{The scenario is Submitted, the content administrator has assigned this domain expert as reviewer with a deadline (UC-C05), and the reviewer is not the author.}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{Actor \textit{reviewer opens the assigned scenario from the review queue}.}
\ucstep{2}{The system \textit{moves the scenario to In Review and shows the content, the option scores, and the review criteria}.}
\ucstep{3}{Actor \textit{reviewer applies the review criteria} (UC-D05).}
\ucstep{4}{Actor \textit{reviewer approves the scenario}.}
\ucstep{5}{The system \textit{records the decision and moves the scenario to Approved}.}
\ucstep{6}{The system \textit{notifies the content administrator}.}
\ucrow{Postcondition}{\textit{The review decision is recorded with its actor and time.}}
\ucsteps{Exceptions}
\ucstep{4}{If \textit{the reviewer requests changes}, the system \textit{sends the comments to the author and returns the scenario to Draft}.}
\ucstep{4}{If \textit{the reviewer rejects the scenario}, the system \textit{retires it and notifies the author}.}
\ucrow{Comments}{\textit{The reviewer is never the author, and every criterion must be answered before a decision (FR-25). Rejecting retires the scenario: there is no separate Rejected state, a retired scenario cannot be reopened, and unapproved scenarios are never served to explorers (FR-25).}}
\end{usecase}

\begin{usecase}{UC-D05}{Apply review criteria}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{a reviewer judges a scenario against the review criteria}.}
\ucrow{Precondition}{\textit{The reviewer has opened a scenario for review, and review criteria exist for the occupation.}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{The system \textit{lists the criteria of the current version}.}
\ucstep{2}{Actor \textit{reviewer answers each criterion, adding comments where needed}.}
\ucstep{3}{The system \textit{allows a decision only when every criterion is answered}.}
\ucstep{4}{The system \textit{links the review to the criteria version it used}.}
\ucrow{Postcondition}{\textit{An answer is stored for every criterion.}}
\end{usecase}

\begin{usecase}{UC-D06}{Revalidate scenario}
\ucrow{Dependencies}{%
  \ucitem{FR-27 \textit{Revalidate a published scenario on request}}
  \ucitem{NFR-16 \textit{Published content immutable}}
  \ucitem{DR-13 \textit{Scenario lifecycle record}}
  \ucitem{Primary actor: domain expert; extends UC-D07}}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{a domain expert checks that a published scenario is still accurate}.}
\ucrow{Precondition}{\textit{A published scenario is in the domain expert's review queue, because the content administrator has requested its revalidation (UC-C13), or the domain expert has found flagged content in it wrong (UC-D07).}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{The system \textit{shows the scenario in the review queue}.}
\ucstep{2}{Actor \textit{domain expert opens the scenario}.}
\ucstep{3}{Actor \textit{domain expert checks that the content is still accurate}.}
\ucstep{4}{Actor \textit{domain expert confirms that it is still accurate}.}
\ucstep{5}{The system \textit{records the revalidation result}.}
\ucrow{Postcondition}{\textit{The result is recorded, and the scenario stays published.}}
\ucsteps{Exceptions}
\ucstep{4}{If \textit{the content is outdated}, the system \textit{records the result, flags the scenario for replacement, and asks the content administrator to replace it} (UC-C10).}
\ucrow{Comments}{\textit{The scenario stays published and playable during revalidation (FR-27). Published content cannot be edited, so an outdated scenario is replaced, not changed (NFR-16).}}
\end{usecase}

\begin{usecase}{UC-D07}{Review flagged content}
\ucrow{Dependencies}{%
  \ucitem{FR-14 \textit{Explorers can flag wrong content to the domain expert}}
  \ucitem{DR-07 \textit{Assessment records, including explorer flags}}
  \ucitem{Extended by UC-D06}}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{a domain expert handles content that an explorer has flagged as wrong}.}
\ucrow{Precondition}{\textit{An explorer has flagged content in a scenario of the expert's occupation (UC-E16).}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{The system \textit{notifies the domain expert of the new flag}.}
\ucstep{2}{Actor \textit{domain expert opens the flag}.}
\ucstep{3}{The system \textit{shows the flagged content with its assessment record}.}
\ucstep{4}{Actor \textit{domain expert judges that the content is correct}.}
\ucstep{5}{The system \textit{records the decision}.}
\ucrow{Postcondition}{\textit{The flag has been handled and its decision is recorded.}}
\ucsteps{Exceptions}
\ucstep{4}{If \textit{the content is wrong}, actor \textit{domain expert starts revalidation} (UC-D06).}
\ucrow{Comments}{\textit{Every flag reaches a domain expert of that occupation (DR-07).}}
\end{usecase}

\begin{usecase}{UC-D08}{Play-test draft game}
\ucrow{Dependencies}{%
  \ucitem{FR-26 \textit{Play-test the draft game before publication}}
  \ucitem{DR-11 \textit{Play-test session flag}}
  \ucitem{DR-13 \textit{Scenario lifecycle record}}}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{the author plays the draft game before it is published}.}
\ucrow{Precondition}{\textit{The content administrator has confirmed the presentation, and the system has built the draft game (UC-C07).}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{The system \textit{notifies the author that the draft game is ready}.}
\ucstep{2}{Actor \textit{author plays the draft game}.}
\ucstep{3}{The system \textit{marks the session as a play-test}.}
\ucstep{4}{Actor \textit{author reports the findings}.}
\ucstep{5}{Actor \textit{author confirms that the game has no issues}.}
\ucstep{6}{The system \textit{moves the scenario to Ready}.}
\ucrow{Postcondition}{\textit{The scenario is Ready to be published.}}
\ucsteps{Exceptions}
\ucstep{5}{If \textit{the author reports a display issue}, the system \textit{returns the scenario to the content administrator for presentation} (UC-C07).}
\ucstep{5}{If \textit{the author reports a content issue}, the system \textit{returns the scenario to Draft}, so it goes back to the author and to review.}
\ucrow{Comments}{\textit{Play-test sessions are excluded from every explorer aggregate (FR-26, DR-11).}}
\end{usecase}

\begin{usecase}{UC-D09}{Check grading reliability}
\ucrow{Dependencies}{%
  \ucitem{FR-28 \textit{Report disagreements between AI and expert grading}}
  \ucitem{NFR-14 \textit{AI grading validated against expert judgment}}
  \ucitem{DR-09 \textit{Expert reference set stratified by difficulty}}
  \ucitem{Includes UC-D10}}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{a domain expert checks how closely the AI grading agrees with expert grading}.}
\ucrow{Precondition}{\textit{The occupation has a reference set (UC-D03).}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{Actor \textit{domain expert opens the reference samples}.}
\ucstep{2}{Actor \textit{domain expert submits blind ratings} (UC-D10).}
\ucstep{3}{The system \textit{calculates the agreement between experts}.}
\ucstep{4}{The AI model \textit{regrades all samples}.}
\ucstep{5}{The system \textit{compares the AI scores with the expert scores and lists the disagreements}.}
\ucstep{6}{Actor \textit{domain expert inspects each disagreement}.}
\ucstep{7}{Actor \textit{domain expert decides that the rubric does not need changing}.}
\ucrow{Postcondition}{\textit{The agreement figures and the disagreement list are stored.}}
\ucsteps{Exceptions}
\ucstep{5}{If \textit{there are no disagreements}, this use case \textit{ends}.}
\ucstep{7}{If \textit{the rubric needs changing}, actor \textit{domain expert asks the content administrator to replace the scenario}.}
\ucrow{Comments}{\textit{Agreement is measured with quadratic weighted kappa \cite{r71} for each difficulty stratum and recomputed whenever a judge model changes (NFR-14). The disagreement list must match a recomputation over the reference set (FR-28).}}
\end{usecase}

\begin{usecase}{UC-D10}{Submit blind ratings}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{a domain expert rates explorer responses or generated scenarios independently}.}
\ucrow{Precondition}{\textit{The domain expert has opened the reference samples or a generated scenario.}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{The system \textit{hides the AI scores and the ratings of other experts}.}
\ucstep{2}{Actor \textit{domain expert rates each item}.}
\ucstep{3}{The system \textit{saves the ratings under this expert}.}
\ucrow{Postcondition}{\textit{A blind-rating record exists for this expert, so inter-expert agreement can be computed.}}
\end{usecase}

\begin{usecase}{UC-D11}{Manage occupation profile}
\ucrow{Dependencies}{%
  \ucitem{FR-21 \textit{Manage the occupation profile}}
  \ucitem{NFR-16 \textit{Published content immutable}}
  \ucitem{DR-02 \textit{Competency taxonomy with observable indicators}}
  \ucitem{DR-03 \textit{Occupational adjacency with overlap measures}}
  \ucitem{DR-15 \textit{Occupation profiles}}}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{a domain expert writes or updates the profile of an occupation}.}
\ucrow{Precondition}{\textit{The content administrator has created the occupation (UC-C01), and the domain expert is assigned to it.}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{Actor \textit{domain expert opens the occupation profile}.}
\ucstep{2}{The system \textit{shows the occupation profile}.}
\ucstep{3}{Actor \textit{domain expert writes the levels and the salary}.}
\ucstep{4}{Actor \textit{domain expert describes each level and the role held at it}.}
\ucstep{5}{Actor \textit{domain expert lists the downsides of the occupation}.}
\ucstep{6}{Actor \textit{domain expert sets the generation rules}.}
\ucstep{7}{Actor \textit{domain expert defines the competencies and their observable indicators}.}
\ucstep{8}{Actor \textit{domain expert saves the changes}.}
\ucstep{9}{The system \textit{stores the occupation profile with its authorship}.}
\ucstep{10}{The system \textit{calculates the related occupations and keeps a link to each occupation that shares enough skills}.}
\ucstep{11}{Actor \textit{domain expert views the saved profile and checks the related occupations}.}
\ucrow{Postcondition}{\textit{The occupation profile is stored with the domain expert who wrote each field.}}
\ucsteps{Exceptions}
\ucstep{1}{If \textit{the content administrator has not created the occupation, or the domain expert is not assigned to it}, the system \textit{refuses}, then this use case \textit{is cancelled}.}
\ucstep{10}{If \textit{an occupation shares too few skills}, the system \textit{hides the link}.}
\ucrow{Comments}{\textit{Steps 3--7 can be done in any order, and an expert updating the profile edits only the fields that changed. Every rubric criterion must resolve to a competency (FR-21). Imported O*NET and ESCO data can be used as a starting point (UC-C02). Published scenarios do not change when the profile changes (NFR-16); an affected scenario goes through revalidation instead (UC-D06).}}
\end{usecase}

Content administrator use cases.

\begin{usecase}{UC-C01}{Manage occupation}
\ucrow{Dependencies}{%
  \ucitem{FR-30 \textit{Create and manage own occupations}}
  \ucitem{FR-40 \textit{One content administrator per occupation}}
  \ucitem{DR-15 \textit{Occupation catalogue}}
  \ucitem{Extended by UC-C02}}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{a content administrator adds or edits an occupation or a domain in the catalogue}.}
\ucrow{Precondition}{\textit{The content administrator is signed in.}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{Actor \textit{content administrator opens the catalogue}.}
\ucstep{2}{Actor \textit{content administrator finds an occupation}.}
\ucstep{3}{Actor \textit{content administrator creates or edits the occupation}.}
\ucstep{4}{The system \textit{saves the occupation and its status}.}
\ucrow{Postcondition}{\textit{The occupation is stored with its current status.}}
\ucsteps{Exceptions}
\ucstep{1}{If \textit{the content administrator changes a domain}, actor \textit{content administrator adds, edits, or deletes the domain}. If \textit{the domain still has occupations}, the system \textit{blocks the deletion}.}
\ucstep{3}{If \textit{the occupation belongs to another content administrator}, the system \textit{refuses the action}.}
\ucstep{3}{If \textit{the content administrator imports reference data}, UC-C02 \textit{Import reference data} runs.}
\ucrow{Comments}{\textit{Status changes follow the defined lifecycle, and publication requires a completed review (FR-30). Each occupation has exactly one content administrator (FR-40).}}
\end{usecase}

\begin{usecase}{UC-C02}{Import reference data}
\ucrow{Dependencies}{%
  \ucitem{FR-31 \textit{Import O*NET and ESCO reference data}}
  \ucitem{DR-01 \textit{Occupational reference data}}
  \ucitem{Extends UC-C01}}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{a content administrator starts an occupation from O*NET and ESCO data}.}
\ucrow{Precondition}{\textit{The content administrator is managing an occupation (UC-C01).}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{Actor \textit{content administrator imports the O*NET and ESCO data}.}
\ucstep{2}{The system \textit{matches each record to its source identifier}.}
\ucstep{3}{Actor \textit{content administrator adapts the data to Vietnamese practice}.}
\ucstep{4}{The system \textit{notifies the domain experts of the occupation}.}
\ucrow{Postcondition}{\textit{The imported records are stored, and the domain experts can derive the competencies (UC-D11).}}
\ucsteps{Exceptions}
\ucstep{2}{If \textit{some records are not matched}, the system \textit{lists them}, then actor \textit{content administrator fixes or skips each one}.}
\ucrow{Comments}{\textit{Every imported record resolves against a source identifier (FR-31, DR-01).}}
\end{usecase}

\begin{usecase}{UC-C03}{Define review criteria}
\ucrow{Dependencies}{%
  \ucitem{FR-32 \textit{Define the scenario review criteria}}
  \ucitem{DR-19 \textit{Scenario review criteria}}}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{a content administrator sets the criteria that domain experts use to review scenarios}.}
\ucrow{Precondition}{\textit{The content administrator manages the occupation.}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{Actor \textit{content administrator opens the review criteria of the occupation}.}
\ucstep{2}{Actor \textit{content administrator writes or edits the criteria}.}
\ucstep{3}{The system \textit{saves the criteria as a new version}.}
\ucstep{4}{The system \textit{makes the new version available to reviewers}.}
\ucrow{Postcondition}{\textit{A versioned set of review criteria exists for the occupation.}}
\ucrow{Exceptions}{\textit{None.}}
\ucrow{Comments}{\textit{Reviews cannot start until criteria exist for the occupation, and each review links to the criteria version it used (FR-32, DR-19).}}
\end{usecase}

\begin{usecase}{UC-C04}{Open task scenario}
\ucrow{Dependencies}{%
  \ucitem{FR-33 \textit{Open one active scenario per task}}
  \ucitem{DR-13 \textit{Scenario lifecycle record}}}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{a content administrator opens a new scenario for a task}.}
\ucrow{Precondition}{\textit{The content administrator manages the occupation, and the occupation has at least one domain expert.}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{Actor \textit{content administrator selects a level and a task}.}
\ucstep{2}{The system \textit{checks that the task has no active scenario}.}
\ucstep{3}{Actor \textit{content administrator chooses a domain expert of the occupation as author}.}
\ucstep{4}{The system \textit{creates an empty scenario in Draft}.}
\ucstep{5}{The system \textit{notifies the author} (UC-D01).}
\ucrow{Postcondition}{\textit{The task has one active scenario in Draft, with an author.}}
\ucsteps{Exceptions}
\ucstep{2}{If \textit{the task already has an active scenario}, the system \textit{blocks the new scenario}, then this use case \textit{is cancelled}.}
\ucrow{Comments}{\textit{Retired scenarios, including rejected ones, do not count as active (FR-33). The reviewer and the review deadline are set right after opening (UC-C05).}}
\end{usecase}

\begin{usecase}{UC-C05}{Assign domain expert}
\ucrow{Dependencies}{%
  \ucitem{FR-34 \textit{Assign a reviewer with a deadline}}
  \ucitem{FR-32 \textit{Review criteria}}
  \ucitem{DR-13 \textit{Scenario lifecycle record}}
  \ucitem{Extended by UC-C06}}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{a content administrator assigns a domain expert to review a scenario}.}
\ucrow{Precondition}{\textit{The scenario has been opened for a task with its author (UC-C04), and review criteria exist for the occupation (UC-C03).}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{The system \textit{shows the domain experts of the occupation}.}
\ucstep{2}{Actor \textit{content administrator chooses a domain expert of the occupation as reviewer}.}
\ucstep{3}{Actor \textit{content administrator sets the review deadline}.}
\ucstep{4}{The system \textit{checks that the reviewer is not the author}.}
\ucstep{5}{The system \textit{saves the assignment and its deadline}.}
\ucstep{6}{When \textit{the author submits the scenario}, the system \textit{notifies the reviewer and shows the deadline in the review queue}.}
\ucstep{7}{The system \textit{reminds the reviewer before the deadline}.}
\ucrow{Postcondition}{\textit{The scenario has an assigned reviewer and a review deadline. It moves to In Review when the reviewer opens it (UC-D04).}}
\ucsteps{Exceptions}
\ucstep{4}{If \textit{the chosen expert is the author}, the system \textit{refuses}, then step 2 \textit{repeats}.}
\ucstep{7}{If \textit{the deadline passes}, UC-C06 \textit{Reassign overdue review} runs.}
\ucrow{Comments}{\textit{Assigning the author as reviewer is always refused (FR-34). Every assignment is stored with its deadline, actor, and time (DR-13).}}
\end{usecase}

\begin{usecase}{UC-C06}{Reassign overdue review}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{a review passes its deadline}.}
\ucrow{Precondition}{\textit{A review has passed its deadline, and the system has notified the content administrator.}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{Actor \textit{content administrator opens the overdue reviews}.}
\ucstep{2}{The system \textit{shows the overdue reviews}.}
\ucstep{3}{Actor \textit{content administrator selects an overdue review}.}
\ucstep{4}{The system \textit{shows the domain experts of the occupation}.}
\ucstep{5}{Actor \textit{content administrator chooses a new reviewer and sets a new deadline}.}
\ucstep{6}{The system \textit{checks that the new reviewer is not the author}.}
\ucstep{7}{The system \textit{saves the reassignment and notifies the new reviewer}.}
\ucstep{8}{Actor \textit{content administrator views the updated review}.}
\ucrow{Postcondition}{\textit{The review has a new reviewer and a new deadline, and the reassignment is logged (DR-13).}}
\ucsteps{Exceptions}
\ucstep{6}{If \textit{the author is chosen}, the system \textit{refuses}, then step 5 \textit{repeats}.}
\end{usecase}

\begin{usecase}{UC-C07}{Design scenario presentation}
\ucrow{Dependencies}{%
  \ucitem{FR-35 \textit{Choose the scenario presentation with AI}}
  \ucitem{FR-36 \textit{Bias-checked asset library}}
  \ucitem{DR-14 \textit{Presentation data and asset library}}
  \ucitem{Extended by UC-C08}}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{a content administrator turns approved content into a playable game}.}
\ucrow{Precondition}{\textit{The scenario is Approved.}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{Actor \textit{content administrator asks the AI model for presentation ideas}.}
\ucstep{2}{The AI model \textit{suggests task types, NPCs, and backgrounds}.}
\ucstep{3}{Actor \textit{content administrator reviews the suggestions}.}
\ucstep{4}{Actor \textit{content administrator chooses the task types from the set the domain expert allowed}.}
\ucstep{5}{Actor \textit{content administrator confirms the presentation}.}
\ucstep{6}{The system \textit{builds the draft game and moves the scenario to In Playtest}.}
\ucstep{7}{The system \textit{notifies the author to play-test it} (UC-D08).}
\ucrow{Postcondition}{\textit{A draft game exists, and the scenario is In Playtest.}}
\ucsteps{Exceptions}
\ucstep{3}{If \textit{the suggestion needs changes}, actor \textit{content administrator asks the AI model to change it}, then step 2 \textit{repeats}.}
\ucstep{4}{If \textit{a task type is outside the domain expert's allowed set}, the system \textit{refuses it}.}
\ucstep{5}{If \textit{an asset is missing}, UC-C08 \textit{Generate missing asset} runs.}
\ucrow{Comments}{\textit{The content text is read-only in this step, so the presentation never changes what the expert approved (FR-35).}}
\end{usecase}

\begin{usecase}{UC-C08}{Generate missing asset}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{the presentation needs an asset that the library does not have}.}
\ucrow{Precondition}{\textit{The content administrator is designing a presentation (UC-C07).}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{Actor \textit{content administrator asks the AI model for the asset}.}
\ucstep{2}{The AI model \textit{generates the asset}.}
\ucstep{3}{The system \textit{checks the asset for bias}. If \textit{the check fails}, the asset \textit{is not added}.}
\ucstep{4}{The system \textit{adds the asset to the library with its source and bias-check result}.}
\ucrow{Postcondition}{\textit{The asset is in the library and can be used in the presentation.}}
\end{usecase}

\begin{usecase}{UC-C09}{Publish scenario}
\ucrow{Dependencies}{%
  \ucitem{FR-37 \textit{Publish a scenario after review and play-test}}
  \ucitem{NFR-15, NFR-16 \textit{Published content matches approved content and is immutable}}
  \ucitem{DR-05, DR-13 \textit{Provenance; lifecycle record}}}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{a content administrator releases a ready scenario to explorers}.}
\ucrow{Precondition}{\textit{The scenario is Ready, so it has been approved and play-tested.}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{Actor \textit{content administrator opens the ready scenario}.}
\ucstep{2}{Actor \textit{content administrator sets the effective date and writes a release note}.}
\ucstep{3}{Actor \textit{content administrator publishes the scenario}.}
\ucstep{4}{The system \textit{publishes and locks the content}.}
\ucstep{5}{The system \textit{logs the status change}.}
\ucrow{Postcondition}{\textit{The scenario is Published and served to explorers from the effective date.}}
\ucsteps{Exceptions}
\ucstep{3}{If \textit{the scenario is not Ready}, the publish action \textit{is disabled}.}
\ucrow{Comments}{\textit{Published content is identical to the approved content (NFR-15), and every later write attempt is refused (NFR-16).}}
\end{usecase}

\begin{usecase}{UC-C10}{Remove scenario}
\ucrow{Dependencies}{%
  \ucitem{FR-38 \textit{Delete a published scenario by retiring it}}
  \ucitem{FR-33 \textit{One active scenario per task}}
  \ucitem{NFR-16 \textit{Published content immutable}}
  \ucitem{DR-13 \textit{Scenario lifecycle record}}}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{a content administrator removes a published scenario, for example because it is outdated}.}
\ucrow{Precondition}{\textit{The content administrator manages the occupation, and the scenario is Published.}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{Actor \textit{content administrator chooses the published scenario}.}
\ucstep{2}{Actor \textit{content administrator confirms the deletion}.}
\ucstep{3}{The system \textit{retires the scenario and keeps its play history}.}
\ucstep{4}{The system \textit{frees the scenario slot of the task}.}
\ucrow{Postcondition}{\textit{The scenario is Retired and no longer served, and the task has no active scenario.}}
\ucsteps{Exceptions}
\ucstep{4}{If \textit{the content administrator wants to replace it}, actor \textit{content administrator opens a new scenario for the same task} (UC-C04).}
\ucrow{Comments}{\textit{Deletion always retires the scenario, whether or not it has been played, so the history of every scenario is kept (FR-38). Published content cannot be edited (NFR-16). Replacing a scenario therefore means removing the old one first, since a task has at most one active scenario (FR-33).}}
\end{usecase}

\begin{usecase}{UC-C11}{Monitor occupation statistics}
\ucrow{Dependencies}{%
  \ucitem{FR-39 \textit{Monitor own occupations: statistics and coverage}}
  \ucitem{NFR-06 \textit{Suppress aggregates below a minimum population}}
  \ucitem{DR-11 \textit{Play-test session flag}}
  \ucitem{Extended by UC-C12, UC-C13}}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{a content administrator checks how the occupation's scenarios perform}.}
\ucrow{Precondition}{\textit{The content administrator manages the occupation.}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{Actor \textit{content administrator opens the statistics}.}
\ucstep{2}{The system \textit{summarises the plays and scores, summarises the ratings, loads the AI grading reliability, and counts the reference samples}.}
\ucstep{3}{Actor \textit{content administrator reviews the statistics}.}
\ucrow{Postcondition}{\textit{No data is changed.}}
\ucsteps{Exceptions}
\ucstep{2}{If \textit{a group is below the minimum population}, the system \textit{withholds its figures and states why}.}
\ucstep{3}{If \textit{practice has changed}, actor \textit{content administrator requests revalidation} (UC-C13).}
\ucstep{3}{Actor \textit{content administrator may open the coverage report} (UC-C12).}
\ucrow{Comments}{\textit{Figures match stored records (FR-39), and play-test sessions are excluded (DR-11).}}
\end{usecase}

\begin{usecase}{UC-C12}{View coverage report}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{a content administrator checks which tasks of the occupation have a published scenario}.}
\ucrow{Precondition}{\textit{The content administrator is viewing the statistics (UC-C11).}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{Actor \textit{content administrator opens the coverage report}.}
\ucstep{2}{The system \textit{shows, for each level and task, the status of its scenario from the stored metadata}.}
\ucrow{Postcondition}{\textit{No data is changed.}}
\end{usecase}

\begin{usecase}{UC-C13}{Request revalidation}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{a content administrator suspects that a published scenario is outdated}.}
\ucrow{Precondition}{\textit{The content administrator is viewing the statistics (UC-C11).}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{Actor \textit{content administrator requests revalidation of a published scenario}.}
\ucstep{2}{The system \textit{sends the scenario to the review queue, keeping it published}.}
\ucstep{3}{The system \textit{notifies the domain experts of the occupation} (UC-D06).}
\ucrow{Postcondition}{\textit{The scenario is in the review queue and still playable.}}
\end{usecase}

System administrator use cases.

\begin{usecase}{UC-S01}{Manage user accounts}
\ucrow{Dependencies}{%
  \ucitem{FR-41 \textit{Manage all user accounts, roles, and role-based access}}
  \ucitem{DR-16 \textit{User accounts, roles, assignments, and activity log}}
  \ucitem{Extended by UC-S02, UC-S03, UC-S04, UC-S05}}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{a system administrator manages the accounts and roles of explorers and staff}.}
\ucrow{Precondition}{\textit{The system administrator is signed in.}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{Actor \textit{system administrator opens the account list}.}
\ucstep{2}{The system \textit{shows every account, explorers and staff, with its role}.}
\ucstep{3}{Actor \textit{system administrator chooses an account}.}
\ucstep{4}{Actor \textit{system administrator grants or changes the role of the account}.}
\ucstep{5}{The system \textit{saves the change and logs the action}.}
\ucrow{Postcondition}{\textit{The account has the intended role, and the action is logged.}}
\ucsteps{Exceptions}
\ucstep{4}{If \textit{the account is a staff member who needs an occupation}, UC-S02 \textit{Assign occupation staff} runs.}
\ucstep{4}{If \textit{the system administrator needs the account's history}, UC-S03 \textit{View activity log} runs.}
\ucstep{4}{If \textit{the account must be stopped}, UC-S04 \textit{Disable account} or UC-S05 \textit{Delete account} runs.}
\ucrow{Comments}{\textit{Staff sign in on the shared login screen and see only the work for their assigned occupations. Wrong-role access to admin screens is refused (FR-41).}}
\end{usecase}

\begin{usecase}{UC-S02}{Assign occupation staff}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{a system administrator decides who manages an occupation}.}
\ucrow{Precondition}{\textit{The occupation exists, and the staff accounts have the right roles.}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{Actor \textit{system administrator chooses an occupation}.}
\ucstep{2}{Actor \textit{system administrator assigns one content administrator and one or more domain experts}.}
\ucstep{3}{The system \textit{checks that the occupation has exactly one content administrator and at least one domain expert}.}
\ucstep{4}{The system \textit{saves the assignment}. If \textit{the occupation moves to another content administrator}, its pending work \textit{moves too}.}
\ucrow{Postcondition}{\textit{The occupation has its staff, and they can see its work.}}
\end{usecase}

\begin{usecase}{UC-S03}{View activity log}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{a system administrator checks what an account has done}.}
\ucrow{Precondition}{\textit{The system administrator has chosen an account (UC-S01).}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{Actor \textit{system administrator opens the activity log of the account}.}
\ucstep{2}{The system \textit{shows every logged action of the account with its time}.}
\ucrow{Postcondition}{\textit{No data is changed.}}
\end{usecase}

\begin{usecase}{UC-S04}{Disable account}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{a system administrator stops an account from being used}.}
\ucrow{Precondition}{\textit{The system administrator has chosen an account (UC-S01).}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{Actor \textit{system administrator disables the account}.}
\ucstep{2}{The system \textit{blocks every later sign-in of the account and logs the action}.}
\ucrow{Postcondition}{\textit{The account cannot sign in, and its data is kept.}}
\end{usecase}

\begin{usecase}{UC-S05}{Delete account}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{a system administrator removes an account}.}
\ucrow{Precondition}{\textit{The system administrator has chosen an account (UC-S01).}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{Actor \textit{system administrator deletes the account}.}
\ucstep{2}{The system \textit{deletes the personal data as defined in NFR-05}.}
\ucstep{3}{The system \textit{keeps the records written by staff, such as scenarios and reviews}.}
\ucrow{Postcondition}{\textit{The personal data of the account is removed.}}
\end{usecase}

\begin{usecase}{UC-S06}{Configure AI models}
\ucrow{Dependencies}{%
  \ucitem{FR-42 \textit{Configure the generation model and the three judge models separately}}
  \ucitem{NFR-05 \textit{Only de-identified text sent, under the provider conditions of Section 5.3.10}}
  \ucitem{NFR-12, NFR-14 \textit{Replaceable provider; grading validated against experts}}
  \ucitem{DC-01 \textit{Four different model families}}
  \ucitem{DR-17 \textit{Platform settings}}}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{a system administrator chooses which model generates content and which three models judge answers}.}
\ucrow{Precondition}{\textit{The system administrator is signed in.}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{Actor \textit{system administrator opens the model settings}.}
\ucstep{2}{Actor \textit{system administrator chooses the generation model}.}
\ucstep{3}{Actor \textit{system administrator chooses the three judge models and submits the settings}.}
\ucstep{4}{The system \textit{checks that the four models come from four different model families}.}
\ucstep{5}{The system \textit{saves the settings as a new version and logs the actor and time}.}
\ucstep{6}{Actor \textit{system administrator views the saved settings}.}
\ucrow{Postcondition}{\textit{The new models are used by runs started afterwards.}}
\ucsteps{Exceptions}
\ucstep{4}{If \textit{two of the models share a model family}, the system \textit{rejects the settings and shows why}, then step 2 \textit{repeats}.}
\ucrow{Comments}{\textit{Changing a provider needs no change to authored content (NFR-12). When a judge model changes, expert agreement is recomputed (NFR-14). Every provider must meet the conditions of Section 5.3.10 (NFR-05). This use case is a target: at present the models come from the deployment configuration (Section 5.3.7).}}
\end{usecase}

\begin{usecase}{UC-S07}{Monitor operation cost}
\ucrow{Dependencies}{%
  \ucitem{FR-43 \textit{Monitor usage, cost, and errors}}
  \ucitem{NFR-11 \textit{Session cost within the configured ceiling}}
  \ucitem{DR-10 \textit{Operational telemetry}}
  \ucitem{Extended by UC-S08}}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{a system administrator checks usage, cost, and errors}.}
\ucrow{Precondition}{\textit{The system administrator is signed in.}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{Actor \textit{system administrator opens the monitoring screen}.}
\ucstep{2}{The system \textit{shows the usage, the cost per session, and the errors}.}
\ucstep{3}{Actor \textit{system administrator compares the cost with the budget}.}
\ucrow{Postcondition}{\textit{No data is changed.}}
\ucsteps{Exceptions}
\ucstep{2}{If \textit{the cost crosses the configured threshold}, the system \textit{raises an alert}.}
\ucstep{3}{If \textit{there are failed AI jobs}, UC-S08 \textit{Re-run failed job} runs.}
\ucrow{Comments}{\textit{The cost of each session must stay within the configured ceiling (NFR-11).}}
\end{usecase}

\begin{usecase}{UC-S08}{Re-run failed job}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{a generation or grading run has failed}.}
\ucrow{Precondition}{\textit{The system administrator is on the monitoring screen (UC-S07).}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{The system \textit{lists the failed generation and grading runs with their cause}.}
\ucstep{2}{Actor \textit{system administrator re-runs a failed job}.}
\ucstep{3}{The system \textit{runs the job again and records the result}.}
\ucrow{Postcondition}{\textit{The job has been run again, and its result is recorded.}}
\end{usecase}

\begin{usecase}{UC-S09}{Review app feedback}
\ucrow{Dependencies}{%
  \ucitem{FR-20 \textit{Send app feedback and review it}}
  \ucitem{DR-18 \textit{App feedback records}}}
\ucrow{Description}{The system shall behave as described in the following use case when \textit{a system administrator reviews feedback sent about the app}.}
\ucrow{Precondition}{\textit{The system administrator is signed in.}}
\ucsteps{Ordinary Sequence}
\ucstep{1}{Actor \textit{system administrator opens the feedback review list}.}
\ucstep{2}{The system \textit{shows each item with its text, time, app version, and status}.}
\ucstep{3}{Actor \textit{system administrator reads an item and marks it as handled}.}
\ucstep{4}{The system \textit{saves the new status}.}
\ucrow{Postcondition}{\textit{The feedback item is marked as handled.}}
\ucrow{Exceptions}{\textit{None.}}
\ucrow{Comments}{\textit{Explorers send this feedback through UC-E20.}}
\end{usecase}

# Appendix 2 — Additional diagrams {++}

The diagrams that Chapter 5 refers to but does not print: the activity diagrams of Section 5.1.1, among them AD-01d, the activity flow of the earlier prototype; the sitemap of the staff application with a description of each portal; the system overview and the content path of Section 5.3.1; the sequence diagrams of Section 5.3.3 with their descriptions, among them SD-01 and SD-02 of the activity flow; the module classes of Section 5.3.4 and the entity–relationship views of Section 5.3.5; and the package diagram of Chapter 6.

Activity diagrams of the explorer.

![Explorer: access the platform (AD-01a).](latex/figures/AD-01a_Explorer_AccessPlatform.png){width=0.59}

![Explorer: complete the Get-to-know-me quiz (AD-01b).](latex/figures/AD-01b_Explorer_GetToKnowMeQuiz.png){width=0.53}

![Explorer: choose level and quest (AD-01c).](latex/figures/AD-01c_Explorer_ChooseLevelAndQuest.png){width=0.43}

![Explorer: perform scenario in the activity flow of the earlier prototype (AD-01d, prototype history; superseded by AD-01i).](latex/figures/AD-01d_Explorer_PerformScenario.png){width=0.6}

![Explorer: rate occupation (AD-01e).](latex/figures/AD-01e_Explorer_RateOccupation.png){width=0.47}

![Explorer: manage profile and account (AD-01f).](latex/figures/AD-01f_Explorer_ProfileAccount.png){width=1}

![Explorer: send app feedback (AD-01g).](latex/figures/AD-01g_Explorer_SendAppFeedback.png){width=0.35}

![Explorer: view a hint (AD-01h).](latex/figures/AD-01h_Explorer_ViewHint.png){width=0.35}

Activity diagrams of the content administrator.

![Content administrator: access the portal (AD-02a).](latex/figures/AD-02a_ContentAdmin_AccessPortal.png){width=0.36}

![Content administrator: manage catalogue (AD-02b).](latex/figures/AD-02b_ContentAdmin_ManageCatalogue.png){width=0.49}

![Content administrator: import reference data (AD-02c).](latex/figures/AD-02c_ContentAdmin_ImportReferenceData.png){width=0.4}

![Content administrator: replace or delete scenario (AD-02d).](latex/figures/AD-02d_ContentAdmin_ReplaceOrDeleteScenario.png){width=0.38}

![Content administrator: monitor occupation (AD-02e).](latex/figures/AD-02e_ContentAdmin_MonitorOccupation.png){width=0.89}

![Content administrator: reassign an overdue review (AD-02f).](latex/figures/AD-02f_ContentAdmin_ReassignOverdueReview.png){width=0.39}

Activity diagrams of the domain expert.

![Domain expert: access the portal (AD-03a).](latex/figures/AD-03a_DomainExpert_AccessPortal.png){width=0.35}

![Domain expert: revalidate scenario (AD-03b).](latex/figures/AD-03b_DomainExpert_RevalidateScenario.png){width=0.47}

![Domain expert: check assessor reliability (AD-03c).](latex/figures/AD-03c_DomainExpert_CheckAssessorReliability.png){width=0.55}

![Domain expert: manage occupation profile (AD-03d).](latex/figures/AD-03d_DomainExpert_ManageOccupationProfile.png){width=0.47}

Activity diagrams of the system administrator.

![System administrator: access the portal (AD-05a).](latex/figures/AD-05a_SystemAdmin_AccessPortal.png){width=0.35}

![System administrator: manage accounts (AD-05b).](latex/figures/AD-05b_SystemAdmin_ManageAccounts.png){width=1}

![System administrator: configure AI models (AD-05c).](latex/figures/AD-05c_SystemAdmin_ConfigureModels.png){width=0.4}

![System administrator: monitor operation (AD-05d).](latex/figures/AD-05d_SystemAdmin_MonitorOperation.png){width=0.66}

![System administrator: review app feedback (AD-05e).](latex/figures/AD-05e_SystemAdmin_ReviewFeedback.png){width=0.4}

Sitemap of the staff application (Section 5.3.2).

Staff application. One sign-in screen leads to three portals, one per staff actor; the content administrator and the domain expert work only on the occupations they are assigned to (FR-40), while the system administrator works on the whole platform. The content administrator's portal reaches scenario slots, where a scenario is opened, assigned to a domain expert with a review deadline, reassigned when overdue, or deleted (FR-33, FR-34, FR-38); the occupation catalogue and reference-data import (FR-30, FR-31); review criteria (FR-32); the occupation monitor (FR-39); the gamify workspace and asset library (FR-35, FR-36); and publication (FR-37). The domain expert's portal reaches scenario authoring (FR-22 to FR-24), review (FR-25), play-test (FR-26), revalidation (FR-27), the occupation profile manager (FR-21), and grading reliability, with blind rating and the disagreement report (FR-28, FR-29). The system administrator's portal reaches accounts (FR-41), occupation staffing (FR-40), AI model settings (FR-42), the operations monitor (FR-43), and the app feedback inbox (FR-20). The dashed arrows trace a scenario between portals along SM-01: an approved review leads to the gamify workspace, a built draft game to the play-test, and the play-test returns display findings to the workspace, content findings to authoring, and a passed play-test to publication; a review requesting changes also returns to authoring, and the occupation monitor can request revalidation.

![Sitemap of the staff application (SITE-02): three portals behind one sign-in, with dashed arrows for the path a scenario takes between them.](latex/figures/SITE-02_StaffApp.png){landscape}

![Sitemap of the content administrator portal (SITE-02, content administrator).](latex/figures/SITE-02_StaffApp_ContentAdmin.png){width=0.8}

![Sitemap of the domain expert portal (SITE-03).](latex/figures/SITE-03_StaffApp_DomainExpert.png){width=0.8}

![Sitemap of the system administrator portal (SITE-04).](latex/figures/SITE-04_StaffApp_SystemAdmin.png){width=0.8}

Architecture (Section 5.3.1).

![System overview of JobQuest: components, technologies, and hosting, with the numbered path of one written answer. Blue arrows are the request path; orange arrows the background AI path; the dashed border is the hosting boundary of DC-03.](latex/figures/jobquest_arch_overview.png)

Sequence diagrams (Section 5.3.3). Each diagram except SD-01 is preceded by its description.

![Sequence of one activity in the activity flow of the earlier prototype (SD-01, prototype history; superseded by SD-10): the answer stored before any model call, grading by three judges in parallel, and the follow-up decided after the grade.](latex/figures/SD-01_Explorer_AnswerActivity.png)

Finish a scenario (SD-02, activity flow). If the hidden feedback notes of the last activities are still being written, the explorer sees progress, and the summary is requested again when AI orchestration announces the notes ready. Exploration then totals the activity scores, picks the ending, combines the notes, and caps the competency points (FR-15); with enough credit it unlocks the next level, otherwise it picks practice tasks (FR-08). Progress, history, and badges are stored before the ending, feedback, and guidance are shown (FR-14), and the explorer returns to the Island Map or opens the profile.

![Sequence of finishing a scenario in the activity flow (SD-02, prototype history): waiting for pending feedback notes, scoring, credit and unlocking, and the summary.](latex/figures/SD-02_Explorer_FinishScenario.png){width=0.92}

Get-to-know-me quiz (SD-03). The cards are loaded once and the answers kept by the application until submitted. Exploration computes a RIASEC profile, labels it as self-reported, and suggests where to start; no model is called (FR-03, FR-04). The diagram shows the earlier result, five occupations and a fixed portrait; FR-03 now gives two or three regions of occupations to try first (D-125), and the explorer then browses the Galaxy Map.

![Sequence of the Get-to-know-me quiz (SD-03): profile, suggestions, and portrait computed without AI.](latex/figures/SD-03_Explorer_GetToKnowMeQuiz.png){width=0.64}

Access the platform (SD-04). The explorer application is a static bundle served by the content delivery network. Sign-in takes one of three paths: a password, checked against the stored hash; Google, for which Identity and access exchanges the authorization code for an ID token and verifies it before finding or creating the account (in the prototype the browser supplies the ID token directly); or registration. Wrong details or a disabled account end the flow with an error (FR-01, FR-41). Otherwise a session is started and the sign-in logged, and the reply says whether the Get-to-know-me quiz is done, which decides between the quiz and the Galaxy Map.

![Sequence of access to the platform (SD-04): sign-in with a password or Google, or registration, then the quiz or the Galaxy Map.](latex/figures/SD-04_Explorer_AccessPlatform.png){width=0.7}

Review a scenario (SD-06). Identity and access refuses a reviewer who is the scenario's author or is not assigned to it. Opening the scenario sets it in review. The reviewer answers each review criterion and then rejects, requests changes, or approves; a decision with a criterion unanswered is refused (FR-25, FR-32). Rejection retires the scenario, a request for changes returns it to draft with the comments, and approval sets it approved. The outcome is pushed to the author's open staff application and emailed to the author and the content administrator.

![Sequence of reviewing a scenario (SD-06): access check, answers to the review criteria, and the decision with its state change.](latex/figures/SD-06_DomainExpert_ReviewScenario.png)

Gamify and play-test (SD-07). The content administrator asks for presentation ideas; AI orchestration sends the approved content and the allowed task types to a model and returns suggested task types, characters, and backgrounds, storing their cost. The administrator's choice of task types is checked against the set the author allowed (FR-35). A missing asset is generated by the image model, checked for bias, stored in object storage, and added to the asset library (FR-36). Confirming the presentation builds the draft game and invites the author to play it; the staff application runs *game-core* locally, and each turn follows SD-10 in a session flagged as a play-test, so it is excluded from statistics. The author's findings are pushed to the administrator: a display issue returns the scenario to presentation, a content issue returns it to drafting, and confirmation that the content is final sets it ready (FR-26).

![Sequence of gamifying and play-testing a scenario (SD-07): presentation suggested with AI, missing assets generated and checked, and the draft game play-tested by its author.](latex/figures/SD-07_ContentAdmin_GamifyAndPlaytest.png)

Publish a scenario (SD-08). Content lifecycle refuses to publish a scenario that is not ready. Otherwise it compares the release with the approved content, stores the release by version in object storage and the locked release in PostgreSQL, and sets it published at once or keeps it ready until the scheduler publishes it on the effective date (FR-37). When an explorer then starts the main quest, Exploration checks the status and loads any saved position; an unavailable scenario returns the explorer to the Island Map. The explorer application fetches the release by its version through the content delivery network, which reads object storage only when the file is not cached, and shows the scenario introduction with its optional context (FR-09).

![Sequence of publishing a scenario (SD-08): checks and the immutable release, publication on the effective date, and the explorer loading the release through the content delivery network.](latex/figures/SD-08_ContentAdmin_PublishScenario.png)

Import reference data (SD-09). The uploaded O\*NET and ESCO files are stored in object storage and an import job is queued. The importer reads the files, looks up the source identifiers in O\*NET and ESCO, matches the records, stores matched and unmatched records, and pushes the result; the content administrator fixes or skips each unmatched record (FR-31) and then adapts the data to Vietnamese practice. The adapted data is stored with its log entry, and the occupation's domain experts are emailed.

![Sequence of importing reference data (SD-09): upload, matching against O\*NET and ESCO, resolution of unmatched records, and adaptation.](latex/figures/SD-09_ContentAdmin_ImportReferenceData.png)

Rate an occupation and send app feedback (SD-11). The rating form opens only once every level of the occupation is completed (FR-19, BR-04); one rating is kept per explorer and occupation, and an aggregate is shown only when enough explorers have rated, and otherwise withheld with the reason (NFR-06). App feedback is stored with its time and the application version, and the system administrator reads it in the review list (FR-20).

![Sequence of rating an occupation and sending app feedback (SD-11), with the administrator's review.](latex/figures/SD-11_Explorer_RateAndFeedback.png)

Monitor operation and re-run a failed job (SD-12). This flow is designed and not built. The system administrator opens the monitoring screen; the monitoring module summarises usage, cost per session, and failed AI jobs from PostgreSQL and raises an alert when cost is above the threshold. For each failed job the administrator reads the cause and asks for a re-run; the job is reset to queued with the administrator recorded, enqueued, and taken by AI orchestration, which stores the result or the new failure (FR-43, NFR-04, NFR-11). Choosing the models is not an operation of this diagram: models come from the deployment configuration and the set active at start-up is recorded (Section 5.3.7).

![Sequence of monitoring operation and re-running a failed job (SD-12).](latex/figures/SD-12_SystemAdmin_MonitorAndRerun.png)

Generate scenario content (SD-05). The flow has three parts. The content administrator opens a scenario for a task; Content lifecycle refuses if the task already has an active scenario (FR-33), and otherwise creates an empty one, to which the administrator assigns an author and a reviewer with a review deadline (FR-34); the author is emailed through a queued notification. The author supplies the knowledge, in the design through the AI interview or by editing the draft directly (D-99); the diagram still shows the earlier step of choosing situation options and writing a context, which is also what the prototype does. The generation job is stored and queued, and AI orchestration calls the model through the gateway, stores the generation record with the result of the checks, and pushes the content to the staff application (FR-23). Each revision the author requests of a part follows the same path and is kept in the generation history. The author then sets task types and option scores, checks the rubric anchors, adds sample answers, and writes hints and events (FR-22, FR-24); the automatic content checks must pass before the scenario can be submitted, which sets it submitted and emails the reviewer.

![Sequence of generating scenario content (SD-05): opening and assignment, generation and revision with AI, and completion and submission.](latex/figures/SD-05_DomainExpert_GenerateScenario.png)

Module classes. An association is constructor injection, a dashed arrow labelled «write» marks a table the module owns, and a dashed arrow with a hollow head is a realization.

![Module classes of identity and access (CL-01).](latex/figures/CL-01_IdentityAndAccess.png){landscape}

![Module classes of the catalogue and import (CL-02).](latex/figures/CL-02_CatalogueAndImport.png){landscape}

![Module classes of scenario authoring and lifecycle (CL-03).](latex/figures/CL-03_ScenarioAuthoringAndLifecycle.png){landscape}

![Module classes of review and publishing (CL-04).](latex/figures/CL-04_ReviewAndPublishing.png){landscape}

![Module classes of the explorer, career, and life (CL-05).](latex/figures/CL-05_ExplorerCareerAndLife.png){landscape}

![Module classes of play, assessment, and quality (CL-06).](latex/figures/CL-06_PlayAssessmentAndQuality.png){landscape}

![Module classes of AI, feedback, and monitoring (CL-07).](latex/figures/CL-07_AiFeedbackAndMonitoring.png){landscape}

![Module classes of the shared platform (CL-08).](latex/figures/CL-08_SharedPlatform.png){landscape}

Entity–relationship views.

![Entity–relationship diagram ERD-01a: Identity and assignment.](latex/figures/ERD-01a_Identity.png)

![Entity–relationship diagram ERD-01b: Grading quality and feedback.](latex/figures/ERD-01b_QualityAndFeedback.png){landscape}

![Entity–relationship diagram ERD-01c: AI operations.](latex/figures/ERD-01c_AiOperations.png){landscape}

![Entity–relationship diagram ERD-02a: Occupations and interest regions.](latex/figures/ERD-02a_Occupations.png){landscape}

![Entity–relationship diagram ERD-02b: Occupation levels and tasks.](latex/figures/ERD-02b_LevelsAndTasks.png){landscape}

![Entity–relationship diagram ERD-02c: Work environments.](latex/figures/ERD-02c_WorkEnvironments.png){landscape}

![Entity–relationship diagram ERD-02d: Reference data and keywords.](latex/figures/ERD-02d_ReferenceAndKeywords.png){landscape}

![Entity–relationship diagram ERD-02e: Soft skills.](latex/figures/ERD-02e_SoftSkills.png){landscape}

![Entity–relationship diagram ERD-03a: Scenario.](latex/figures/ERD-03a_Scenario.png)

![Entity–relationship diagram ERD-03b: Level pack and scenario slots.](latex/figures/ERD-03b_PackAndSlots.png)

![Entity–relationship diagram ERD-03c: Scenario facts and actions.](latex/figures/ERD-03c_FactsAndActions.png)

![Entity–relationship diagram ERD-03d: Scenario nodes and options.](latex/figures/ERD-03d_Nodes.png){landscape}

![Entity–relationship diagram ERD-03e: Review probes and reference answers.](latex/figures/ERD-03e_ProbesAndAnswers.png){landscape}

![Entity–relationship diagram ERD-04a: Interview and AI drafting.](latex/figures/ERD-04a_InterviewAndDrafting.png){landscape}

![Entity–relationship diagram ERD-04b: Review and lifecycle log.](latex/figures/ERD-04b_ReviewAndLifecycle.png){landscape}

![Entity–relationship diagram ERD-04c: Presentation, play-test and release.](latex/figures/ERD-04c_PresentationAndRelease.png){landscape}

![Entity–relationship diagram ERD-05a: Tarot NPC cards.](latex/figures/ERD-05a_NpcCards.png)

![Entity–relationship diagram ERD-05b: NPC chapters, outfits and side quests.](latex/figures/ERD-05b_NpcChaptersAndSideQuests.png)

![Entity–relationship diagram ERD-05c: Economy and inventory.](latex/figures/ERD-05c_Economy.png){landscape}

![Entity–relationship diagram ERD-05d: Health, habits and life milestones.](latex/figures/ERD-05d_HealthAndLife.png){landscape}

![Entity–relationship diagram ERD-06a: Explorer profile.](latex/figures/ERD-06a_ExplorerProfile.png){landscape}

![Entity–relationship diagram ERD-06b: Progression.](latex/figures/ERD-06b_Progression.png){landscape}

![Entity–relationship diagram ERD-06d: Evidence and grading.](latex/figures/ERD-06d_Grading.png){landscape}

Repository packages.

![Repository packages and their dependencies (PK-01).](latex/figures/PK-01_RepositoryPackages.png){width=0.9}

# Appendix 3 — Requirement verification and architecture details {++}

Tables that support Sections 4.1.5, 4.3.1, 5.3.1, and 5.3.4 and are kept out of the main text for length. Ratings in these tables use the three symbols of Section 3.3.2: ● meets the criterion, ◐ meets it in part, ○ does not.

User requirements.

User requirements — explorer:

| ID | User requirement | Priority |
|---|---|---|
| UR-E01 | As an explorer, I want to create an account or sign in with Google, recover my account if I forget my password, and return to my own progress on every visit, so that my exploration is kept safe. | Must |
| UR-E02 | As an explorer, I want to browse the occupations available, read what each involves at every level, including its unfavourable aspects, and try the entry level of any of them without prerequisite, so that I can survey possibilities before committing to one. | Must |
| UR-E03 | As an explorer who does not know where to begin, I want optional suggestions of occupations to start with, and a description of myself that explains them, so that a blank choice does not stop me. | Should |
| UR-E04 | As an explorer, I want to be able to read my role, team, and working context before each scenario begins, so that my decisions are situated rather than abstract. | Must |
| UR-E05 | As an explorer, I want to perform tasks that practitioners would recognise and whose objective I can understand, so that what I learn reflects the occupation. | Must |
| UR-E06 | As an explorer, I want to respond in the forms the work itself takes — choosing a course of action, ordering steps, prioritising tasks, or writing an answer such as an email or a code review — so that I experience how the work is done, not only what it is about. | Must |
| UR-E07 | As an explorer, I want hints when I am stuck, at a small cost to my best possible score, so that I can continue while still learning. | Should |
| UR-E08 | As an explorer, I want my response judged as an expert in the occupation would judge it, probed further when my answer is unclear, and returned as a result, an explanation, and guidance, so that I can trust the judgment and know how to improve. | Must |
| UR-E09 | As an explorer, I want follow-up questions and feedback to arrive without long waits, and to see progress while I wait, so that the experience keeps its momentum. | Must |
| UR-E10 | As an explorer, I want to play on my phone, over a weak connection, and with assistive technology if I need it, without installing anything, so that I can explore wherever I am. | Must |
| UR-E11 | As an explorer, I want to resume where I stopped after an interruption or a system failure, and to be told promptly if something has failed, so that I never lose work I have done. | Must |
| UR-E12 | As an explorer, I want to know which content and judgments are produced by AI, so that I can weigh them accordingly. | Must |
| UR-E13 | As an explorer, I want to choose scenarios within a level, have the competencies I demonstrate recorded, and open higher levels as they grow, without replaying the same scenario being enough to inflate them, so that my progress reflects what I can do rather than time spent. | Must |
| UR-E14 | As an explorer, I want to start an adjacent occupation at a level my competencies support, so that I need not restart from the entry level when exploring related work. | Should |
| UR-E15 | As an explorer, I want to see the career path across the levels of an occupation — the role held at each level — so that I understand where the occupation could lead me. | Should |
| UR-E16 | As an explorer, I want to rate an occupation after completing it and see how others rated it, without anyone's individual rating being exposed, so that I can compare my impression with a broader one. | Should |
| UR-E17 | As an explorer, I want a private record of what I have attempted and demonstrated, so that my exploration accumulates into something I can reflect on. | Should |
| UR-E18 | As an explorer, I want my individual responses and results never to be shown to others or passed to employers, and my data to be deleted when I ask, so that trying an occupation carries no risk to me. | Must |
| UR-E19 | As an explorer, I want short side quests I can answer on the spot for bonus points, so that I can engage with an occupation in small steps. | Could |
| UR-E20 | As an explorer, I want to send feedback about the whole app, so that problems and ideas reach the team. | Should |

: User requirements of explorers.

User requirements — domain expert:

| ID | User requirement | Priority |
|---|---|---|
| UR-D01 | As a domain expert, I want to write a scenario's context with AI assistance and set the allowed task types, the score of each option, the grading rubric, hints, random events, and side quests directly in the system, with my authorship recorded, so that the content I own is traceable to me and needs no developer to enter. | Must |
| UR-D02 | As a domain expert, I want every published scenario to keep the required facts and option scores exactly as I set them, so that the system never misrepresents the work in my name. | Must |
| UR-D03 | As a domain expert, I want to review scenarios written by another expert of my occupation against shared criteria and approve them, request changes, or reject them, so that only content experts judge accurate, and AI output kept within the limits they set, reaches explorers. | Must |
| UR-D04 | As a domain expert, I want to see where the automated judge disagrees with expert judgments, so that I can refine the rubric. | Should |
| UR-D05 | As a domain expert, I want to revalidate published content when practice changes, so that what explorers see stays current. | Should |
| UR-D06 | As a domain expert, I want to create and keep up to date the profile of an occupation once the content administrator has created it — levels, level descriptions, future roles, downsides, salary, generation rules, competencies, and adjacency — so that progression and adjacency reflect how the work is organised in Vietnam. | Should |
| UR-D07 | As a domain expert, I want to rate explorers' responses and generated scenarios blind, independently of other experts, so that the automated judge and the generator can be measured against expert judgment. | Should |
| UR-D08 | As the author of a scenario, I want to play the draft game before it is published, without my play being counted as explorer data, so that I can confirm it presents my content correctly. | Must |
| UR-D09 | As the author of a scenario, I want to add sample answers with expert scores while preparing it, so that the automated judge can be checked against my judgment. | Should |

: User requirements of domain experts.

User requirements — content administrator:

| ID | User requirement | Priority |
|---|---|---|
| UR-C01 | As a content administrator, I want to add a new occupation and track it through authoring, review, publication, and retirement without asking developers, so that catalogue growth is managed. | Must |
| UR-C02 | As a content administrator, I want to arrange how approved content is presented in gameplay — choosing task types from those the domain expert allows, characters, and scenes — without altering its substance, so that explorers receive it in a coherent form. | Must |
| UR-C03 | As a content administrator, I want to publish a scenario only after it has been approved and play-tested by its author, so that nothing unvalidated is released. | Must |
| UR-C04 | As a content administrator, I want to see coverage and play statistics for my occupations, so that I can identify outdated or weak content and arrange its revalidation. | Should |
| UR-C05 | As a content administrator, I want to replace an outdated scenario by removing the old one first and then opening a new one, so that explorers never meet superseded content. | Should |
| UR-C06 | As a content administrator, I want to open a scenario for each task and assign a domain expert other than its author to review it by a deadline, so that every scenario is reviewed independently and on time. | Must |
| UR-C07 | As a content administrator, I want to import occupational reference data from O\*NET and ESCO, so that occupations start from an established source. | Should |
| UR-C08 | As a content administrator, I want to define the criteria domain experts use to review scenarios, so that every review follows the same standard. | Must |

: User requirements of content administrators.

User requirements — system administrator:

| ID | User requirement | Priority |
|---|---|---|
| UR-S01 | As a system administrator, I want to configure which models generate and which assess, keep the two separate, and change provider without touching any authored content, so that assessment stays independent and the platform is not locked to one vendor. | Must |
| UR-S02 | As a system administrator, I want to monitor usage, cost, and failures, re-run failed AI jobs, and keep the cost of each session within budget, so that the service remains operable on grant funding. | Must |
| UR-S03 | As a system administrator, I want to manage every account, explorers included — grant staff their roles and occupations, view activity logs, and disable or delete accounts — so that each person can do exactly their part and misuse can be stopped. | Must |
| UR-S04 | As a system administrator, I want to review feedback sent about the app, so that recurring problems are found and fixed. | Should |

: User requirements of system administrators.

User groups (Section 4.2.1).

The explorer is the primary user: a student choosing a field of study, a graduate entering the labour market, or a worker considering transition. The explorer performs tasks, receives assessment and guidance, accumulates competence credit, and navigates among occupations. All other groups exist to make this possible.

The content administrator manages the occupation catalogue and is responsible for how expert-authored content reaches explorers: arranging its layout and presentation in gameplay; creating, reviewing, and publishing occupations; and operating the content lifecycle, including monitoring coverage and currency across occupations and arranging revalidation. The content administrator does not author or alter occupational content, which belongs to the domain experts.

The system administrator operates the platform: configuring and monitoring the generation and assessment models, managing capacity and cost, administering accounts and access, and overseeing data protection controls.

Domain experts are senior or lead practitioners, typically with around five or more years in the role and experience supervising junior staff, who therefore know what entry-level work demands and where newcomers fail. They author and own the occupational content of scenarios (the required facts, target competencies, response options and their effectiveness keys, and rubrics) and review the scenarios the system generates and the cases in which automated judgment departs from their own. Each role is served by three to four experts, three being the accepted minimum for content validation [69], drawn from at least two types of organisation, because the same job title involves different work in different organisations; no expert reviews scenarios generated from a seed they helped prepare. The first panel is recruited through the advisor's and the university's alumni networks and contributes voluntarily; across the approximately twenty-two IT roles in scope, the full network is some sixty-six to eighty-eight experts, reached progressively and engaged part-time, most heavily when an occupation's seeds are first prepared. In the present phase the project team prepares provisional seeds from authoritative public sources under the advisor's guidance, and these are not presented as expert-validated. This group is the guarantor of the system's central claim, that its representations correspond to real work.

Business model and organisation.

| Stage | Indicative period | Activities | Resources and funding | Gate to next stage |
|---|---|---|---|---|
| 0. University project | Present phase, to the end of 2026 | Core system for the IT field; provisional seeds prepared by the team from authoritative public sources under advisor guidance; pilot evaluation of the AI tier | Project team; advisor; host university; model costs self-funded or covered by cloud credits | Working system |
| 1. Capstone and first pilot | Capstone phase, 2027 | Complete product; first expert panel for three pilot roles (back-end engineering, DevOps and cloud engineering, and business analysis); pilot with volunteer IT students; evaluation of the AI tier with expert labels | University research or innovation support; cloud credits; competitions; donations | RP-1 and RP-2 thresholds met for the pilot roles |
| 2. Incubation and multi-site pilot | 2027–2028 | Operating organisation established; expert panels extended through industry partners; pilots with partner schools and university career centres in Ho Chi Minh City | Edtech grants; company sponsorship; donations; in-kind expert consultation | Multi-site evidence of use and decision clarity; expert coverage of the IT roles |
| 3. Public-sector partnership | 2028–2029 | Evidence presented to the city Department of Education and Training, then to the Ministry; alignment with the successor to Scheme 522; a second occupational field begins | Public programme funding; edtech grants; company sponsorship; donations | A formal cooperation agreement |
| 4. National public resource | 2030 onward | Deployment through the public education system; further fields; annual expert revalidation | Public and philanthropic funding; company sponsorship; donations | Sustained operation |

: Staged roadmap from university project to national public resource.

| Unit | Positions (indicative number) | Responsibilities | Corresponding user group or constraint |
|---|---|---|---|
| Product and Engineering | Engineering lead (1); full-stack engineers (2); AI engineer (1); DevOps and system administrator (1) | Platform development and operation; AI model integration, configuration, and cost control; infrastructure and security | System administrator; DC-01, DC-02, DC-05; NFR-11 |
| Content and Occupational Expertise | Content lead (1); assessment and rubric specialist (1); domain leads, one per occupational domain (part-time); domain experts (part-time, three to four per role) | Occupation catalogue; authoring of seeds, rubrics, and keyed options by domain experts, and their review of generated scenarios; presentation, review, and publication of occupations; annual revalidation | Domain expert; content administrator; BR-05, BR-07 |
| Research and Evaluation | Research lead (1); evaluation analyst (1) | Construction of the expert reference set; offline evaluation; subsequent user studies | Evaluation process; RP-1, RP-2 |
| Partnerships and Outreach | Partnerships manager (1); school and institution outreach coordinator (1) | Liaison with the Ministry, schools, and universities; grant applications and reporting; recruitment of domain experts | — |
| Data Protection and Compliance | Data protection officer (1, part-time initially) | Consent; regulatory compliance | DC-03; policies in Section 4.1.4 |

: Proposed organisational structure for sustained operation.

Organisational structure. The organisation is staged. During the present phase and the capstone phase, the three-member project team holds every operating role, one member holding several where necessary; domain experts join from the capstone phase; and the project advisor provides academic oversight. For sustained operation after the capstone phase, the proposed structure places a steering committee — with representatives of the Ministry, the host university, funding organisations, and the project lead — above five operating units, advised by an expert board of senior domain and assessment specialists. The units, their positions, and their responsibilities are set out in the table above. The indicative core is about eleven full-time positions, with domain leads part-time and contributing experts engaged per occupation, a size chosen to remain sustainable on grant funding. The numbers of positions are indicative and the structure is not rigid: in the early stages one person may hold more than one position.

Occupational domains are the unit of content governance: each has a domain lead accountable for its accuracy. Within the information technology field covered in the present phase, the proposed domains are software engineering; data and artificial intelligence; network and systems infrastructure; information security; and IT product and business analysis. Each further field is added as a new domain with its own lead, which is how coverage expands without restructuring the organisation.

The project remains university-hosted during Stages 0 and 1, which gives it institutional standing without a separate legal entity. The operating organisation formed in Stage 2 is to take a non-commercial form consistent with free access, such as a social enterprise or a university-affiliated centre, to be settled with legal advice at that stage.

Sponsorship and content integrity. A model in which employers paid to shape how occupations are portrayed would reward favourable portrayal, in direct conflict with the realistic job preview evidence (Section 2.1) and with BR-07. Sponsorship is therefore admitted only as acknowledgement. Sponsoring companies are named, with their logos, under a plain "Supported by" heading; the acknowledgement carries no slogans, product claims, or links to product pages, and it never appears within scenarios, assessments, or rankings. Sponsors do not author, approve, or rank content, and every sponsorship is disclosed. Whether such an acknowledgement falls within the advertising regulations is subject to legal review, to be settled with the university's legal or partnership office before any logo is displayed.

Perception of a free service. A service offered without charge can be taken to be of low quality. The platform answers this with signals of credibility rather than with a price. Sponsor acknowledgements and the donation box are present from the outset. A badge marks scenarios validated by domain experts; it is shown only on scenarios that experts have actually approved, and therefore from Stage 1. Evaluation results are published with what they establish stated, since the pilots do not establish agreement with experts. Endorsement by the Ministry or by partner institutions is deferred to Stage 3. No paid tier is introduced.

























Architecture.

| Use cases | Components | Mechanism |
|---|---|---|
| Register account; Manage account | Explorer application; Identity and access; Notification | Own authentication module; single-use reset links by email |
| Complete Get-to-know-me quiz; Build user portrait | Explorer application; Exploration | RIASEC matching in *game-core* without AI; fixed portrait text for the highest-scoring type loaded from the database and labelled as self-reported (FR-04, DR-12) |
| Explore occupations; View occupation profile; View level description; View career path; Enter adjacent occupation | Explorer application; Exploration; Analytics; Game core | Map model from the published release; 3D or accessible 2D rendering; adjacency offers computed by *game-core* from DR-02 and DR-03; ratings with suppression |
| Choose scenario; Complete side quest | Exploration; Game core | Enrolment and credit in the database; thresholds and caps evaluated by *game-core* on the server; similarity of occupations precomputed from imported data, adjacency computed for each explorer |
| Perform scenario; View scenario context; Get hint; Resolve activity; Answer follow-up question; Flag wrong content | Explorer application; Exploration; Assessment; AI orchestration; Model gateway | The turn of a shift (SD-10, Section 5.3.1); flags routed to the occupation's domain experts |
| Rate occupation; View personal record; Send app feedback | Exploration; Analytics; Operations | Ratings only after completion, aggregated on write; records rebuilt from events; feedback stored with app version |
| Manage occupation profile; Author scenario; Generate scenario content; Build reference set | Staff application; Content lifecycle; AI orchestration | Drafts with authorship; generation jobs with history and automatic validation; reference answers validated on entry |
| Review scenario; Apply review criteria; Revalidate scenario; Review flagged content; Play-test draft game | Staff application; Content lifecycle; Exploration; Notification; Scheduler | State machine with reviewer-is-not-author constraint; criteria versioned per review; play-test runs excluded from aggregates |
| Check grading reliability; Submit blind ratings | Staff application; Analytics; Assessment | Agreement by stratum from recorded judgments; blind ratings hidden from other experts and from AI scores |
| Manage occupation; Import reference data; Define review criteria; Open task scenario; Assign domain expert; Reassign overdue review | Staff application; Content lifecycle; Reference-data import; Identity and access; Scheduler | One active scenario per task enforced by the database; reviewer and deadline set on assignment, author refused; reminders and overdue notices by the scheduler |
| Design scenario presentation; Generate missing asset; Publish scenario; Remove scenario | Staff application; Content lifecycle; AI orchestration; Object store | Content text read-only during presentation; task types limited to the domain expert's allowed set; assets checked before entering the library; publication creates an immutable release; deletion retires and keeps history |
| Monitor occupation statistics; View coverage report; Request revalidation | Staff application; Analytics; Content lifecycle | Aggregates above threshold; revalidation sends a published scenario back to review while it stays playable |
| Manage user accounts; Assign occupation staff; Disable account; Delete account; View activity log | Staff application; Identity and access | Occupation-scoped roles; status checked on refresh and on every staff request; deletion keeps staff-authored records |
| Configure AI models; Monitor operation cost; Re-run failed job; Review app feedback | Staff application; Operations; Model gateway | Registry rejects a model family shared by the narrator and a judge or by two judges; cost ledger and alerts; failed-job re-run |

: Realisation of use cases by architectural components.

| ID | Mechanism | Components | In prototype |
|---|---|---|---|
| NFR-01 | Turn stored before any model call; narration written by a worker and pushed through the event stream; progress at once, status line after two seconds; interactive jobs before batch generation; bounded output length | Explorer application; Exploration; AI orchestration; Model gateway | Partly; turns stored first and narration pushed in the shift flow; no status line after two seconds; the 95th percentile not yet measured |
| NFR-02 | Grading job recorded in the same transaction as the turn that closes a segment; judges in parallel, so latency is the slowest judge's, not the sum; per-call timeouts; workers scaled on queue depth | AI orchestration; Model gateway; workers | Yes in the shift flow, except scaling on queue depth; latency not yet measured |
| NFR-03 | Each turn stored as an event under a client turn identifier, so a resubmission appends nothing; local queue of unsent turns; resumption by folding stored events | Explorer application; Exploration; Game core | Partly; turn identifiers and resumption in the shift flow; no queue of unsent turns across browser sessions |
| NFR-04 | Transactional outbox; retries with backoff, circuit breaker, failover within the role; pause with progress kept, then resume; notice within ten seconds; reconciliation | Exploration; AI orchestration; Model gateway; Scheduler | Partly; retries, failover, pause, and resume exist; no outbox relay or reconciler; a circuit breaker for narration, checks, and drafting; the notice within ten seconds not guaranteed |
| NFR-05 | Data inventory per data requirement; encryption in transit and at rest, including backups; de-identification before any model call; opaque job identifiers; providers admitted under the conditions of Section 5.3.10; deletion by cascade | Identity and access; AI orchestration; Operations; database | Partly; de-identification of known identifiers and common patterns, zero-retention routing requested for the judges, deletion by cascade |
| NFR-06 | Aggregates only from Analytics, above a population threshold; play-tests excluded; no endpoint returns another person's record | Analytics | Partly; averages of occupation ratings withheld below a threshold |
| NFR-07 | Every model output carries provenance — model, family, prompt version — from which the interface renders an AI label | AI orchestration; Explorer application | Partly; provenance recorded with accepted output; AI labels on the play and summary screens are fixed text |
| NFR-08 | Vietnamese interface strings and content; locale-aware formatting of dates and numbers; a typed message catalogue is a later option | Both applications; Content lifecycle | Yes |
| NFR-09 | Validator refuses a scenario whose context lacks an explicit objective | Content lifecycle; Game core | No |
| NFR-10 | Content as data in releases, created through the staff application; *game-core* interprets generic formats; map positions computed from data | Content lifecycle; Game core; Explorer application | Partly; content in the database, written by script |
| NFR-11 | Per-session cost ledger: estimate before, actual after each call; ceiling from settings; threshold alerts; a session that reaches the ceiling makes no further model calls and pauses as on provider failure | AI orchestration; Operations; queue store | Partly; a USD 0.35 budget per shift computed from recorded costs, without atomic reservation across workers |
| NFR-12 | Model port with provider adapters; provider-neutral prompts and output schemas; a provider change re-runs the batch regrading command as a regression suite | Model gateway; AI orchestration | Partly; model port and adapters |
| NFR-13 | Explorer bundle under a performance budget; on-demand 3D chunk and 2D fallback; turn payloads of a few kilobytes; event stream with polling fallback; releases cached by version at the edge; on-device timing | Explorer application; content delivery network | Partly; routes loaded on demand and a 2D map; no budget check in continuous integration |
| NFR-14 | Every judgment records its judges; a change of any judge model recomputes agreement by stratum against the reference set | Analytics; AI orchestration; Operations | Partly; each graded segment records its judges; agreement not computed |
| NFR-15 | Publication copies the approved version into a hashed release, compared with what is served; canon content served verbatim; run-time narration shown only after the rule checks, regenerated or written by another model of the role when it fails them, and the run paused when none passes; a model of another family reviews the logs | Content lifecycle; AI orchestration; Game core | Partly; narration checked by rules R1 to R4; publication not built |
| NFR-16 | Lifecycle module as sole writer; transition and log in one transaction; a trigger refuses updates to published releases | Content lifecycle; database | Partly; transitions up to the assembled draft logged in one transaction; publication not built |
| NFR-17 | Argon2id; HTTPS with strict transport security; short-lived bearer access tokens held in memory, rotating refresh tokens, idle expiry; answers passed to models as delimited data, outputs schema-validated; prompt-injection tests in the regression suite, against the leading OWASP risk for language-model applications [166] | Identity and access; AI orchestration; reverse proxy | Partly; hashing, bearer tokens, rotation, idle expiry, delimited text, and validated output |
| NFR-18 | Stateless API replicas with health checks and rolling deployment; backups with point-in-time recovery; uptime monitoring; announced maintenance | All tiers | No |
| NFR-19 | Document-based interfaces; accessible 2D map; accessible primitives in the staff application; automated and manual audits | Both applications | Partly; a 2D map with a list view; conformance not established |
| DC-01 | Registry records each model's family; configuration rejects a family shared by the narrator and a judge, or by two judges; the judges may share a routing service | Model gateway; Operations; AI orchestration | Yes; the worker disables the judge panel when the configuration breaks the constraint |
| DC-02 | Domain code depends only on the model port; providers are adapters selected per role | Model gateway | Yes |
| DC-03 | System of record in Vietnam; one egress path, through de-identification | Hosting; AI orchestration; Identity and access; Operations | No |
| DC-05 | Browser applications, no installation; static delivery; tolerant of short disconnections | Both applications | Yes |

: Realisation of non-functional requirements and design constraints by architectural mechanisms.

| Stage | Assumed users | Peak concurrent explorers | API requests per second | Model calls per second | Topology |
|---|---|---|---|---|---|
| 0. University project | Team and synthetic data | Under 10 | Under 5 | Under 1 | One host; all containers; hosted development database acceptable |
| 1. Capstone and first pilot | 100 to 300 volunteers | About 50 | 5 to 10 | About 1 | University host in Vietnam; one API and one worker container; PostgreSQL with point-in-time recovery; Redis with append-only persistence; object store; uptime monitor; CDN for static files |
| 2. Multi-site pilot | About 10,000 in partner schools | About 500, in class-sized bursts | 50 to 100 | About 8 | Cloud in Vietnam; two or more API replicas behind a load balancer; workers scaled on queue length; managed PostgreSQL with standby and read replica; managed Redis; staging |
| 3 and 4. Public-sector partnership and national resource | Hundreds of thousands per year | About 5,000 | 500 to 1,000 | 80 to 90 | Two zones in Vietnam with autoscaling, PostgreSQL high availability, and a recovery region (deployment diagram) |

: Capacity estimate and topology by roadmap stage.

| Tier | Load at Stage 4 | How it scales | Why it can |
|---|---|---|---|
| Content delivery network | All static files and published releases | Cache by version with long lifetimes | Releases are immutable, so caches never need purging and content reads never reach the database |
| API | 500 to 1,000 requests per second; about 5,000 open result streams | Replicas behind the load balancer, scaled on CPU and open connections; at least two per zone | Stateless: sessions travel in bearer tokens and results arrive through Redis publish–subscribe, so any replica can serve any explorer |
| Workers | 80 to 90 model calls per second; 250 to 700 in flight | Scaled on queue length; each worker runs many I/O-bound jobs concurrently; in-flight calls capped per provider | Jobs are independent and idempotent; the queue absorbs bursts [168] |
| Model providers | At least 5,100 requests per minute, estimated from the activity flow (Section 5.3.1); 7 to 8 million tokens per minute at about 1,500 tokens per call | Several providers per role within DC-01, so quotas add up; priorities: narration and checks first, grading next, authoring work last | The binding constraint is isolated in its own tier and limited without slowing the rest |
| PostgreSQL | Under 500 writes per second; about 0.3 TB of run data per season at about 60 KB per run | Vertical growth behind a connection pooler; read replica for analytics; run events partitioned by month | All transactions stay within one primary; heavy reads move to the replica; old partitions are compressed or archived |
| Redis | About 100 jobs per second, plus publish–subscribe messages | One primary and one replica | Holds nothing that cannot be rebuilt from PostgreSQL |

: Scaling mechanism of each tier at Stage 4.

Correspondence of sequence diagrams with methods.

Correspondence with the sequence diagrams. The table gives the main entry and the chain of methods behind it for each diagram, in the design of the modules. Messages without a method are listed in Section 5.3.4. For SD-01 and SD-02, which describe the earlier activity flow, it gives the counterparts in that design.

| Diagram | Entry | Chain of methods |
|---|---|---|
| SD-01 Answer an activity | `ShiftRunController.takeTurn` | `RuleEngine.validateAnswer` → `AssessmentService.requestGrading` → `DeIdentifierService.strip` → `JudgePanelService.grade` and `combine` → `NarrationProcessor.process` → `OutputCheckService.verifyQuotes`, `checkNarration` → `CostLedgerService.record` → `StreamService.publish`; the feedback note by `FeedbackNoteProcessor.process` |
| SD-02 Finish a scenario | `ShiftRunController.finishRun` | `SummaryService.finish` → `ScoringService.groupPoints` → `PlayerLevelService.completeIfDone` → `SideQuestService.eligible` → `ProfileService.applyRun` |
| SD-03 Get-to-know-me quiz | `GetToKnowMeController.submitGetToKnowMe` | `GetToKnowMeService.submit` (self-reported RIASEC) → `SuggestionService.forPlayer` |
| SD-04 Access the platform | `AuthController.signIn`, `signInWithGoogle`, `register` | `PasswordService.verify`, `GoogleOAuthService.exchangeCode` → `AccountStore` → `TokenService.issue` → `AuditLogService.log` |
| SD-05 Generate scenario content | `GenerationController.requestGeneration` | `GenerationProcessor.process` → `ModelGatewayService.complete`; `SeedValidator.check` before `SeedController.submitScenario` |
| SD-06 Review a scenario | `ReviewController.decideReview` | `AccessPolicyService.isReviewerOf` → `ReviewService.decide` → `ScenarioStateMachine.apply` |
| SD-07 Gamify and play-test | `PresentationController.requestSuggestions` | `SuggestionProcessor.process`; `AssetProcessor.process` → `AssetService.checkBias`; `BuildController.buildDraftGame` |
| SD-08 Publish a scenario | `ReleaseController.publishScenario` | `BuildSnapshotter.hash` → `ReleaseService` → `StorageService.putObject`; `ReleaseScheduler.publishDueReleases` |
| SD-09 Import reference data | `ImportController.startImport` | `ImportProcessor.process` → `ReferenceSourceClient.lookup` → `NotificationService.notify` |
| SD-10 One turn of a shift | `ShiftRunController.takeTurn`, `resumeRun` | `TurnService.take` (a repeated turn identifier returns the stored result) → `NarrationProcessor.process` → `ModelGatewayService.complete` → `StreamService.publish`; for a closed segment `AssessmentService.requestGrading` → `GradingProcessor.process` → `JudgePanelService.grade`, and with too few judges `AiJobService.retry` |
| SD-11 Rate an occupation, send app feedback | `FeedbackController.sendFeedback`, `getRatingSummary`; `FeedbackInboxController.listFeedback` | `FeedbackService.send` (a rating only after the level is completed) → `FeedbackService.ratingSummary` (withheld below the threshold) → `FeedbackService.inbox` |
| SD-12 Monitor and re-run a failed job | `OperationsController.getMetrics`, `listAiCalls` | `OperationsService.metrics` (cost per run against the ceiling, latency, failed calls) → `OperationsService.aiCalls` |

: Entry method and chain of methods for each sequence diagram.


Operations of the interface (Section 5.3.7).

| Module | Resources | Roles |
|---|---|---|
| Auth | `/auth` (register, sign in, Google, refresh, sign out, password reset) | Public, all signed-in |
| User | `/me`, `/admin/users`, `/admin/occupations` (staffing) | All, system administrator |
| Catalogue | `/occupations`, `/levels`; staff profile and level package | Explorer, content administrator, domain expert |
| Import | `/staff/imports` | Content administrator |
| Scenario | `/staff/scenarios` (open, assign, seed, generation, reference answers), `/staff/interviews`, `/staff/levels/{id}/pack` | Content administrator, domain expert |
| Review | `/staff/reviews`, review criteria, revalidation, review assignment | Content administrator, domain expert, system administrator |
| Publishing | Presentation, assets, builds, play-test, release | Content administrator, domain expert |
| Career | `/profile`, `/get-to-know-me`, `/career` | Explorer |
| Life | `/shop`, `/inventory`, `/npcs` | Explorer |
| Play | `/shift-runs` | Explorer, domain expert (play-test) |
| Quality | `/staff/flags`, blind ratings, regrading | Domain expert, content administrator |
| Ai | `/staff/prompts` | Content administrator, domain expert |
| Feedback | Occupation ratings, `/feedback`, `/admin/feedback` | Explorer, system administrator |
| Monitoring | Statistics, `/admin/ai-calls`, `/admin/metrics` | Content administrator, system administrator |
| Notification | `/stream`, `/notifications` | All signed-in |

: Resources of the interface by module, and the roles that use them.

Call profiles (Section 5.3.6).

| Call | Output limit | Time per attempt | Attempts | Temperature | Prompt |
|---|---|---|---|---|---|
| Narrator (AI-4) | 600 tokens | 4.5 s, within 9 s for the request | First call and up to two regenerations, then the next model | 0.7 for Qwen; 1.0 for the DeepSeek failover | `narrator-v3` |
| Checker | 800 tokens | 8 s, within 20 s for the request | One retry on malformed output, then the next model, small tier first | Provider default | `shift-checker.v1-draft` |
| Judge (AI-5) | 4,000 tokens | 30 s | Up to two retries on each tier, within five attempts of the grading job, with back-off from 15 s | Provider default: the routed endpoints refuse the parameter, so stability is measured, not assumed | `judge-v2` |

: Call profile of each kind of model call in a shift.

Description of the five AI components (Section 5.2.3).

AI-1, interviewing the domain expert. A language model asks and probes to collect what a seed needs: incidents, what a good and a poor response look like, and the facts of the situation. Each expert is interviewed separately, and the merged content marks where experts agree and where they differ. The interview is constrained by a human-written topic guide based on the critical incident technique [26] and on development practice for situational judgment tests [27]; the model probes inside each topic only. A tracker lists the seed fields still missing, the expert is shown a summary and confirms it, and every turn is stored verbatim so that each seed field links to the turn it came from. That a language model can hold an interview to a guide is supported by 766 AI-led interviews in which 94.8% to 99.8% of questions were open-ended, 95.7% to 99.6% neutral, and 0.1% to 0.4% hallucinated [114].

AI-2, drafting the game seed. The model turns the author's material, the confirmed record of the AI interview or the author's own draft (D-99), into a structured seed: context, characters, situations, canon events, and the scoring frame. Drafts are written from the expert's own words, the domain expert sets every scoring key and every rubric anchor, and a seed passes automatic structure checks and then the expert's approval before any player sees it. Experts own keys and rubrics because, when GPT-4 drafted 210 examination questions, specialists required revision of 15% and judged 0.5% false [115]. The seed follows evidence-centered design: what is measured, which behaviour is evidence for it, and which situation elicits that behaviour [20][116]. This is the first of four checkpoints for generated content: structure is checked by machine and content is approved by the expert.

AI-3, helping the expert test before publishing. A volunteer expert with about seven hours cannot read every free-text answer. AI-3 runs AI-4 and AI-5 on test playthroughs, from experts, testers, and simulated answers, and ranks the cases that need the expert: cases where the three judges differ by more than one level, generated turns that broke a run-time rule, and a blind random sample of cases that were not flagged. The expert decides, and can refine a rubric anchor during review, so rubrics are versioned. The random sample is required because confidence signals from a language-model grader separate right from wrong grades only weakly, with an area under the curve of 0.57 to 0.64 [117], so flagged cases alone can hide errors; if n audited cases show no error, the error rate is at most about 3/n at 95% confidence [118]. Simulated players find relative problems only: persona-prompted models answered with near-perfect, uniform accuracy, unlike 2,359 real students [119], so real test plays are needed as well. The run-time checks of AI-4 are to be tested on scripted player turns in four classes (on-script, off-script, adversarial, and rubric-fishing), reporting the violation rate per class; this test set is not yet built. This is the second checkpoint, and the expert-scored test plays are also the validation data for the judge. In the present phase there are no experts or real players: the team stands in for both and the advisor checks a sample, so results show that the machinery works, not agreement with experts.

AI-4, narrating during play. The game engine, not the model, controls the order of canon events, who speaks, and whether a question may be asked; canon content is shown verbatim from the seed. The model writes only the characters' beats for the turn the engine assigns: a reply to what the explorer said or did, a bridge into the next node, a reaction to a choice or a saved artefact, or a probe, one question asked for the reason the engine's hook gives (D-130). It receives a filtered view of the scene, with the cards of the characters present filtered to what each of them knows, and never the checklist, the scoring keys, or events not yet reached. Run-time checks are rules, not another model call, so checking adds no waiting time: names and numbers must come from what was sent, at most one question in the last beat by the assigned character, no phrase of hidden content and no praise or blame, and a valid structure within the beat limits. Output that fails is regenerated up to twice and then requested from another model of the role; there is no expert default to fall back on (D-92). A model from a different family reviews a sample of logs afterwards. Holding authored structure outside free generation is the established approach in interactive narrative [120], and when the source fits in the prompt, long-context prompting outperformed retrieval on average [121]. These are the third checkpoint (rules at run time) and the fourth (log review afterwards).

AI-5, grading each segment. The scoring model is separate from the narrating model (DC-01). There is no reference answer: each closed segment of a shift is graded against the checklist of the soft-skill sub-items it observes, as yes-or-no questions about observable behaviour; each yes must quote the explorer's own words or cite an action, and code computes the level of each sub-item from the answers (D-116, D-145). Each segment creates one grading job with three judge seats as soon as it closes; a seat starts with one request to its primary model and may make further requests for retries or failover within its family, and grading never blocks play. A panel of three judges from three model families grades each segment and the median is the level; if a judge fails at both tiers, grading waits, and from the third attempt the two remaining judges are combined by the lower level (D-132); with fewer than two the segment stays pending and then fails, and the summary shows it as not available (NFR-04). Rubric checks batched into one call for a whole run were not chosen because batching trades accuracy for cost, with a large loss when the evidence is spread over a long trajectory [122]; a segment is the unit that keeps each call short. A panel was chosen because a five-judge vote matched the best single judge, with a Pearson correlation with humans of 0.627 against 0.623 [123], so a panel may come close to the best judge without knowing in advance which judge that is; whether JobQuest's panel does so on shift segments is measured in Section 7.3. The design does not claim that a panel is more accurate than a single judge.

Candidate models.


Security of the authentication module (Section 5.2.2). Passwords are hashed with argon2id [155]. The refresh token is opaque and rotates on use, a replaced token being rejected [156]; the access token is held in memory by the application, and Google ID tokens are verified with google-auth-library. The module targets ASVS 5.0 level 2 [157]. An inactivity limit and a check of account status, both enforced when the refresh token is used, and hashed, short-lived reset tokens are implemented; account status checked on every staff request, rate limiting of sign-in, detection of refresh-token reuse, and a second factor for staff are required before Stage 1, when the module is verified against level 2. That security work is what Keycloak would supply ready-made, which is why the module is held to level 2 and tested against it.

Threats and controls (Section 5.3.10).

| Threat | Control | Requirement | Prototype status |
|---|---|---|---|
| Stolen or guessed credentials | Passwords hashed; short-lived bearer access token, refresh token rotated on use; sign-out revokes the session; idle sessions expire | NFR-17 | Password hashing, bearer authentication, and refresh rotation exist; idle sessions expire after 120 minutes, checked at refresh; reuse detection, sign-in rate limiting, and multi-factor sign-in are not built |
| A user acting beyond their role | Roles on every operation (`x-roles`); a second check that a staff member is assigned to the occupation concerned; guards run authentication first, then role | FR-40, FR-41 | Global authentication and role guards exist; the assignment check exists for the staff routes that are built |
| Prompt injection through player text (instructions hidden in an answer, requests to see the answer key, off-topic pressure) | The model receives the explorer's text as data inside delimiters, with no tools; the narrator holds nothing hidden; a yes of the checker or a judge must quote the explorer, and a yes whose quotation is not found counts as no | NFR-17, NFR-15 | Delimiters, rule checks, and the quotation check exist; a scripted "lost and attacking" playthrough exists in the AI lab |
| Personal data leaving the country | De-identification before every model call; only what the task needs is sent; allowlisted egress; zero-retention routing for the judges | DC-03, NFR-05 | De-identification exists in the worker for the text fields connected to it; zero-retention routing is requested; the egress proxy is design only |
| Content altered after approval | Published releases immutable and versioned; every state change logged in the same transaction | NFR-16 | Lifecycle log exists; release publishing is not built (Section 6.1.3) |
| A model fails or is slow | Failover to a model of the same role; circuit breaker per provider; when none is left the run pauses and keeps its progress | NFR-04, D-92 | Gateway with failover and circuit breaker exists; a pause with "no model" was observed in tests |
| Runaway cost | Every call goes through the gateway into the cost ledger; a ceiling per shift; a budget of calls per grading | NFR-11 | A budget of USD 0.35 per shift, checked from recorded costs; failed attempts may not be counted, and parallel workers can overspend it |
| Duplicate or replayed submissions | Client-generated turn identifier; one transaction per turn | NFR-03 | Idempotent answer and turn submission exist |
| Flood of requests | Web application firewall and load balancer in front; stateless pods scale out | NFR-18 | Design only; load measured on one process (Section 7.2) |
| Secrets in source or logs | Secrets from a secret manager or environment, never in the repository; errors as Problem Details without stack traces | NFR-17 | Environment validated at start-up; `.env` is not committed |

: Threats, controls, and their status.


Requirement verification (Section 4.4).

The functional, non-functional, and data requirements of Section 4.4, with the business and technical verification of each.

| ID | Functional requirement | Group | Business verification | Technical verification |
|---|---|---|---|---|
| FR-01 | Register, sign in with a password or Google, and recover the account | Explorer | Acceptance test: a user registers, signs in with a password and with Google, resets a forgotten password, and reaches their own progress | Authentication tests; unauthenticated requests for progress are refused; reset links expire after one use; Google sign-in verifies the ID token and finds or creates the linked account |
| FR-02 | Edit, sign out of, and delete the account | Explorer | Walkthrough of each account action | Account deletion removes personal data as defined in NFR-05 |
| FR-03 | Run an optional, retakable RIASEC orientation quiz suggesting two or three occupation regions to try first [41] | Explorer | Pilot users complete the quiz and find the suggested regions meaningful | Quiz yields a RIASEC profile from the interest cards and two or three regions to try first from the region cards (D-125), without AI; skipping leads to the Galaxy Map; retaking replaces the earlier result |
| FR-04 | Show the explorer's portrait for their RIASEC profile, including the social index | Explorer | Pilot users judge the description relevant and not misleading | No AI is used in the quiz; the portrait is the fixed text written in advance for the explorer's highest-scoring RIASEC type, one text per type (six types [41]); the social index is the profile's Social score; the portrait is labelled as self-reported and not validated |
| FR-05 | Browse occupations on the Galaxy Map and show each profile with its downsides and level descriptions | Explorer | Explorers find an occupation on the map and can state its main downsides and what each level involves | Every published occupation appears on the map with all profile fields and a description for every level; ratings follow FR-19 suppression |
| FR-06 | Open the entry level of every published occupation to every explorer, except the twelve occupations covered by the exception of BR-01 | Explorer | Acceptance test: a new explorer opens the entry level of any published occupation outside the exception | Entry level reachable with zero credit and without any adjacency check; each of the twelve exception occupations stays closed until its preceding level is completed |
| FR-07 | Let explorers start an adjacent occupation at a higher level when overlap conditions are met (implementation deferred) | Explorer | Domain experts judge the offered starting levels as plausible for seeded profiles | Overlap only unlocks higher starting levels and never blocks an entry level; no offer is made where adjacency data is missing |
| FR-08 | Enrol in levels, choose scenarios, award credit, and unlock the next level | Explorer | Acceptance test: an explorer enrols, chooses scenarios, and progresses through levels as expected | Threshold boundary tests unlock at and only at the specified credit; below the threshold, tasks for the missing competencies are suggested |
| FR-09 | Offer the role, team, and context before each scenario | Explorer | Explorer walkthrough: explorers can open the context before a scenario and understand it | End-to-end test: an intro screen precedes every scenario and lets the explorer open the full context or skip it; an unavailable scenario shows a notice and returns the explorer to the Island Map |
| FR-10 | Let the explorer act in a shift through keyed options, including ordering and prioritising, through free text in conversations and work artefacts, and through actions in simulated work tools | Explorer | Explorers complete each kind of action without help | Known-input tests return the expected flags and levels for each closed node; every tool action is written to the action log of the run |
| FR-11 | Grade each closed segment of a shift against its checklist of soft-skill sub-items, at levels 0, 1, or 2 with separate counterproductive flags, every positive finding backed by a quotation of the explorer's own words or by an action they took | Explorer | Domain experts judge a sample of graded segments as fair and well evidenced | Each segment is graded when it closes by a panel of three AI judges running in parallel; every yes carries a quotation found verbatim in the explorer's turn or an action that exists, otherwise it counts as no; levels are computed by code from the yes-or-no answers, never set by a judge; the panel combines by the median of three, or the lower of two from the third attempt; agreement with experts is checked under NFR-14 |
| FR-12 | Let non-player characters reply and ask follow-up questions in their own voice, written by AI within the turn the engine assigns, and let the explorer answer them | Explorer | Explorers judge the characters' replies and questions relevant to what they did | The engine decides who speaks, whether a question may be asked, and how many lines are written; every reply passes rules R1 to R4 before display, otherwise it is regenerated up to twice and then written by another model of the same role, and the run pauses if none passes; the explorer's answer belongs to the segment graded under FR-11 |
| FR-13 | Offer hints when the explorer is stuck; record hint use and weight the response lower as evidence | Explorer | Explorers continue after a hint and still find the task meaningful | Hint use is recorded and lowers the weight of the response as evidence without blocking progress (D-86); hints do not reveal grading criteria |
| FR-14 | Return the result, the quoted evidence with feedback, and guidance separately at the end of each shift | Explorer | Usability test: explorers identify the result, the feedback, and the guidance separately | All three present and distinguishable for every graded shift; feedback is built from the judges' quotations and the checklist; a segment whose grading failed is shown as not available, never as zero; explorers can flag wrong content to the domain expert |
| FR-15 | Record evidenced soft-skill levels and occupational keywords, with credit capped per soft-skill group per shift | Explorer | Domain experts spot-check sampled sessions: recorded competencies match the observed behaviour | Levels recorded per sub-item and segment and keywords per level; replay keeps the best complete run (BR-11); a test confirms that credit never exceeds the cap per group per shift |
| FR-16 | Offer optional side quests for bonus points | Explorer | Explorers find side quests short and optional | Side quests are authored by the domain expert (FR-22); side-quest points are recorded separately from main-quest competence credit |
| FR-17 | Show the career path of each occupation level | Explorer | Explorers can describe the role held at each level of an occupation | Career path lists every level of the occupation with its role and description, as written by the domain expert |
| FR-18 | Show a private record of attempts, expertise and soft-skill points, awards, and past scenario feedback | Explorer | Explorers confirm their record is accurate and complete | Record reconstructs from session history for a seeded account; both point types shown in the top bar, summary, and profile; past feedback is the end-of-scenario feedback of each attempt; not accessible to other users |
| FR-19 | Collect occupation ratings and feedback | Explorer | Acceptance test: the rating and feedback form appears only after full completion; aggregated results are shown or withheld as expected | Form accepted only once every level is completed; aggregated result updates after each new submission; suppressed below the response-count threshold |
| FR-20 | Send app feedback and review it | Explorer, System administrator | An explorer sends feedback and a system administrator finds it in the review list | Every submission is stored with time and app version; the system administrator can mark it as handled |
| FR-21 | Manage the occupation profile: levels, level descriptions, future roles, downsides, salary, generation rules, competencies, adjacency | Domain expert | Experts approve the adaptation for Vietnamese practice | A profile can be created only for an occupation the content administrator has created; only domain experts assigned to the occupation can edit it; every rubric criterion resolves to a competency; routes without enough data are hidden, not guessed |
| FR-22 | Author scenario context, allowed task types, option scores, rubric, hints, random events, and side quests | Domain expert | Walkthrough: an author prepares a scenario for an assigned task end to end, including its hints, random events, and side quests | Edits persist with authorship recorded; access limited to domain experts assigned to that occupation; every free-text activity has a follow-up goal and a default follow-up; random events are dropped into sessions at random within the configured probability, target the scenario's reviewed skills, and never lower the main score |
| FR-23 | Generate scenario content with AI from the author's context, keeping its generation history | Domain expert | Domain-expert review of sampled generations against the required facts and the occupation's rules | Automated validator passes on every stored generation; a scenario that fails the checks cannot be submitted; each run's context, model, cost, and check result are viewable |
| FR-24 | Add reference answers with expert scores | Domain expert | Experts confirm the stored criteria reflect what they intended | Item is stored only when validation passes; failing items return the reasons |
| FR-25 | Review another expert's scenario against the review criteria | Domain expert | Walkthrough: an expert approves, rejects, and requests changes on sample scenarios using the criteria | Reviewer is never the author; every criterion is answered before a decision; unapproved scenarios are never served to explorers; a rejected scenario is retired and cannot be reopened |
| FR-26 | Play-test the draft game before publication | Domain expert | Walkthrough: the author is invited, play-tests a draft game, and reports findings | Author is notified when the draft game is built; play-test sessions are excluded from every explorer aggregate; display findings return the scenario to presentation, content findings return it to the author and to review |
| FR-27 | Revalidate a published scenario on request | Domain expert | Experts revalidate a sample of published scenarios on request | A domain expert or content administrator can send a published scenario back to the review queue; the scenario stays published and playable meanwhile; the result is recorded; outdated scenarios are flagged for replacement |
| FR-28 | Report disagreements between AI and expert grading | Domain expert | Experts confirm the disagreement list helps them refine grading criteria | Disagreement list matches recomputation over the reference set |
| FR-29 | Rate responses and scenarios blind | Domain expert | Experts confirm they cannot see AI scores or other experts' ratings while rating | Blind-rating records exist per expert; inter-expert agreement is computable |
| FR-30 | Create and manage own occupations | Content administrator | Walkthrough: a content administrator takes their occupation from draft to published to retired | State transitions follow the defined lifecycle; publication requires completed review; actions on other occupations are refused; a domain that still holds occupations cannot be deleted |
| FR-31 | Import O\*NET and ESCO reference data | Content administrator | A content administrator imports a sample and adjusts it | Imported records resolve against source identifiers; unresolved records are listed; domain experts are notified to derive competencies once the import completes |
| FR-32 | Define the scenario review criteria | Content administrator | Domain experts confirm the criteria are clear enough to apply | Reviews cannot start until criteria exist for the occupation; each review records an answer per criterion |
| FR-33 | Open one active scenario per task | Content administrator | Walkthrough: a content administrator opens a scenario and the author is notified | A second active scenario for the same task is refused; retired scenarios, including rejected ones, do not count |
| FR-34 | Assign a domain expert as reviewer, with a deadline, and reassign overdue reviews | Content administrator | Walkthrough: a content administrator assigns a domain expert to review a scenario and reassigns an overdue review | Assigning the author is refused; the domain expert is notified; the deadline appears in the review queue; the reviewer is reminded before the deadline; once it passes, the content administrator is notified and can reassign the review with a new deadline |
| FR-35 | Choose the scenario presentation with AI: task types from the domain expert's allowed set, characters, and scenes | Content administrator | Walkthrough: a content administrator gamifies an approved scenario | Task types outside the domain expert's allowed set are refused; content text is read-only in this step |
| FR-36 | Maintain a bias-checked asset library; AI generates missing assets | Content administrator | Reviewers judge sampled assets, including AI-generated ones, free of stereotyping | Every asset carries its source and bias-check result; an AI-generated asset enters the library only after its bias check passes |
| FR-37 | Publish a scenario after review and play-test | Content administrator | Walkthrough: a content administrator publishes a ready scenario with an effective date and release note | Publish is disabled unless the status is ready |
| FR-38 | Delete a published scenario by retiring it | Content administrator | Walkthrough: a content administrator replaces an outdated scenario | Deleting retires the scenario and keeps its play history; the task's scenario slot is freed; retired scenarios are never served to explorers |
| FR-39 | Monitor own occupations: statistics and coverage | Content administrator | A content administrator spots a weak or outdated scenario from the dashboard | Figures match stored records; ratings follow the suppression threshold; coverage matches stored metadata |
| FR-40 | Assign and reassign one content administrator and domain experts to each occupation | System administrator | Walkthrough: a system administrator assigns staff to an occupation and moves it to another content administrator | Every occupation carries exactly one content administrator and at least one domain expert once assigned; reassigning an occupation moves its pending work to the new content administrator |
| FR-41 | Manage all user accounts, roles, and role-based access | System administrator | Walkthrough: a system administrator views the activity log of an explorer and a staff member, then disables and deletes an account | Staff sign in on the shared login screen and see only the work for their assigned occupations; wrong-role access to admin screens is refused; disabled accounts cannot sign in; deleted accounts follow NFR-05; staff-authored records are kept |
| FR-42 | Configure the generation model and the three judge models separately | System administrator | A system administrator changes a provider through the configuration screen | The three judges come from three different model families, none the same as the generation model's; configuration rejects any other combination |
| FR-43 | Monitor usage, cost, and errors, and re-run failed AI jobs | System administrator | A system administrator uses the monitoring screen to spot cost or error spikes | Metrics consistent with generated load; alerts raised when a cost threshold is crossed; failed generation and grading runs listed with cause and can be re-run |

: Functional requirements with business and technical verification.

| ID | Non-functional requirement | Category | Business verification | Technical verification |
|---|---|---|---|---|
| NFR-01 | Narration of a turn that needs AI within 5 s (95th percentile), from submission to the narrated lines; progress shown after 2 s | Performance | Usability session: explorers find the wait for characters' replies acceptable and see progress feedback | Latency from turn submission to narrated lines measured over at least 200 sampled turns that need AI |
| NFR-02 | Grading of a closed segment within 8 s (95th percentile), from segment close to its judgement; grading never blocks play | Performance | Usability session: explorers find the wait for the shift summary acceptable | Latency from segment close to judgement measured over at least 200 sampled segments |
| NFR-03 | Progress survives interruption | Reliability | Acceptance test: an explorer closes the browser mid-scenario, returns, and continues | Forced-interruption tests resume at the recorded position |
| NFR-04 | Failover to another model when a model fails; no progress lost and user notified within 10 s when no model is available | Reliability | Explorers receive a clear message and find their progress intact | Fault injection against the provider interface: a failed model is replaced by another available model in the same role, and zero progress-record loss across injected failures |
| NFR-05 | Minimal, encrypted, deletable personal data; only de-identified answers sent to AI providers | Security and privacy | Data-protection review against applicable regulation; walkthrough of an account deletion | Data inventory review; encryption check; account deletion removes records; AI requests contain no name, e-mail, or account ID; providers are configured with no training on submitted data and no retention |
| NFR-06 | Suppress aggregates below a minimum population | Security and privacy | Privacy review confirms small-population figures are withheld and the reason is stated | Aggregates below threshold are withheld |
| NFR-07 | Disclose AI generation and AI assessment | Transparency | Pilot users can state that scenarios and assessments are machine-produced | Disclosure present at the point of use in every relevant screen |
| NFR-08 | Vietnamese-language interface and content | Usability | Native speakers review the interface and content for completeness and accuracy | Every screen and all content render in Vietnamese with no missing text |
| NFR-09 | At least 80% of readers state the task objective correctly | Usability | Comprehension check with a minimum of 20 representative readers | Validator confirms every scenario states an explicit objective in its context |
| NFR-10 | New occupations need no code change | Maintainability | A content administrator publishes a new occupation through the authoring interface alone | No code change or redeployment is recorded for the new occupation |
| NFR-11 | Session cost stays within the configured ceiling | Cost | System administrator reviews cost against the agreed budget | Cost telemetry aggregated per session and compared against the configured ceiling |
| NFR-12 | Model provider replaceable without content changes | Portability | Domain experts confirm scenario quality is unchanged after a provider switch | Provider substitution test with unchanged content; regression suite passes |
| NFR-13 | Works in a mobile browser on a slow connection | Compatibility | Explorers complete a scenario on their own phone | Test on reference devices and a throttled network profile agreed for testing |
| NFR-14 | AI grading validated against expert judgment | Fairness | Domain experts accept the agreement report for their occupation | Quadratic weighted kappa per difficulty stratum recomputed whenever a judge model changes |
| NFR-15 | Published scenarios match approved content; AI content during play stays within expert-set limits | Accuracy | Reviewers confirm sampled published scenarios and sampled follow-ups and feedback stay within the approved content | Automated comparison between approved and published content shows no difference; every follow-up shown passed the output check or is the expert's default follow-up; every feedback note shown passed the output check |
| NFR-16 | Scenario status changes logged; published content immutable | Auditability | A content administrator traces who approved and published a scenario | Lifecycle log complete for every scenario; write attempts on published content are refused |
| NFR-17 | Passwords hashed, all traffic encrypted, idle sessions expire, AI prompts protected against injection | Security and privacy | Security review of sign-in, session handling, and AI prompts | Stored passwords are salted hashes; plain-HTTP requests are redirected or refused; sessions end after the configured idle time; explorer answers reach the AI as separated data whose instructions are ignored; an injection test set in the regression suite never changes a score |
| NFR-18 | Explorer service available within the agreed operating target | Availability | A system administrator reviews monthly availability against the agreed target | Uptime monitoring records availability; planned maintenance is announced in advance |
| NFR-19 | Explorer screens meet WCAG 2.1 level AA | Accessibility | Users with assistive technology complete a scenario | Automated and manual accessibility audit against WCAG 2.1 AA |

: Non-functional requirements with business and technical verification.

| ID | Data requirement | Source | Business verification | Technical verification |
|---|---|---|---|---|
| DR-01 | Occupational reference data (occupations, tasks, skills) | O\*NET and ESCO, imported by the content administrator and adapted for Vietnamese practice by domain experts | Domain experts review the adaptation for Vietnamese practice | Imported records resolve against source identifiers |
| DR-02 | Competency taxonomy with observable indicators | Derived from DR-01 under expert adaptation | Domain experts review definitions and indicators | Every rubric criterion resolves to a taxonomy entry |
| DR-03 | Similarity between pairs of occupations, from which each explorer's adjacency is computed | Computed from DR-01/DR-02 | Domain experts review computed similarity for plausibility | Similarity values are reproducible from DR-01/DR-02, and an explorer's adjacency is recomputed from the keywords they hold |
| DR-04 | Scenario content: context, activities, option scores, rubric, hints, random events, side quests | Author domain expert with AI assistance | Reviewer sign-off recorded before presentation | Context schema validation; automatic checks pass before submission |
| DR-05 | Generated scenarios with provenance | System | A content administrator traces any served scenario back to its context and model | Every served scenario carries resolvable provenance |
| DR-06 | User progress: enrolled levels, competence credit capped per scenario, side-quest points, play history, end-of-scenario feedback, awards | System | Explorers confirm their progress and awards are shown correctly | Progress reconstructs from stored records; replaying a scenario never adds credit beyond the cap |
| DR-07 | Assessment records: each judge's answers with quotations, the combined level per sub-item and segment, counterproductive flags, the provenance of every model call, hint use, and explorer content flags | System and AI judges, with flags from explorers | Domain experts audit a sample of assessment records and review flagged content | Records complete for every graded segment; every combined level traces to the judges' answers and quotations; every model call stores its provenance; every flag reaches a domain expert of that occupation |
| DR-08 | Five-attribute occupation ratings (project-defined) | Explorers | Acceptance test of the rating flow after full completion | Ratings exist only for fully completed occupations |
| DR-09 | Expert reference set stratified by difficulty | Domain experts | Inter-expert agreement recorded for the reference set | Set covers the defined difficulty strata; every item passed validation |
| DR-10 | Operational telemetry | System | A system administrator answers cost and error questions from the telemetry | Telemetry present and queryable |
| DR-11 | Play-test session flag | System | Staff confirm dashboards are unchanged after play-testing | Play-test sessions are absent from explorer-facing aggregates |
| DR-12 | Quiz answers, RIASEC profile with social index, and the fixed portrait texts (one per RIASEC type) | Explorers; portrait texts written in advance by the project team | Pilot users judge the portrait texts relevant and not misleading | Profile recalculates from stored answers; every RIASEC type has a portrait text; retaking the quiz replaces the profile and portrait |
| DR-13 | Scenario lifecycle record, including author and reviewer assignments with review deadlines, review decisions, comments, and revalidation results | System, from staff actions | A content administrator reconstructs a scenario's history | Every transition in SM-01 is logged; every assignment, reassignment, review, and revalidation result is stored with actor and time; at most one active scenario per task |
| DR-14 | Presentation data and asset library | Content administrator with AI | Reviewers check sampled assets for stereotyping | Every presented asset resolves to a library entry with a bias-check result |
| DR-15 | Occupation catalogue (domains and occupations) and occupation profiles (level descriptions, future roles, downsides) | Content administrator (catalogue) and domain experts (profiles) | A content administrator reviews the catalogue; domain experts review their occupation's profile for completeness | Every published occupation has all required fields and a description for every level; every profile field records the domain expert who wrote it |
| DR-16 | User accounts, linked Google identities, roles, assignments, and activity log | System administrator; activity log from the system | A system administrator confirms each occupation's staff and reviews an account's activity | Exactly one content administrator and at least one domain expert per occupation; a Google identity links to one account only; every account action is logged |
| DR-17 | Platform settings | System administrator | A system administrator reviews settings against policy | Every change is versioned with actor and time |
| DR-18 | App feedback records | Explorers | A system administrator reviews recent feedback | Each record holds text, time, app version, and handling status |
| DR-19 | Scenario review criteria | Content administrator | Domain experts confirm the criteria match how they review | Criteria are versioned; each review links to the version it used |

: Data requirements with source, business verification, and technical verification.

Scenario lifecycle transitions (Section 5.1.3).

| From | To | Trigger and actor | Requirement |
|---|---|---|---|
| (start) | Draft | Open scenario: the content administrator opens a scenario for a task, and the author is notified. A second active scenario for the same task is refused. | FR-33 |
| Draft | Draft | Generate content, edit content, or submit with failing checks: the author writes the context and generates scenario content with AI, each run kept with its context, model, cost, and check result; a submission that fails the automatic checks leaves the scenario in Draft. | FR-22, FR-23 |
| Draft | Submitted | Submit: the author submits the scenario after the automatic checks pass; the reviewer assigned with a deadline when the scenario was opened is notified. | FR-23, FR-34 |
| Submitted | In Review | Reviewer opens scenario: the assigned reviewer, a domain expert other than the author, opens the scenario from the review queue. | FR-25, FR-34 |
| In Review | Draft | Request changes: the reviewer returns the scenario to its author. | FR-25 |
| In Review | Approved | Approve: the reviewer approves after answering every review criterion. | FR-25, FR-32 |
| In Review | Retired | Reject: the reviewer rejects the scenario, which is retired and cannot be reopened. | FR-25 |
| Approved | In Playtest | Build draft game: the content administrator designs the presentation without changing the content, the draft game is built, and the author is invited to play-test it. | FR-26, FR-35 |
| In Playtest | Approved | Report display issue: the author finds a presentation problem, and the scenario returns to presentation. | FR-26 |
| In Playtest | Draft | Report content issue: the author finds a content problem, and the scenario returns to its author and then to review. | FR-26 |
| In Playtest | Ready | Pass play-test: the author confirms the draft game. Play-test sessions are excluded from explorer data. | FR-26, DR-11 |
| Ready | Published | Publish: the content administrator publishes the scenario with an effective date and a release note. Publishing is disabled in every other state. | FR-37 |
| Published | Published | Revalidate, still accurate: a domain expert checks the scenario, on the content administrator's request or after flagged content; it stays published and playable meanwhile, and the result is recorded. | FR-27 |
| Published | Retired | Delete: the content administrator deletes the scenario, which is retired whether or not explorers have played it; its play history is kept and the task's scenario slot is freed. | FR-38 |

: Transitions of the scenario lifecycle (SM-01).

Architecture details (Section 5.3.1).

The in-flight figure follows from Little's law: 85 calls per second, each lasting three to eight seconds. Two sizing assumptions are tested by the load tests of Chapter 7: if one single-vCPU API replica serves about 300 light requests per second, Stage 4 needs four replicas, six with headroom across two zones (Chapter 7 measured 2,000 to 3,000 small reads per second on one process of a laptop, an upper bound, and not a mix of play and reading); if one worker holds 50 calls in flight, it needs six to fourteen workers (not yet measured, because the model is a stand-in in the load test).

The architecture scales for seven reasons. Processing tiers are stateless, so capacity grows by adding replicas. Fast and slow work are separated: a request stores and acknowledges in about 0.2 s, and slow work waits in a queue, so a class of forty starting together lengthens the queue rather than overloading the API. The binding constraint, the model tier, is isolated and limited on its own. Published content is immutable and therefore almost entirely served from cache. Reads for statistics are separated from writes by a replica. Load is shed by priority rather than by failure: under pressure, live grading and narration go first, feedback notes wait a little longer for the summary screen, and authoring work waits for quiet hours. And no transaction spans services, so growth never requires distributed coordination. Canon content is approved once and served verbatim from releases, so run-time model calls are limited to narration, follow-ups, feedback notes, and grading; the cost per playthrough is estimated in Section 5.2.3.

Reliability and operations. Availability of 99.5% a month is proposed for Stages 1 and 2 and 99.9% once two zones run (NFR-18). The write-ahead log is archived continuously and backups taken nightly, both copied to a second region in Vietnam, for a proposed recovery point of five minutes and recovery time of one hour. Deployments roll replica by replica behind health checks, with backward-compatible migrations so old and new versions run side by side. Monitoring tracks queue length, 95th-percentile latency per provider, cost per session, and error rates, alerting at the thresholds of NFR-01, NFR-02, and NFR-11. A web application firewall and TLS guard the entry, secrets are held in a secret manager, and the egress proxy admits only allowlisted model endpoints.

Prototype and the turn of a shift. Within the turn of a shift, the prototype differs from the steps of Section 5.3.1: it waits for the server's reply instead of showing a provisional state; it stores each judge's levels and the flags with their quotations, but not every answer; it marks the whole grading block as not available when any segment fails, although its interface returns the state of each segment; it sends a delay notice after four seconds of work on an AI step instead of a status line at two, and the checker's limit of twenty seconds can exceed the ten seconds of NFR-04; and a turn job lost before a worker takes it is not recovered, since resending the turn returns the same acknowledgement and the resume request accepts only a paused run.

Modules and tables (Section 5.3.4).

| Module | Processes | Writes tables of | Routes |
|---|---|---|---|
| AuthModule | API | Group A except assignment, through the one account store | 7 |
| UserModule | API | Assignment of staff to occupations (`ASSIGNED_TO`) | 10 |
| CatalogueModule | API | Groups B and G (occupations, soft skills, tiers, NPC cards, outfits), loaded by a data-loading command | 6 |
| ImportModule | Worker, API | O\*NET and ESCO import, `KEYWORD` | 4 |
| ScenarioModule | Worker, API | Groups D and E, expert interviews, generation runs | 16 |
| LifecycleModule | Shared | `LIFECYCLE_LOG`; the SM-01 state machine | 0 |
| ReviewModule | API | Review criteria, reviews, revalidation | 10 |
| PublishingModule | Worker, API | Assets, presentation, builds, play-test findings, releases | 12 |
| CareerModule | API | Groups H and I | 9 |
| LifeModule | API | Group K and side quests | 6 |
| PlayModule | Worker, API | Runs and run events (group J) | 11 |
| AssessmentModule | Worker | Assessments, judge results, and the feedback notes of the data model | 0 |
| QualityModule | Worker, API | Content flags, blind ratings, regrading | 6 |
| AiModule | API | Prompts, models, jobs, model calls (group L) | 2 |
| FeedbackModule | API | Occupation ratings, app feedback | 4 |
| MonitoringModule | API | None; reads usage, cost, and errors | 3 |
| CoreModule | Global, shared | Activity log, platform settings | 0 |
| NotificationModule | Global, worker, API | Notifications; the event stream | 3 |
| GameCoreModule | Global, shared | None; a snapshot of reference tables built once at start-up for *game-core*, which never reads the database | 0 |

: NestJS modules, the processes that run them, the tables they write, and their routes.

Design points still open (Section 5.3.4).

Drawing the module classes and the entity–relationship diagram from the game design research exposed places where the requirements of Chapter 4 and the diagrams of Section 5.3.3 still describe the earlier design. This report does not change them; each waits for a decision of the team and is recorded in the project's list of open issues (items A28 and A29).

- Requirements: FR-22 and FR-35 (the expert chooses answer formats and the engine derives hints and outfits), DR-04 (scenario content still described as activities rather than the nodes of a shift), FR-33 (one scenario per task; the research allows several scenarios for one task), and DR-12 (a portrait text per RIASEC type, which the research dropped).
- Sequence diagrams: three messages have no method because the design behind them changed — "Pick ending by score" in SD-02, "Pick portrait for top type" in SD-03, and "Get situation options" in SD-05, replaced by the expert interview — and "Use default follow-up" in SD-01 contradicts the rule that no step is replaced by a non-AI path (D-92); in SD-10 the resumption of a paused run takes its place. In SD-11 the eligibility shown when the rating form opens has no method of its own and is checked only when the rating is sent, and in SD-12 "Re-run failed job" and "Cost alert" have no route or method yet, so the re-run it shows is a design without an interface.
- SD-01 and SD-10: both enter through `ShiftRunController.takeTurn`, because the module design keeps one play route in which one scene is one shift. SD-10, the shift flow, is the design; SD-01, the earlier activity flow with its follow-up question, is kept in Appendix 2 as history, together with SD-02.
- Naming: the AI classes follow the design (`ModelGatewayService`, `ModelProvider`) and differ from the prototype code (`ModelGateway`, `ProviderAdapter`).
- Lifecycle log: `LIFECYCLE_LOG` is written for scenarios, level packs, occupations, and NPC chapters, but SM-01 defines transitions only for scenarios.

Entries awaiting a decision (Section 5.3.5).

Entries still waiting for a decision. Some entities are drawn from research that is still marked as a draft or as to be decided: `DEPARTMENT`, the outfit entities, `CHECK_QUESTION`, `CONDUCT_FLAG`, `SKILL_TIER` and its tier names, `ACHIEVEMENT`, `DISTRESS_TERM`, `CAREER_HABIT`, `LIFE_MILESTONE`, and `SCENARIO.outcomes`. Prices of shop items, the amount of health recovered, and the cost of replaying a scenario have no figure yet, so tests check the relations between them, not their values. The turn identifier with which the explorer application makes a repeated submission safe (SD-10) has no attribute of `RUN_EVENT` yet; the prototype keeps it in the player-input event. Two readings of the diagram also need confirming: the `(min,max)` labels count the partners of the neighbouring entity in 13 relationships and the entity itself in the rest, and some lookup tables are drawn as having at least one row on the other side. They are items A28 and A29 of the open issues. The prototype's database does not follow this diagram yet, so migrating from it is part of the implementation (Chapter 6).

Occupation suggestions (Section 5.3.5).

Occupation suggestions in the profile use three measures, none shown to the explorer as a number (D-111, D-112). Similarity between occupations, Sim, is a weighted mean of normalised O\*NET similarities in interests, knowledge, skills, and work styles, weighted 2:2:1:1; against O\*NET's own list of related occupations, 43.9% of its ten nearest occupations are listed there, against 1.3% at random, which checks the measure on occupations, not on any explorer. The correlation r between the explorer's RIASEC profile and an occupation's selects occupations the explorer may like; the correlation S between the soft skills the explorer has shown and those an occupation requires, read from the buffed ledger (D-141), selects occupations the explorer does well at. Each of three boxes shows up to three occupations with a one-line reason drawn from that evidence.

Judge strength and reliability (Section 5.2.3).

Strength of the judge relative to the generator. The judge does not need to be stronger than the generator, because it scores text written by a person, not text the generator wrote. It does need enough capacity: on German clinical-reasoning transcripts, a small model agreed poorly with human raters (intraclass correlation below 0.20) and a larger one moderately (0.41 to 0.57), against 0.45 between the two human raters [124]. Whether a larger tier, or a reasoning model, is worth its cost for this task is not settled by published evidence, so each judge family is tested at three tiers and the cheapest tier that is not clearly worse than the top tier is chosen.

Reliability of a language-model judge. Published evidence supports a conditional answer, not reliability by default, and none of it concerns Vietnamese or role-play. A synthesis of 65 studies of essay scoring found agreement between language models and human raters to vary widely and to depend on context [101]. Untrained general models fall well short of dedicated scorers: on the ASAP essays, ChatGPT and Llama reached an average quadratic weighted kappa of 0.313 and 0.297, against 0.817 for a supervised system [125]. Agreement comes close to human level only under conditions: GPT-4 given a few scored examples reached a kappa of 0.70 on short answers in school subjects, against 0.75 between humans [102], and approached dedicated scoring systems on CEFR essays once calibration examples were supplied [103]. Three weaknesses recur. Scorers handle fully correct and fully incorrect answers well and degrade on partially correct ones, where human agreement stays stable [126]. Without a reference answer, judges agree with experts mainly on questions they can answer themselves [127], and a model's accuracy as a judge closely follows its accuracy at solving the same problems [60]; JobQuest has no reference answers, so the judge must know IT work, and the level descriptions of the rubric must carry the domain knowledge. And consistency is not validity: GPT-4's repeated ratings agreed with each other at an intraclass correlation of 0.94 to 0.99 [105], which says nothing about agreement with people. The design answers each weakness: a strong model and an explicit rubric from the start, scored examples later from expert rulings, a panel whose disagreements send partially correct cases to the expert, and level descriptions written by the expert. The project then measures reliability on its own task instead of assuming it (RP-2), against the criteria of Williamson, Xi and Breyer [71]: quadratic weighted kappa of at least 0.70, a standardised mean difference of at most 0.15, and agreement at most 0.10 below that between experts. The data, raters, measures, and thresholds are fixed in Section 7.3.

Items awaiting game design. The scale is fixed: each sub-item is at level 0, 1, or 2, computed by code from the judges' answers, with counterproductive flags recorded separately and sub-items without an occasion left out (D-116). Four items are still open: the cap of each soft-skill group in a scenario, without which no score is computed (A30); the factor by which a hint lowers the weight of a response; the option profiles by which closed choices are scored; and the list of required facts in a seed, needed to measure fact preservation (NFR-15). Agreement with experts can be computed on the levels without them.

Provisional grading rules in the code (Section 5.3.6). The present code also applies provisional rules that wait for the team: a sub-item is not assessed when at least half of the judges say so; a counterproductive flag is kept when a majority of judges raise it; and four heavy flags, when the panel raises them, force to level 0 the sub-items of the segment to which they apply.

Components (Section 5.3.1).

| Component | NestJS modules |
|---|---|
| Game core | `GameCoreModule`, with the *game-core* package |
| Identity and access | `AuthModule`, `UserModule` |
| Exploration | `CareerModule`, `LifeModule`, `PlayModule` |
| Assessment | `AssessmentModule`, `QualityModule` |
| Content lifecycle | `CatalogueModule`, `ScenarioModule`, `LifecycleModule`, `ReviewModule`, `PublishingModule` |
| Reference-data import | `ImportModule` |
| AI orchestration and model gateway | `AiModule` |
| Analytics and operations | `QualityModule`, `FeedbackModule`, `MonitoringModule`, `CoreModule` |
| Notification and scheduler | `NotificationModule`, with the scheduled jobs of the modules above |

: Components of Section 5.3.1 and the NestJS modules that realise them.


Explorer application. The occupation map, levels, the shift player with its workspace, tools, conversations, and hints, the review and summary of a shift, the personal record, ratings, and feedback (FR-03 to FR-20). It can run *game-core* for the provisional state of a turn, which the prototype uses only in its demonstration mode, and receives narration and grading results through a server-sent event stream. Prototype: the screens, the 2D map, the shift player, and the event stream exist; the 3D map does not, and a turn that never reached the server is not kept in the browser.

Staff application. The thirty-three staff use cases: the AI-1 interview through which a domain expert gives the knowledge a seed needs, review, test playthroughs, reliability, and blind rating for domain experts; seed drafting with AI-2, catalogue, presentation, publication, and statistics for content administrators; accounts, model configuration, monitoring, and feedback for system administrators. It shares the sign-in screen and origin with the explorer application (FR-41) but is a separate download. Prototype: the content administrator's and domain expert's screens up to the assembled draft exist; play-test, publication, import, monitoring, and the system administrator's screens do not.

Game core. A library with no framework, network, or storage dependency: the engine folding run events into state, the clock and nodes of a shift, scoring of closed choices against expert keys, credit with its cap, unlocking and adjacency offers, content schemas, and the rule checks on model output of Section 5.3.6, from the narrator's rules R1 to R4 to the verification of quotations and the computation of levels from yes-or-no answers. It runs unchanged in browser and server. Prototype: present, with the shift engine; the keyword grader of the earlier activity flow remains only on that flow's path.

Identity and access. Accounts, sign-in and recovery, sessions, occupation-scoped roles, disabling, deletion, and the activity log (FR-01, FR-02, FR-40, FR-41); every module asks it whether an actor may act on an occupation. Prototype: registration, sign-in by password and Google, password reset, rotating refresh tokens with an idle limit of 120 minutes, four roles, and occupation assignment for staff exist; refresh-token reuse detection, sign-in rate limiting, and multi-factor sign-in do not.

Exploration. Everything outside the assessment itself: orientation, catalogue and profiles, enrolment, runs and their events, credit, unlocking, adjacency offers, side quests, ratings, records, and feedback (FR-03 to FR-09, FR-15 to FR-20). It validates turns with *game-core* and appends them to the run's event log; a turn that closes a segment records its grading request in the same transaction. Prototype: present; shift runs are submitted turn by turn, while the earlier activity flow still submits a run at the end.

Assessment. Turns the segments of a shift into levels, flags, quoted evidence, and guidance (FR-11, FR-14). Closed choices are scored by *game-core* from the expert's keys; each segment is graded by the judge panel as soon as it closes (AI-5), and the result is written back as an event; at the end of the shift the summary shows result, evidence, and guidance as the three separate parts of FR-14. It also routes explorers' flags of wrong content to the occupation's domain experts. Prototype: segment grading by three judges runs in the worker and the summary shows levels and flags; scores of soft-skill groups are not computed, because the caps per shift are not set (A30).

Content lifecycle. Occupations, knowledge, scenarios and drafts, generation history, review criteria, assignments and decisions, presentation, assets, and publication (FR-21 to FR-38). It is the only writer of content, implements the state machine SM-01, writes each transition with its log entry in one transaction, and publishes immutable, versioned releases. It uses AI orchestration for generation, validation, presentation, and missing assets; the scheduler for deadlines and annual revalidation; and the importer for O\*NET and ESCO, whose interest codes also drive orientation matching (FR-03). A domain expert or content administrator can send a published scenario back for revalidation while it stays playable (FR-27). Prototype: the lifecycle module with the transitions of SM-01 and their log, review, generation, and the building of drafts exist; publication does not, and explorers' content is still loaded by a seed script.

AI orchestration. Runs every model use of the five AI components of Section 5.2.3 as a job: the expert interview (AI-1) and seed drafting (AI-2) at authoring time, with presentation design and missing assets (FR-35, FR-36); test playthroughs (AI-3); narration and the checker's answers during play (AI-4, FR-12); and grading of each segment by a panel of three judges (AI-5, FR-11). The Get-to-know-me quiz uses no AI (FR-04). Per job it loads the pinned content version, removes identifying details from explorer text, checks the budget of the shift, calls the model port, applies *game-core*'s rule checks, and records model, prompt version, cost, and latency. There is no scripted substitute for a model's output: a job that cannot complete is retried or waits, and a session pauses until it can. It checks at start-up that no judge shares the narrator's family or another judge's, and disables the panel otherwise. Prototype: a worker process with the queues for shift turns, grading, generation, and email; the narrator, the checker, and the judges are connected.

Model gateway. One adapter per provider and a registry recording each model's role — text generation, assessment, image generation (FR-36) — with its family; configuration is refused when the narrator and a judge, or two judges, share a family (FR-42, DC-01). It applies timeouts, retries, and a circuit breaker, and in the design per-provider concurrency limits. Adapters are written by the project over the OpenAI-compatible format, with native adapters where that format falls short (Section 5.2.3). Prototype: adapters for the narrator's provider, its failover, and OpenRouter, with failover, a circuit breaker, and a record of costs.

Analytics. Everything shown only in aggregate: ratings and statistics above the population threshold, play-tests excluded (FR-19, FR-39, NFR-06, DR-11); coverage; agreement by difficulty stratum and the disagreement list (FR-28, NFR-14); and blind ratings (FR-29). Occupation ratings are re-aggregated in the transaction that stores each rating (FR-19); heavier statistics refresh periodically, later from a replica. It never returns an individual's record. Prototype: occupation ratings, with averages withheld below a threshold, and personal summaries.

Operations. Telemetry of usage, cost, latency, and errors (DR-10); failed jobs and re-runs (FR-43); versioned settings, including the cost ceiling (DR-17); and feedback review (FR-20). Prototype: the cost ledger and the record of every AI call exist; the monitoring screens do not.

Notification, scheduler, and import. Notification sends email and in-app notices: reset links, review assignments, reminders, play-test invitations. The scheduler runs recurring jobs: review reminders and overdue notices (FR-34), annual revalidation (BR-15), retention, refreshing statistics, and the reconciliation that re-queues any narration or scoring request left without a result. The importer loads O\*NET and ESCO and lists unresolved records (FR-31). Prototype: the email queue, the event stream, and reminder jobs exist; the reconciliation and the importer do not.

Data stores. The operational database is the system of record: relational tables for accounts, assignments, runs, events, evidence, reviews, ratings, and logs, and documents for content. The queue store holds jobs, rate limits, budget counters, and the publish–subscribe channel feeding event streams — nothing that cannot be rebuilt from the database. The object store holds assets and exports. Prototype: the database, with 72 tables in the Prisma schema, which does not yet follow the data model of Section 5.3.5; Redis; and S3-compatible storage.

Interface principles and screens (Section 5.3.8).

| Principle | Source | Consequence for the interface |
|---|---|---|
| All text in Vietnamese, with no language selection | NFR-08, D-96 | Interface strings are written directly in Vietnamese; there is no translation layer to leave a screen half-translated |
| Usable on a phone over a slow connection | NFR-13, DC-05 | Layouts are designed from the narrow width up; the 3D map and its libraries load only when the 3D view opens; a budget of 200 KB for the first interactive screen (Section 5.2.1) |
| Accessible without a pointer or a canvas | NFR-19 | Every planet of the Galaxy Map is also a focusable, named element in an SVG view that can be chosen at any time and is used automatically when WebGL is missing, when reduced motion is requested, or on low-memory devices |
| Result, feedback, and guidance are three separate things | FR-14 | The summary screen shows them in separate blocks, never as one score with a comment |
| Waiting is never silent | NFR-01, NFR-02, NFR-04 | The answer screen shows "saved, assessing" at once, then progress after two seconds; when no model is available it says so and keeps the run |
| Machine-produced content is labelled | NFR-07 | A disclosure appears at the point of use wherever a narration, a follow-up, or an assessment is shown |
| Small populations are not shown | NFR-06 | Aggregated ratings show the reason they are withheld instead of a figure |
| Content shown is content the expert approved | NFR-15, SM-01 | The play screens show canon verbatim from the approved content, and characters' lines only after the rule checks; there is no free-text field through which the explorer can change a scenario |

: Design principles of the interface and their sources.

| Screen | Route | Requirements |
|---|---|---|
| Welcome, sign in, register, forgot and reset password | `/welcome`, `/sign-in`, `/register`, `/forgot-password`, `/reset-password` | FR-01 |
| Galaxy Map (home) | `/galaxy`, `/home` | FR-05 |
| Get-to-know-me quiz and its result | `/quiz`, `/quiz/result` | FR-03, FR-04 |
| Occupation profile and level selection | `/occupations/:code`, `/occupations/:code/levels` | FR-05, FR-06, FR-08, FR-17 |
| Island map and onboarding of a scenario | `/islands/:enrolmentId`, `/islands/:enrolmentId/onboard` | FR-08, FR-09, FR-16 |
| Play | `/play/:runId` | FR-10 to FR-13, FR-15 |
| Reflection and summary | `/play/:runId/reflect`, `/play/:runId/summary` | FR-14, FR-15 |
| Profile | `/profile` | FR-18 |
| Rate occupation | `/occupations/:code/rate` | FR-19 |
| App feedback | `/feedback` | FR-20 |
| Account settings | `/settings` | FR-02 |

: Screens of the explorer application.

| Screen | Route (under `/staff`) | Requirements |
|---|---|---|
| Catalogue of occupations; reference-data import | `catalogue`, `catalogue/imports/:importId?` | FR-30, FR-31 |
| Scenarios of an occupation; review criteria | `occupations/:occupationId/scenarios`, `.../review-criteria` | FR-32, FR-33, FR-34 |
| Author a scenario: context, generation, reference answers | `scenarios/:scenarioId/author` | FR-22, FR-23, FR-24 |
| Review a scenario | `scenarios/:scenarioId/review` | FR-25 |
| Gamify: choose presentation, characters, scenes | `scenarios/:scenarioId/gamify` | FR-35 |
| Asset library | `assets` | FR-36 |
| Publish | `scenarios/:scenarioId/publish` | FR-37 |
| System prompts of an occupation | `occupations/:occupationId/prompts` | FR-23 |
| Monitor an occupation | `occupations/:occupationId/monitor` | FR-39 |
| Settings | `settings` | — |

: Screens of the staff application.

Third parties (Section 5.3.10).

| Third party | Purpose | What it receives | Where | Personal data |
|---|---|---|---|---|
| Content delivery network | Serve both applications and published releases | Static bundles and releases | Edge locations, including abroad | None |
| Google Identity | Optional sign-in | An identity token, only when the user chooses Google | Abroad | Yes, by the user's choice |
| E-mail provider | Password resets and notices | Address and message | To be chosen with a host in Vietnam | Yes |
| Narrator provider (Alibaba Cloud), called directly | Narration and drafting of seeds | The filtered view of the scene and de-identified explorer text; for drafting, de-identified excerpts of the author's input | Abroad | Not by design; residual risk in free text; treated as a transfer |
| OpenRouter, routing to one endpoint per judge family (Anthropic, OpenAI, Google) with zero retention requested, and to Alibaba Cloud as the narrator's first failover | Checks and grading; narration on failover | The questions and the segment of the run, or the filtered view of the scene, with de-identified explorer text | Abroad | Not by design; residual risk in free text; treated as a transfer; metadata kept by OpenRouter |
| O\*NET, ESCO | Reference data, imported | Nothing; data flows in only | — | None |
| Second region of the cloud provider | Backups and recovery | Encrypted copies of the database and logs | Vietnam | Yes, encrypted |

: Third parties and the data they receive.

Limits of zero retention through OpenRouter (Section 5.3.10). These settings do not by themselves guarantee zero retention, for three reasons stated in OpenRouter's documentation [207]. First, the routing flag filters endpoints according to the account's privacy settings, which may admit endpoints with safety retention; for Google models on Vertex, a prompt flagged by the safety system may be kept for up to 90 days, though not used for training. Second, OpenRouter itself records metadata such as token counts and latency. Third, it declares exceptions for screening and legal preservation of flagged content.

Frameworks of career guidance (Section 2.4).

| Framework | Year | What it describes | Structure | Missing occupational information as a separate component |
|---|---|---|---|---|
| Taxonomy of career decision-making difficulties (CDDQ) [1] | 1996 | Difficulties arising before and during the decision | Ten categories in three clusters: lack of readiness, lack of information, inconsistent information | Yes: within the lack-of-information cluster, alongside information about the self, the process, and ways of obtaining information |
| Emotional and personality-related career decision-making difficulties (EPCD) [106] | 2008 | Emotional and personality-related difficulties | Three clusters: pessimistic views, anxiety, self-concept and identity | No |
| Career Indecision Profile [107] | 2013 | Sources of indecision, including personality | Four factors: neuroticism and negative affectivity, choice and commitment anxiety, lack of readiness, interpersonal conflicts | No separate component |
| Career Decision Self-Efficacy scale [108] | 1983 | Confidence in carrying out decision tasks | Five subscales: self-appraisal, occupational information, goal selection, planning, problem solving | Partly: confidence in gathering information, not the information that is lacking |
| Career Thoughts Inventory [109] | 1996 | Dysfunctional career thoughts | Three scales: decision-making confusion, commitment anxiety, external conflict | No |
| Career Decision Scale [110] | 1976 | Certainty and indecision | A certainty scale and an indecision scale | No separate component |

: Frameworks of career decision difficulty compared with the taxonomy of Gati, Krausz and Osipow.

# Appendix 4 — Traceability from requirements to design and implementation {++}

Each row follows one or more functional requirements through the activity diagram, the sequence diagram, the module of CL-00, the group of the data model (A to L, Section 5.3.5), and the API module (Section 5.3.7), and gives the implementation status of Chapter 6. A dash means that no dedicated diagram of that kind exists and the behaviour is shown inside another diagram. The test plan is organised by the same groups, so the test cases of a requirement are found in the groups of its data column (Appendix 5); the few requirements tested in another group are listed in the plan.

Traceability from requirements to use cases.

The traceability matrix below traces every requirement to the use case realising it, so that no requirement is left unrealised and no use case introduces behaviour the requirements do not specify. Use cases are listed by actor, in the order explorer, domain expert, content administrator, and system administrator, each followed by the use cases it includes or is extended by.

| Use case | Functional | Non-functional | Data |
|---|---|---|---|
| Register account | FR-01 | NFR-05, NFR-17 | DR-16 |
| Manage account | FR-02 | NFR-05 | DR-16 |
| Complete Get-to-know-me quiz | FR-03 | NFR-08 | DR-01, DR-12 |
| Build user portrait | FR-04 | NFR-05 | DR-12 |
| View career path | FR-17 | — | DR-15 |
| View personal record | FR-18 | NFR-05 | DR-06, DR-07 |
| Send app feedback | FR-20 | — | DR-18 |
| Explore occupations | FR-05, FR-06 | NFR-08, NFR-13, NFR-18, NFR-19 | DR-01, DR-15 |
| View occupation profile | FR-05 | NFR-06 | DR-08, DR-15 |
| Enter adjacent occupation | FR-07 | — | DR-02, DR-03, DR-06 |
| Choose scenario | FR-08 | — | DR-06 |
| View level description | FR-05 | — | DR-15 |
| Complete side quest | FR-16 | — | DR-04, DR-06 |
| Perform scenario | FR-09, FR-10, FR-14, FR-15 | NFR-03, NFR-04, NFR-07, NFR-11, NFR-13, NFR-15, NFR-19 | DR-04, DR-05, DR-06, DR-07 |
| View scenario context | FR-09 | NFR-09 | DR-04 |
| Resolve activity | FR-11, FR-12, FR-15 | NFR-02, NFR-05, NFR-07, NFR-14, NFR-17 | DR-07 |
| Get hint | FR-13 | — | DR-07 |
| Answer follow-up question | FR-12 | NFR-01, NFR-15, NFR-17 | DR-07 |
| Flag wrong content | FR-14 | — | DR-07 |
| Rate occupation | FR-19 | NFR-06 | DR-08 |
| Author scenario | FR-22 | NFR-10, NFR-16 | DR-04 |
| Generate scenario content | FR-23 | NFR-11, NFR-12 | DR-05, DR-10 |
| Build reference set | FR-24 | — | DR-09 |
| Review scenario | FR-25 | NFR-15, NFR-16 | DR-13 |
| Apply review criteria | FR-25 | — | DR-19 |
| Revalidate scenario | FR-27 | NFR-16 | DR-13 |
| Review flagged content | FR-14 | — | DR-07 |
| Play-test draft game | FR-26 | — | DR-11 |
| Check grading reliability | FR-28 | NFR-14 | DR-07, DR-09 |
| Submit blind ratings | FR-29 | — | DR-09 |
| Manage occupation profile | FR-21 | NFR-10, NFR-16 | DR-01, DR-02, DR-03, DR-15 |
| Manage occupation | FR-30 | NFR-10, NFR-16 | DR-13, DR-15 |
| Import reference data | FR-31 | — | DR-01 |
| Assign domain expert | FR-34 | — | DR-13, DR-16 |
| Reassign overdue review | FR-34 | — | DR-13 |
| Design scenario presentation | FR-35 | NFR-15 | DR-14 |
| Generate missing asset | FR-36 | — | DR-14 |
| Define review criteria | FR-32 | — | DR-19 |
| Open task scenario | FR-33 | — | DR-13 |
| Publish scenario | FR-37 | NFR-15, NFR-16 | DR-13 |
| Remove scenario | FR-38 | NFR-16 | DR-13 |
| Monitor occupation statistics | FR-39 | NFR-06 | DR-06, DR-08, DR-11 |
| Request revalidation | FR-27 | — | DR-13 |
| View coverage report | FR-39 | — | DR-04, DR-15 |
| Manage user accounts | FR-41 | NFR-17 | DR-16 |
| Assign occupation staff | FR-40 | — | DR-16 |
| Disable account | FR-41 | — | DR-16 |
| Delete account | FR-41 | NFR-05 | DR-16 |
| View activity log | FR-41 | — | DR-16 |
| Configure AI models | FR-42 | NFR-12, NFR-14 | DR-17 |
| Monitor operation cost | FR-43 | NFR-11, NFR-18 | DR-10 |
| Re-run failed job | FR-43 | NFR-04 | DR-10 |
| Review app feedback | FR-20 | — | DR-18 |

: Traceability from requirements to use cases.

Traceability to design and implementation.

| FR | Activity | Sequence | Module | Data | API | Status |
|---|---|---|---|---|---|---|
| FR-01, FR-02 | AD-01a, AD-01f | SD-04 | Auth, User | A | Auth, User | FR-01 implemented; FR-02 partly |
| FR-03, FR-04 | AD-01b | SD-03 | Career | H | Career | Screens on sample data |
| FR-05, FR-17 | AD-01c | — | Catalogue, Career | B | Catalogue, Career | Partly |
| FR-06, FR-08 | AD-01c | SD-02 | Career | D, I | Catalogue, Career | Designed; shown on sample data |
| FR-07 | AD-01c | — | Career | I | Career | Deferred, waiting for the team's decision |
| FR-09, FR-10 | AD-01i | SD-10 | Play | E, J | Play | Implemented |
| FR-11, FR-12 | AD-01i | SD-10 | Assessment, Ai | J, L | Play | Implemented |
| FR-13 | AD-01h | SD-10 | Play | J | Play | Implemented in the shift flow |
| FR-14, FR-15 | AD-01i | SD-10 | Play, Career | I, J | Play | Partly; no numeric score in the shift flow |
| FR-16 | AD-01c | — | Life | G | Life | Designed only |
| FR-18 | AD-01f | — | Career | H, I | Career | Screens on sample data |
| FR-19 | AD-01e | SD-11 | Feedback | L | Feedback | Implemented |
| FR-20 | AD-01g, AD-05e | SD-11 | Feedback | L | Feedback | Explorer side implemented; administrator side not built |
| FR-21 | AD-03d | — | Catalogue | B | Catalogue | Partly |
| FR-22, FR-23, FR-24 | AD-04 | SD-05 | Scenario, Ai | E, F | Scenario, Ai | Implemented |
| FR-25, FR-32 | — | SD-06 | Review | F | Review | Implemented |
| FR-26 | — | SD-07 | Publishing | F | Publishing | Designed only |
| FR-27 | AD-03b | — | Review | F | Review | Designed only |
| FR-28, FR-29 | AD-03c | — | Quality | L | Quality | Designed only |
| FR-30 | AD-02b | — | Catalogue, Lifecycle | B, F | Catalogue | Partly |
| FR-31 | AD-02c | SD-09 | Import | C | Import | Designed only |
| FR-33, FR-34 | AD-02f | SD-06 | Scenario, Review | F | Scenario, Review | Implemented for opening and assigning; reassigning overdue reviews not verified |
| FR-35, FR-36 | — | SD-07 | Publishing, Ai | E, G | Publishing | Partly: presentation, assets, draft build |
| FR-37, FR-38 | AD-02d | SD-08 | Publishing, Lifecycle | F | Publishing | Designed only |
| FR-39 | AD-02e | — | Monitoring | — | Monitoring | Designed only |
| FR-40, FR-41 | AD-05a, AD-05b | — | User, Auth | A | User | Partly |
| FR-42 | AD-05c | — | Ai | L | Ai | Partly: models from configuration, set recorded at start-up |
| FR-43 | AD-05d | SD-12 | Monitoring | L | Monitoring | Designed only; cost ledger exists |

: Traceability of functional requirements.

| NFR | Design element | Evidence |
|---|---|---|
| NFR-01, NFR-02 | Asynchronous grading and event stream (5.3.1) | Pilot cost and latency (7.3.4) |
| NFR-03 | Event log, turn identifier (5.3.1, 5.3.8) | Partly: the shift flow resumes from recorded turns (7.2); the earlier flow evaluated in 7.4 sends a run at the end |
| NFR-04 | Failover, circuit breaker, pause (5.3.1) | Unit tests of the gateway (6.2.1); not measured on live outage |
| NFR-05, NFR-06 | De-identification, DF-01, suppression (5.3.10) | De-identification implemented in the narrator path; policies designed |
| NFR-07 | Disclosure at the point of use (5.3.8) | Design |
| NFR-08 | Vietnamese only (5.3.8) | Implemented in both applications |
| NFR-09 | Objective stated in every scenario | Validator; comprehension check in Phase E |
| NFR-10 | Content as data (5.3.1) | Implemented in the authoring pipeline |
| NFR-11 | Cost ledger and ceiling (5.3.1) | Ledger implemented; pilot cost per playthrough (7.3.4) |
| NFR-12 | Gateway port and adapter | Implemented; no substitution test yet |
| NFR-13 | Budget and lazy loading (5.2.1) | Not met (7.1) |
| NFR-14 | Judge panel (7.3) | Keyword baseline fails (7.3.3); panel piloted on one seed without independent labels (7.3.4) |
| NFR-15 | Rule checks R1 to R4 (5.3.6); approved content copied into a release (5.3.1) | Rule checks implemented; release not built |
| NFR-16 | Lifecycle log, immutable release (SM-01) | Log implemented; release not built |
| NFR-17 | Security controls (5.3.10) | Partly (threat table) |
| NFR-18 | Two zones, monitoring (5.3.1) | Design; one-process capacity measured (7.2) |
| NFR-19 | Accessible SVG map, contrast (5.3.8) | Partly (7.1) |

: Traceability of non-functional requirements.

# Appendix 5 — Test plan details and test cases {++}

The details of the plan of Section 5.3.9 and its 187 test cases, by group of the data model and by test scenario. Each case gives its precondition, its test data, and, for each step, the expected result. A case marked as blocked records only its aim.

Coverage criteria, proposed. Continuous integration does not yet measure coverage or enforce a threshold. The plan proposes branch coverage of at least 85% for the pure functions of *game-core* and 75% for the multi-branch services of the API, 90% for the model gateway and the judges, MC/DC for the guards of SM-01 and the rules of unlocking, overtime, and buffs, and one def–use case for each of the 27 derived attributes. Mutation testing is optional.

Entry and exit, and defects. A round of testing starts when the design of the part is fixed or its cases are marked blocked, the environment is ready, and the fixtures exist. It ends when every high-priority case of the group has run and passed, no high-severity defect is open, and coverage meets the threshold for the part that has code; cases still awaiting implementation are listed and do not count as passed. A defect is recorded with the case, the group, a severity (high when progress is lost, a score is wrong, personal data leaks, or an invariant is broken), the steps, and the design source it breaks. A defect that shows a missing or wrong design is not mended by changing the design to fit; it goes to the list of open issues.

Environment and priority. Tests of the database run on a local PostgreSQL, never on the shared database of the project. The plan proposes a PostgreSQL and Redis service in the continuous integration, a browser test tool (a new dependency), data factories for the entities, and coverage in the build; each needs the team's agreement. Cases are written and run in this order: groups F, J, and E first, since they have code and carry the highest risk; then A and L (access, cost, failover); then H, I, C, D, and G, which depend on research not yet connected to the runtime; and K last, whose cases serve as acceptance criteria until it is built. Two risks are named: the schema changes to follow the data model, which would break integration tests written now, so they are written at the level of behaviour with data access behind an interface; and the grading by models, which does not repeat exactly, so it is measured by agreement (Section 7.3) and not by comparing strings.

Test scenarios.

| Group | Test scenarios |
|---|---|
| A | A1 Registration and identity linking; A2 Password reset and sessions; A3 Account lifecycle, deletion, and audit; A4 Staff assignment and access control |
| B | B1 Difficulty and reward formulas; B2 Occupation data rules; B3 Occupation lifecycle and exploration |
| C | C1 Keyword rules; C2 Soft-skill tiers, grading levels, and catalogue; C3 Transfer credit and import |
| D | D1 Level pack content rules; D2 Using a pack in play |
| E | E1 Question formats, facts, and narration; E2 Scenario structure and clock; E3 Scoring and time rules; E4 Authoring rules and duplicates; E5 Playing a scenario |
| F | F1 SM-01 transitions and guards; F2 Review; F3 AI drafting and interview; F4 Assets, play-test, and release; F5 Integrity and end-to-end flow |
| G | G1 NPC cast and cards; G2 Intimacy and chapters; G3 Work screens, side quests, and card opening; G4 Profile quality and outfits |
| H | H1 Get to know me; H2 Profile data and limits; H3 Occupation suggestions; H4 Language |
| I | I1 Level entry and career jumps; I2 Replay and onboarding |
| J | J1 Turn submission and the event log; J2 Grading rules; J3 Judge panel and safety; J4 Reports and data hygiene; J5 Performance and play; J6 States of a run and of an assessment; J7 Phones and accessibility |
| K | K1 Health; K2 Overtime; K3 Buffs, prices, and the xu ledger; K4 Habits, free slots, and achievements; K5 Invariants, balance, and the preparation flow |
| L | L1 Model gateway and cost; L2 Privacy and output checks; L3 Quality evaluation; L4 AI operations; L5 Ratings and feedback; L6 Availability |

: Test scenarios by group of the data model.

Coverage by group (Section 5.3.9).

| Group | Subject | Test cases | White-box targets | Main techniques |
|---|---|---|---|---|
| A | Identity, assignment | 14 | 3 | EP, BVA, DT, ST, GB |
| B | Catalogue, occupation profile | 14 | 1 | EP, BVA, DT, GB |
| C | Reference data, soft skills, keywords | 15 | 2 | EP, BVA, DT, GB, EG |
| D | Level pack | 8 | 1 | EP, BVA, DT |
| E | Scenario content | 22 | 4 | EP, BVA, DT, UC, GB |
| F | Authoring, review, publishing | 15 | 6 | ST, DT, UC, GB |
| G | NPCs, side quests, assets | 15 | 2 | ST, checklist, BVA |
| H | Explorer profile | 16 | 3 | EP, BVA, DT, UC |
| I | Progression | 10 | 2 | BVA, DT, ST, UC |
| J | Runs and grading | 22 | 8 | ST, GB, UC, BVA |
| K | Economy and health | 17 | 1 | BVA, DT, property-based |
| L | Grading quality, feedback, AI operations | 19 | 5 | ST, GB, fault injection |

: Test cases and white-box targets by group of the data model.

Levels and tools. Each case names its level in the plan. The table gives the levels, what each covers, and the tools; a technique is not tied to one level, but the decision tables, boundary values, and derived attributes are mostly unit cases, the state machines and the database invariants integration cases, and the use cases end-to-end.

| Level | Scope | Tool |
|---|---|---|
| Unit | Pure functions of *game-core*; API services with a mocked or in-memory database | Vitest, Jest |
| Integration | API with PostgreSQL, Redis, and the worker; the fake model (`AI_MODE=fake`) | Jest, once the services run in continuous integration |
| System and end-to-end | Explorer and staff flows in a browser; accessibility and performance audits | A browser test tool, not chosen yet; Lighthouse (Section 7.1) |
| Acceptance | Review by content administrators and domain experts, play-test (FR-26), sessions with users | Manual |

: Test levels, their scope, and their tools.

Use cases. Every use case of Section 5.1.2 is assigned to a group of the plan, and most flows of the explorer have their own end-to-end case. The flows of the staff are tested through the states they drive (SM-01 in group F, the assignment and account states in group A, the AI jobs in group L) rather than one case per use case; the use cases named in a case are UC-C10 to UC-C12, UC-D07, UC-S02, and UC-S06 to UC-S09.

White-box targets. The 38 targets name the files whose branches the coverage criteria of Section 5.3.9 apply to: three in identity and access (the authentication service, the role and occupation guards, tokens and access policy), one in the catalogue, one in pack lint, four in scenario content (the content validator, seed lint, structured grading, shift context and flags), two in soft skills and keyword grading, three in the explorer profile (RIASEC and zodiac, fit, the profile service), two in progression, six in authoring (the transitions, the state machine, the content store, review assignment, the build, generation), five in AI operations (the gateway, its adapters, the narrator's filter chain, ratings and feedback, notifications), two in NPC cards and side quests, eight in runs and grading (the shift engine, fold and view, the activity engine, judge combination, the run services, the grading processors, the run logs, the narration checks), and one, not yet written, in economy and health.

Blocked cases. Eleven cases rest on entries still waiting for a decision; only their aim is recorded, and they are written when the decision is taken.

| Case | Subject | What is missing |
|---|---|---|
| TC-A-BLK-01 | Consent before AI-enabled play | Consent design pending team approval |
| TC-B-BLK-01 | Departments by work-environment type | Department assignments and outfit rules await team approval |
| TC-C-BLK-01 | Yes/no question library and shared flags | Question text, flag catalogue and aggregation rules await approval |
| TC-C-BLK-02 | Tier names and O\*NET components | Tier names not decided |
| TC-D-BLK-01 | followup_cap and pack status | No figure for followup_cap and no list of pack states |
| TC-E-BLK-01 | Scenario endings | Ending structure not decided |
| TC-G-BLK-01 | Outfit groups, departments, character images | Groups not decided |
| TC-H-BLK-01 | Stress words and achievement list | Word list and achievements not decided |
| TC-I-BLK-01 | Fixed NPC roles per level | NPC cast proposal N4 awaits team approval |
| TC-K-BLK-01 | Open economy parameters | Prices, recovery amounts, habit list undecided |
| TC-L-BLK-01 | Aggregate-hiding threshold and configuration tables | Threshold value not decided |

: Test cases blocked by a decision of the team.


Group A, identity and assignment.

Test scenario A1, Registration and identity linking. A visitor creates an account by email or links a Google identity, and the system keeps one account per address. Test cases: TC-A-EP-01, TC-A-EP-02, TC-A-EG-01, TC-A-UC-01.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-A-EP-01 | Register by email, three input classes | Empty test database; account an@example.test exists | (a) valid `binh@example.test`; (b) malformed `binh@`; (c) `AN@example.test` (existing, other case); (d) `binh@example.test` with spaces | 1. Register with the valid address binh@example.test | Explorer account created; password stored as a hash |
|  |  |  |  | 2. Register with the malformed address binh@ | Rejected; no row in USER_ACCOUNT |
|  |  |  |  | 3. Register with AN@example.test | Rejected as a duplicate |
|  |  |  |  | 4. Register with a valid address that has surrounding spaces | Normalised and handled as the valid case, or rejected; never two accounts for one address |

: Test case TC-A-EP-01, Register by email, three input classes.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-A-EP-02 | One Google identity links to one account | Account X linked to (google, s1) | Account Y links `(google, s1)`; account Y links `(google, s2)` | 1. Link (google, s1) to account Y | Refused |
|  |  |  |  | 2. Link (google, s2) to account Y | Accepted |
|  |  |  |  | 3. Read the identities of X | X keeps (google, s1) |

: Test case TC-A-EP-02, One Google identity links to one account.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-A-EG-01 | Parallel registration of one email | Two requests with the same email fire at once; 20 pairs | 20 pairs of parallel requests | 1. Fire each pair of requests at the same moment | One succeeds and one is refused in every pair |
|  |  |  |  | 2. Count rows per email and read the logs | One row per email; no HTTP 500; the unique constraint of the database holds |

: Test case TC-A-EG-01, Parallel registration of one email.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-A-UC-01 | UC-E01 register, log in, log out | Web app against the real API (live mode) | Main flow (register → sign in → edit profile → sign out); error flow (wrong password, email in use, expired reset token) | 1. Run the main flow: register, log in, edit the profile, log out | Each step succeeds and the session ends at log out |
|  |  |  |  | 2. Log in with a wrong password | Vietnamese error message that does not reveal whether email or password was wrong |
|  |  |  |  | 3. Register with an email already in use | Vietnamese error message; no second account |
|  |  |  |  | 4. Use an expired reset token | Vietnamese error message; password unchanged |

: Test case TC-A-UC-01, UC-E01 register, log in, log out.

Test scenario A2, Password reset and sessions. Tokens expire, sessions rotate and are revoked, and passwords are stored safely. Test cases: TC-A-BVA-01, TC-A-ST-02, TC-A-NF-01.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-A-BVA-01 | Reset token around its expiry | Unused reset token; fake clock | Token used at `expires_at` − 1 s, `expires_at`, `expires_at` + 1 s; used a second time | 1. Set the clock to expires_at − 1 s and send the token with a new password | Accepted |
|  |  |  |  | 2. Repeat with a fresh token at expires_at | Refused (state which edge the code chooses) |
|  |  |  |  | 3. Repeat with a fresh token at expires_at + 1 s | Refused |
|  |  |  |  | 4. Send the token used in the first step again | Refused |

: Test case TC-A-BVA-01, Reset token around its expiry.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-A-ST-02 | Session: create, rotate refresh, revoke | Freshly created session | Valid refresh; already rotated refresh; refresh after sign-out; refresh after idle expiry | 1. Refresh once with the valid refresh token | New access and refresh tokens issued |
|  |  |  |  | 2. Refresh with the old token again | Refused |
|  |  |  |  | 3. Log out, then refresh | Refused |
|  |  |  |  | 4. Advance the clock past the idle limit, then refresh | Refused; only refresh_hash is stored in the database |

: Test case TC-A-ST-02, Session: create, rotate refresh, revoke.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-A-NF-01 | Session and password security | Staging environment with TLS | Plain HTTP request; read the password column in the database; session idle past its limit | 1. Send a request over plain HTTP | Redirected or refused |
|  |  |  |  | 2. Read the password column in the database | A salted irreversible hash; no plain text |
|  |  |  |  | 3. Leave a session idle beyond the configured limit | The session expires |

: Test case TC-A-NF-01, Session and password security.

Test scenario A3, Account lifecycle, deletion, and audit. An account moves between active, disabled, and deleted; every action is logged and deletion removes personal data. Test cases: TC-A-ST-01, TC-A-GB-01, TC-A-GB-02, TC-A-BLK-01.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-A-ST-01 | Account lifecycle: active, disabled, deleted | Active account with a live session | Disable; enable; delete; sign in in each state; try deleted → active | 1. Disable the account | Live sessions revoked |
|  |  |  |  | 2. Try to log in | Refused |
|  |  |  |  | 3. Enable the account | Back to active; login works |
|  |  |  |  | 4. Delete the account, then try to log in | Login refused |
|  |  |  |  | 5. Try to enable the deleted account | Refused |

: Test case TC-A-ST-01, Account lifecycle: active, disabled, deleted.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-A-GB-01 | Every account action writes AUDIT_LOG | Real PostgreSQL | Register, change password, disable, enable, delete, assign, unassign | 1. Perform register, change password, disable, enable, delete, assign, and unassign | Each action succeeds |
|  |  |  |  | 2. Read AUDIT_LOG for the account | One row per action with action, subject_type, subject_ref, at; a failed action writes no success row |

: Test case TC-A-GB-01, Every account action writes AUDIT_LOG.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-A-GB-02 | Delete an account | Explorer with profile, sessions, runs, feedback; a DE with authored scenarios | Delete each account | 1. Delete the explorer | Account removed |
|  |  |  |  | 2. Delete the DE | Account removed |
|  |  |  |  | 3. Count personal data left per user_id | Explorer's personal data deleted or de-identified; records authored by staff are kept without direct identifiers |

: Test case TC-A-GB-02, Delete an account.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-A-BLK-01 | Consent before AI-enabled play | Consent design pending team approval | — | 1. Target: prompt for consent before an AI-enabled scenario. Try accepting and declining | Blocked pending team approval. Target: accepting allows the scenario. Declining keeps features that use no AI available |

: Test case TC-A-BLK-01, Consent before AI-enabled play.

Test scenario A4, Staff assignment and access control. Each occupation has exactly one CA and at least one DE, and each role reaches only what it may. Test cases: TC-A-DT-01, TC-A-DT-02, TC-A-UC-02.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-A-DT-01 | Occupation assignment: number of CA and DE | Occupation SWE_BACKEND; two CA, two DE, one system admin | The combinations in the steps | 1. Apply 1 CA with at least 1 DE | Accepted |
|  |  |  |  | 2. Apply 0 CA with at least 1 DE | Refused: missing CA |
|  |  |  |  | 3. Apply 2 CA with at least 1 DE | Refused: extra CA |
|  |  |  |  | 4. Apply 1 CA with 0 DE | Refused: missing DE |
|  |  |  |  | 5. Read AUDIT_LOG | Each accepted change has a row |

: Test case TC-A-DT-01, Occupation assignment: number of CA and DE.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-A-DT-02 | Permissions by role and by occupation | Explorer E, DE D and CA C of occupation A, system admin S | Each caller on: staff endpoint of occupation A, staff endpoint of occupation B, explorer endpoint, admin endpoint | 1. Call a staff endpoint without a Bearer token | 401 |
|  |  |  |  | 2. Call as the wrong role | 403 |
|  |  |  |  | 3. Call the staff endpoints of occupation A and of occupation B as D and C | Allowed for A only |
|  |  |  |  | 4. Call a staff endpoint as E | Refused |
|  |  |  |  | 5. Call an admin endpoint as each role | Only S reaches it |

: Test case TC-A-DT-02, Permissions by role and by occupation.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-A-UC-02 | UC-S02 assign staff to an occupation | System admin logged in; occupation has no CA | Assign a CA, add two DEs, replace the CA | 1. Assign a CA | Accepted |
|  |  |  |  | 2. Add two DE | Accepted |
|  |  |  |  | 3. Change the CA | Accepted per the table of TC-A-DT-01; the old CA loses this occupation and keeps others |

: Test case TC-A-UC-02, UC-S02 assign staff to an occupation.

Group B, catalogue and occupation profile.

Test scenario B1, Difficulty and reward formulas. Pure functions that turn occupation data into tiers, xu, mission counts, and budgets, at their boundaries. Test cases: TC-B-BVA-01, TC-B-BVA-02, TC-B-BVA-03, TC-B-BVA-04, TC-B-DU-01.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-B-BVA-01 | Difficulty coefficient and tier | Function that maps k to a tier | 0.99; 1; 1.39; 1.4; 1.74; 1.75; 1.89; 1.9; 2; 2.01 | 1. Call it with 0.99 and 2.01 | Both refused |
|  |  |  |  | 2. Call it with 1 and 1.39 | Easy |
|  |  |  |  | 3. Call it with 1.4 and 1.74 | Medium |
|  |  |  |  | 4. Call it with 1.75 and 1.89 | Hard |
|  |  |  |  | 5. Call it with 1.9 and 2 | Very hard |

: Test case TC-B-BVA-01, Difficulty coefficient and tier.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-B-BVA-02 | Xu per mission from salary | Verified monthly salary for the level | Exact monthly salaries in VND millions: 1, 4, 4.68, 13, 81.25 and 100 | 1. Compute max(30, round(100 × (salary / 13)^0.7)) for 1, 4 and 4.68 million | 30, 44 and 49 xu per mission |
|  |  |  |  | 2. Compute the rate for 13 million | 100 xu per mission |
|  |  |  |  | 3. Compute the rates for 81.25 and 100 million | 361 and 417 xu per mission |
|  |  |  |  | 4. Compute the rate over increasing positive salaries | Never below 30 or decreasing. The rate has no upper cap |

: Test case TC-B-BVA-02, Xu per mission from salary.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-B-BVA-03 | Main missions per level | Output keyword count per level and the week’s set of working days | Zero, one, two, three and five output keywords; a five-day and a six-day workweek | 1. Compute the planned counts for zero, one, two and three output keywords | 3, 3, 3 and 4 |
|  |  |  |  | 2. Compute the planned count for five output keywords | 6 before applying the work calendar |
|  |  |  |  | 3. Schedule those six missions in five-day and six-day working weeks | At most one mission per working day. Schedule five and six missions respectively. Combine keyword advances where needed and retain the level budget |

: Test case TC-B-BVA-03, Main missions per level.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-B-BVA-04 | Side-quest budget | Table BAND.base_budget (L1 300 to L9 2,700) | L1 with k = 1 and k = 2; L9 with k = 1 | 1. Compute the level budget for L1 with k = 1 and k = 2 (budget = base × 0.746 × k^1.4) | About 223.8 and 590.6 |
|  |  |  |  | 2. Compute the budget for L9 with k = 1 | Matches the formula |
|  |  |  |  | 3. Compute the side-quest cap (10% of the budget) | side_quest_budget never above 10% of the budget; rounding is not stated, so check 0 ≤ budget ≤ 10% |

: Test case TC-B-BVA-04, Side-quest budget.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-B-DU-01 | Group B derived attributes can be recomputed | Versioned occupation fixture, its work calendar and the verified salary at calculation precision | As in TC-B-BVA-01…04 and TC-B-DT-01, including a salary that is rounded only for display | 1. Erase each stored derived value | Value removed |
|  |  |  |  | 2. Recompute difficulty_tier from difficulty_k, is_senior_entry and min_band from predecessor records, and side_quest_budget from BAND and difficulty_k | Each value is recomputed |
|  |  |  |  | 3. Recompute xu_per_mission from the full-precision verified salary and main_mission_count from TRAINS and working days | Apply the same salary and rounding convention as the stored rate. The scheduled count respects the working-day limit |
|  |  |  |  | 4. Compare with the stored values from the same fixture version | Recomputed values equal the stored values |

: Test case TC-B-DU-01, Group B derived attributes can be recomputed.

Test scenario B2, Occupation data rules. Counts, grades, and entry rules of occupation data are validated and the catalogue is complete. Test cases: TC-B-EP-01, TC-B-EP-02, TC-B-DT-01, TC-B-GB-01, TC-B-GB-02, TC-B-BLK-01.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-B-EP-01 | Number of levels of a non-IT occupation | Non-IT profiles; IT occupations with their own level count | Non-IT occupations with 3, 4, 7, 8 levels | 1. Import and validate occupations with 4 and 7 levels | Valid |
|  |  |  |  | 2. Import and validate occupations with 3 and 8 levels | Refused |
|  |  |  |  | 3. Validate an IT occupation with a level count outside 4 to 7 | Not held to the 4 to 7 range |

: Test case TC-B-EP-01, Number of levels of a non-IT occupation.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-B-EP-02 | Evidence grade and overtime type | None | `evidence_grade` ∈ {A, B, C, D}; each `overtime_pay` value of the source table | 1. Enter evidence_grade A, B, C | Accepted |
|  |  |  |  | 2. Enter evidence_grade D | Refused |
|  |  |  |  | 3. Compute overtime xu or health effect for each overtime_pay value | Each gives the coefficient of the research table |

: Test case TC-B-EP-02, Evidence grade and overtime type.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-B-DT-01 | Entering a senior-entry occupation (D-121) | Target occupation has is_senior_entry true | Completion in a designated predecessor at or below entry band minus one, and per-group tiers from the 60%-budget reference | 1. Complete a designated predecessor level at band ≥ entry band − 1 and meet all tiers the 60%-budget reference player would have reached at that point | Entry allowed. The target occupation’s keywords start at Familiarisation |
|  |  |  |  | 2. Meet the band condition without all required tiers | Entry refused |
|  |  |  |  | 3. Meet all tiers but use a lower band or an undesignated predecessor | Entry refused |
|  |  |  |  | 4. Meet neither condition | Entry refused |

: Test case TC-B-DT-01, Entering a senior-entry occupation (D-121).

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-B-GB-01 | One interest region per occupation; 221 occupations | Seeded catalogue | None (seeded catalogue) | 1. Count occupations per region | 6 regions with 50, 33, 48, 38, 17, 35 (221 in all) |
|  |  |  |  | 2. Count occupations with no region or with two regions | None |

: Test case TC-B-GB-01, One interest region per occupation; 221 occupations.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-B-GB-02 | Published occupation has all fields and all level descriptions | Published occupations exist | None (published occupations) | 1. Query published occupations missing a required field | Empty result |
|  |  |  |  | 2. Query levels without a description | Empty result |

: Test case TC-B-GB-02, Published occupation has all fields and all level descriptions.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-B-BLK-01 | Departments by work-environment type | Department assignments and outfit rules await team approval | — | 1. Target: validate departments and dress rules by work-environment type. The draft proposes two to four departments per type | Cannot be written until the department and outfit rules are approved |

: Test case TC-B-BLK-01, Departments by work-environment type.

Test scenario B3, Occupation lifecycle and exploration. An occupation moves from draft to published to retired, needs no code to add, and is explored by the player. Test cases: TC-B-ST-01, TC-B-EG-01, TC-B-UC-01.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-B-ST-01 | Occupation lifecycle: draft, published, retired | Draft occupation missing a level description | Publish; add the description then publish; retire; publish a retired occupation again | 1. Publish it | Refused: missing field or level description |
|  |  |  |  | 2. Complete the description and publish | Published |
|  |  |  |  | 3. Retire it | Removed from explorers |
|  |  |  |  | 4. Publish the retired occupation | Refused |

: Test case TC-B-ST-01, Occupation lifecycle: draft, published, retired.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-B-EG-01 | A new occupation needs no code change | CA logged in to the staff app; no pending code change | A trial occupation with a complete profile | 1. CA creates an occupation through the interface | Created |
|  |  |  |  | 2. DE adds the profile | Saved |
|  |  |  |  | 3. Publish and record every deployment | The occupation appears to explorers; the deployment log shows no code change |

: Test case TC-B-EG-01, A new occupation needs no code change.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-B-UC-01 | UC-E05, E06, E09, E18 explore an occupation | Explorer logged in; a published occupation exists | Main flow: open the map → choose an occupation → view the profile → view a level description → view the route | 1. Open the map, choose the occupation, view the profile, level description, and route | Profile shows daily work by level, salary, route |
|  |  |  |  | 2. Open a retired occupation by direct link | 404 or a Vietnamese message |

: Test case TC-B-UC-01, UC-E05, E06, E09, E18 explore an occupation.

Group C, reference data, soft skills, and keywords.

Test scenario C1, Keyword rules. The number, proficiency, and sharing of keywords follow the design. Test cases: TC-C-BVA-01, TC-C-BVA-02, TC-C-BVA-04, TC-C-DT-03, TC-C-EG-01, TC-C-DU-01.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-C-BVA-01 | Number of keywords of an occupation | Design validator and a versioned ESCO catalogue snapshot | Synthetic occupations with 5, 6, 10 and 11 keywords; keyword_map.json with 221 occupations | 1. Validate occupations with 6 and 10 keywords | Valid under the design range |
|  |  |  |  | 2. Validate occupations with 5 and 11 keywords | Outside the design range |
|  |  |  |  | 3. Count keywords in the snapshot separately | The snapshot has one five-keyword mapping, ONET-43-4031.00, pending review. The mean is about 9.4 |

: Test case TC-C-BVA-01, Number of keywords of an occupation.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-C-BVA-02 | Keywords raised per level | Cap parameter = 5, configurable | Levels raising 0, 1, 5, 6 keywords | 1. Validate levels raising 0, 1, and 5 keywords | Valid |
|  |  |  |  | 2. Validate a level raising 6 keywords | Refused |
|  |  |  |  | 3. Change the cap parameter and repeat | The boundary moves with the cap |

: Test case TC-C-BVA-02, Keywords raised per level.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-C-BVA-04 | Maximum proficiency of a keyword | Occupation with 10 ranked keywords; lists of 5 and 7 | A list of 10 keywords; then lists of 5 and 7 | 1. Compute max_proficiency for 10 keywords | 3 Expert (first 30%), 2 Familiar (last 20%), 5 Proficient; the two core keywords are always Expert |
|  |  |  |  | 2. Compute it for lists of 5 and 7 keywords | Only invariants checked (rounding is not stated) |

: Test case TC-C-BVA-04, Maximum proficiency of a keyword.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-C-DT-03 | Keyword in several ESCO groups | Provisional many-to-many ESCO mapping. Mapping cardinality is pending approval | A target keyword K in groups G1 and G2, and source groups yielding two different eligible credits | 1. Compute the coverage contribution of K under the fixture | Use the highest eligible group credit and count K once |
|  |  |  |  | 2. Compare with a single-group fixture that yields the same maximum credit | The two contributions are equal |

: Test case TC-C-DT-03, Keyword in several ESCO groups.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-C-EG-01 | Over-general keywords and overlap with soft skills | keyword_map.json, store of 1,414 keywords | Keyword store of 1,414 | 1. Find keywords in ESCO groups that duplicate the 7 soft-skill groups | None |
|  |  |  |  | 2. Find language skills S1.15.1 | None in the store |
|  |  |  |  | 3. Count same-stem keywords in one occupation | One keyword per same-stem skill and knowledge pair |

: Test case TC-C-EG-01, Over-general keywords and overlap with soft skills.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-C-DU-01 | Group C derived attributes can be recomputed | Source data of one occupation | As in `TC-C-BVA-04`, `TC-C-GB-03` | 1. Erase max_proficiency, is_focus, and required_tier | Values removed |
|  |  |  |  | 2. Recompute: max_proficiency from rank and the 30/50/20 split; is_focus from the level's focus group; required_tier from 60% of earlier budgets (D-118) | Values recomputed |
|  |  |  |  | 3. Compare with the stored values | Equal |

: Test case TC-C-DU-01, Group C derived attributes can be recomputed.

Test scenario C2, Soft-skill tiers, grading levels, and catalogue. Soft-skill points become tiers and answers become levels 0, 1, 2, over a complete catalogue. Test cases: TC-C-BVA-03, TC-C-DT-02, TC-C-GB-02, TC-C-GB-03, TC-C-BLK-01, TC-C-BLK-02.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-C-BVA-03 | Soft-skill tier by accumulated points | Thresholds loaded from SKILL_TIER, not hard-coded | 0; 499; 500; 1,499; 1,500; 2,999; 3,000; 5,999; 6,000; 9,999; 10,000; 10,001 | 1. Call tierOf with 0 and 499 | Tier 0 and 0 |
|  |  |  |  | 2. Call it with 500 and 1,499 | Tier 1 and 1 |
|  |  |  |  | 3. Call it with 1,500 and 2,999 | Tier 2 and 2 |
|  |  |  |  | 4. Call it with 3,000 and 5,999 | Tier 3 and 3 |
|  |  |  |  | 5. Call it with 6,000 and 9,999 | Tier 4 and 4 |
|  |  |  |  | 6. Call it with 10,000 and 10,001 | Tier 5 and 5; 10,001 clamped to the cap of 10,000 |

: Test case TC-C-BVA-03, Soft-skill tier by accumulated points.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-C-DT-02 | Map A, B, C answers to level 0, 1, 2 | The judge answers yes or no for A, B, C of a sub-item | All 8 combinations of A, B, C | 1. Map each of the 8 combinations of A, B, C | Code returns one level in {0, 1, 2} for each combination. The exact mapping is provisional pending team approval (A30(7)) |
|  |  |  |  | 2. Add a "not assessed" sub-item | It is dropped from the mean |

: Test case TC-C-DT-02, Map A, B, C answers to level 0, 1, 2.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-C-GB-02 | Soft-skill catalogue: 7 groups, 43 sub-items | Seeded catalogue | None (seeded catalogue) | 1. Count groups and sub-items | 7 groups, 43 sub-items |
|  |  |  |  | 2. Find OBSERVED_ITEM rows without a sub-item | None; every sub-item has an indicator |

: Test case TC-C-GB-02, Soft-skill catalogue: 7 groups, 43 sub-items.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-C-GB-03 | Budget has exactly 7 rows, cap per group | Seeded levels | Levels with 6, 7, 8 `BUDGETS` rows; fund shift of 30% and 31% | 1. Save levels with 6, 7, and 8 BUDGETS rows | Only the level with 7 rows is saved |
|  |  |  |  | 2. Shift 30% and then 31% of the budget | A shift above 30% is refused and the total is kept |
|  |  |  |  | 3. Read is_focus | Right for the focus group (× 1.6) |

: Test case TC-C-GB-03, Budget has exactly 7 rows, cap per group.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-C-BLK-01 | Yes/no question library and shared flags | Question text, flag catalogue and aggregation rules await approval | — | 1. Target: check the approved questions, conditions and flags against the library | Cannot be written until the library and flag rules are approved |

: Test case TC-C-BLK-01, Yes/no question library and shared flags.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-C-BLK-02 | Tier names and O\*NET components | Tier names not decided | — | 1. Target: each group names tiers 1 to 5 and tier 1 is not a criticism | Cannot be written until the names are decided |

: Test case TC-C-BLK-02, Tier names and O\*NET components.

Test scenario C3, Transfer credit and import. Credit between skill groups is computed by rule and imported reference data matches its sources. Test cases: TC-C-DT-01, TC-C-ST-01, TC-C-GB-01.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-C-DT-01 | Transfer credit between skill groups | Function takes a pair of groups and similarity s | As in the table of the steps | 1. Compute credit for the same group | 1 |
|  |  |  |  | 2. Compute credit for another group with s ≥ 0.75 | 0.5 |
|  |  |  |  | 3. Compute credit for another group with s = 0.7499 and s = 0.5 | 0.25 and 0.25 |
|  |  |  |  | 4. Compute credit for another group with s = 0.4999 | 0 |
|  |  |  |  | 5. Compute credit for a keyword in several groups | The best group is used |

: Test case TC-C-DT-01, Transfer credit between skill groups.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-C-ST-01 | Import batch: load, list errors, resolve, notify DE | Small O\*NET and ESCO files with one row whose code does not match | A valid file; a file with an error row; each error resolved (fixed or skipped) | 1. CA uploads a valid file | Imported |
|  |  |  |  | 2. CA uploads a file with a bad row and views the error list | The bad row appears as IMPORT_ISSUE with a reason |
|  |  |  |  | 3. CA resolves each error (fix or skip) | resolved_at set; the related DE is notified |
|  |  |  |  | 4. Compare imported rows with source codes | They match |

: Test case TC-C-ST-01, Import batch: load, list errors, resolve, notify DE.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-C-GB-01 | Imported rows match source codes | Database after import | None (database after import) | 1. Find rows pointing to a missing soc_code or esco_uri | None |
|  |  |  |  | 2. Count ESCO and O\*NET occupations per occupation | Each has 1 to 2 of each |

: Test case TC-C-GB-01, Imported rows match source codes.

Group D, level pack.

Test scenario D1, Level pack content rules. A level pack passes lint and respects its own limits. Test cases: TC-D-EP-01, TC-D-BVA-01, TC-D-EP-02, TC-D-GB-01, TC-D-DU-01, TC-D-BLK-01.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-D-EP-01 | Number of rules in a pack | Valid sample pack | Packs with 0, 1, 2, 3, 4 rules | 1. Run lintSeed on packs with 2 and 3 rules | Valid |
|  |  |  |  | 2. Run it on packs with 0, 1, and 4 rules | Each reports an error |

: Test case TC-D-EP-01, Number of rules in a pack.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-D-BVA-01 | Minutes per time point | Office-IT pack (5) and restaurant pack (2) | `minutes_per_point` = −1, 0, 1, 2, 5 | 1. Validate packs with minutes_per_point −1 and 0 | Refused |
|  |  |  |  | 2. Validate packs with 1, 2, and 5 | Valid |
|  |  |  |  | 3. Convert a 140-minute shift at 5 minutes per point (points = (end − start) ÷ minutes_per_point) | 28 points, as in rule A1 |

: Test case TC-D-BVA-01, Minutes per time point.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-D-EP-02 | honest_note is required | Sample pack | `honest_note` empty; spaces only; with text | 1. Validate a pack with an empty honest_note | Refused |
|  |  |  |  | 2. Validate a pack with only spaces | Refused |
|  |  |  |  | 3. Validate a pack with text | Valid |

: Test case TC-D-EP-02, honest_note is required.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-D-GB-01 | Resident slot and NPC card | Pack with two resident slots | Assign 0, 1, 2 NPC cards to one slot | 1. Assign one NPC card to a slot | Accepted |
|  |  |  |  | 2. Assign a second card to the same slot | Refused |
|  |  |  |  | 3. Read a slot with no card | Still valid |

: Test case TC-D-GB-01, Resident slot and NPC card.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-D-DU-01 | onboarding_slides can be recomputed | Sample pack | Packs with all and with missing intro pages | 1. Build the onboard screen from packs with all intro pages and with missing ones | Screen built |
|  |  |  |  | 2. Count pages, model calls, and ASSESSMENT rows | 6 pages; no model call; no ASSESSMENT; not counted in the main missions of the level |

: Test case TC-D-DU-01, onboarding_slides can be recomputed.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-D-BLK-01 | followup_cap and pack status | No figure for followup_cap and no list of pack states | — | 1. Target: the extra-question cap is bounded and a pack passes review with a log | Cannot be written until the figures and states are decided |

: Test case TC-D-BLK-01, followup_cap and pack status.

Test scenario D2, Using a pack in play. Companies are drawn by industry weight and the explorer reads the context before a scenario. Test cases: TC-D-EG-01, TC-D-UC-01.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-D-EG-01 | Draw a company by industry weight | Seeded random generator (domain/rng.ts) | 10,000 draws with known weights, fixed seed | 1. Draw 10,000 times with known weights and a fixed seed | Draws complete |
|  |  |  |  | 2. Compare frequencies with the weights | Within a chosen statistical limit (chi-square at 5%) |
|  |  |  |  | 3. Repeat with the same seed | Same result; provisional-weight companies are still drawn |

: Test case TC-D-EG-01, Draw a company by industry weight.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-D-UC-01 | UC-E12 view context before a scenario | Explorer entered a level; pack and scenario published | Main flow: 6-page onboard → context → start the scenario | 1. Go through the 6 onboard pages | Pages shown; no model call |
|  |  |  |  | 2. Read the context | It states when the goal is met without revealing the solution; honest_note shown (BR-07) |
|  |  |  |  | 3. Start the scenario | The scenario begins |

: Test case TC-D-UC-01, UC-E12 view context before a scenario.

Group E, scenario content.

Test scenario E1, Question formats, facts, and narration. The nine question formats, the visibility of facts, node triggers, expression codes, and the narration template. Test cases: TC-E-EP-01, TC-E-EP-02, TC-E-EP-03, TC-E-EP-04, TC-E-BVA-05.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-E-EP-01 | Nine question formats | One valid sample node per format | 9 sample nodes; one more node with a format not on the list | 1. Validate the nine sample nodes plus one node with an unknown format | A tenth format is refused |
|  |  |  |  | 2. Run each node through the engine with right, wrong, and blank answers | Each format has exactly one grading path and one evidence form |
|  |  |  |  | 3. Read the seed fields | The engine makes hints; the seed has no hint field |

: Test case TC-E-EP-01, Nine question formats.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-E-EP-02 | Visibility level of a fact | Seed with an open fact, an on_ask fact, and an ai_only fact | Player asks correctly; asks the wrong slot; asks the wrong question type; opens an action tied to two facts | 1. Start the scenario | The open fact is visible at once |
|  |  |  |  | 2. Ask the right slot with the right question kind | The on_ask fact appears |
|  |  |  |  | 3. Ask the wrong slot, then the wrong question kind | The on_ask fact stays hidden |
|  |  |  |  | 4. Open an action tied to two facts | At most one new fact opens |
|  |  |  |  | 5. Read narratorView and the client payload | The ai_only fact is never in the client payload |

: Test case TC-E-EP-02, Visibility level of a fact.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-E-EP-03 | Node type and trigger type | Seed with an open node (0 points), a middle node with a fixed time, a player-triggered middle node with `fallback_at`, and an end node | The fixed time is reached. The player triggers the second node before its fallback time or leaves it untouched | 1. Reach the fixed time of the timed node | The timed node opens at its fixed time |
|  |  |  |  | 2. Trigger the player-triggered node before `fallback_at`. Repeat without triggering it | The node opens on the player's action in the first run. In the second run an NPC reminder opens it at `fallback_at` |
|  |  |  |  | 3. Click the end node before every middle node happened | Not clickable |
|  |  |  |  | 4. Let time run out before a node is reached | The node is recorded as not assessed |

: Test case TC-E-EP-03, Node type and trigger type.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-E-EP-04 | Eight expression codes | Runtime narration validation for a turn with beats and question_by | Each of the 8 codes, one unknown expression, and an invalid turn structure | 1. Check narration output using each of the 8 codes | All valid codes are kept |
|  |  |  |  | 2. Send an otherwise valid beat with an unknown expression | The accepted beat uses the neutral expression before display |
|  |  |  |  | 3. Send a turn with a missing required field | Rejected by the schema check |

: Test case TC-E-EP-04, Eight expression codes.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-E-BVA-05 | Narration template R2, R4 | Sample narration output | Beat of 120 and 121 characters; turns of 5 and 6 beats; turns with 0, 1, 2 questions; question in a middle beat; narrator line (`speaker: canh`) with a question; `probe` turn with none or two questions | 1. Run checkNarration on beats of 120 and 121 characters | 120 passes; 121 rejected |
|  |  |  |  | 2. Run it on turns of 5 and 6 beats | 5 passes; 6 rejected |
|  |  |  |  | 3. Run checkBeats with 0, 1, and 2 questions, and a question in a middle beat | 2 questions rejected; a question not in the last beat rejected |
|  |  |  |  | 4. Run it on a narrator line with a question | A narrator line never asks |
|  |  |  |  | 5. Run it on probe turns with none and two questions | A probe must have exactly one question |

: Test case TC-E-BVA-05, Narration template R2, R4.

Test scenario E2, Scenario structure and clock. Counts, durations, windows, and the clock respect the limits of the design. Test cases: TC-E-BVA-01, TC-E-BVA-02, TC-E-BVA-03, TC-E-BVA-04, TC-E-BVA-06, TC-E-GB-01, TC-E-GB-02, TC-E-DU-01.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-E-BVA-01 | Slots, observed items, focus keywords | Valid sample seed | Slots 1, 2, 6, 7 (with and without a resident slot); observed items 2, 3, 6, 7; focus keywords 0, 1, 2, 3 | 1. Vary the slot count: 1, 2, 6, 7, with and without a resident slot | Only in-range values with at least one resident slot accepted |
|  |  |  |  | 2. Vary observed items: 2, 3, 6, 7 | Only 3 to 6 accepted |
|  |  |  |  | 3. Vary focus keywords: 0, 1, 2, 3 | Only in-range values accepted |
|  |  |  |  | 4. Run ContentValidator and lintSeed after each change | Each out-of-range value reports the right error |

: Test case TC-E-BVA-01, Slots, observed items, focus keywords.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-E-BVA-02 | Duration and node counts | estimateMinutes of ContentValidator | Estimates 9.9; 10; 15; 15.1 min; middle nodes 0, 1, 3, 4; closing nodes 0 and 1; timed nodes 1 and 2; with and without an end node | 1. Estimate 9.9, 10, 15, and 15.1 minutes | Outside 10 to 15 minutes refused |
|  |  |  |  | 2. Set middle nodes to 0, 1, 3, 4 | Only 1 to 3 accepted |
|  |  |  |  | 3. Set closing nodes 0 and 1, timed nodes 1 and 2 | At least 1 closing node and at most 1 timed node |
|  |  |  |  | 4. Remove the end node | Refused |

: Test case TC-E-BVA-02, Duration and node counts.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-E-BVA-03 | Clock: point budget, slack, "step away" prompt | minutes_per_point = 5; budget = (deadline − start) ÷ minutes_per_point | Shortest route through all mandatory nodes with budgets below, equal to and above its cost; next timed node 6 and 7 points away; 20% of the budget left | 1. Compute the shortest route cost and compare it with the budgets | The route fits at or above its cost. The larger budget leaves more slack. The proposed 30% gate awaits agreement on its denominator |
|  |  |  |  | 2. Play until the next timed node is 6 and then 7 points away | "Step away" shown at 6, not at 7 |
|  |  |  |  | 3. Play until 20% of the budget is left | Time warning appears |

: Test case TC-E-BVA-03, Clock: point budget, slack, "step away" prompt.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-E-BVA-04 | Promise window | A promise to an NPC is already recorded with a due time | Contact at −3, −2, +1 and +2 points from the due time. A shared-channel message and a message to another NPC within the window | 1. Contact the promised NPC directly at −2 and +1 in separate runs | Counted as on time |
|  |  |  |  | 2. Repeat at −3 and +2. Within the window, post to a shared channel or contact another NPC | None fulfils the promise within its window |
|  |  |  |  | 3. Check at +1 after processing any direct contact at that mark | The promised NPC reminds the player if the promise is still unfulfilled. An on-time contact prevents the reminder |

: Test case TC-E-BVA-04, Promise window.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-E-BVA-06 | Ambient inserted after an action of 2 points or more | Two unused ambients | Actions of 1 point and of 2 points | 1. Do an action of 1 point | No ambient inserted |
|  |  |  |  | 2. Do an action of 2 points | An ambient may be inserted; each ambient is used at most once |

: Test case TC-E-BVA-06, Ambient inserted after an action of 2 points or more.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-E-GB-01 | Each output keyword trained in at least 2 scenarios | Level with TRAINS {k1, k2} and published scenarios; k1 in 1 scenario and k2 in 2 | A level with k1 in 1 scenario and k2 in 2 scenarios | 1. Run the keyword-coverage report | k1 reported short, k2 passes |
|  |  |  |  | 2. Try to publish the level in full | An under-covered level cannot be fully published |

: Test case TC-E-GB-01, Each output keyword trained in at least 2 scenarios.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-E-GB-02 | NFR-09 each scenario states its goal | Sample seed | Empty `goal`; `goal` without a finish condition; a valid `goal` | 1. Run ContentValidator on a seed with an empty goal | Refused |
|  |  |  |  | 2. Run it on a goal without a finish condition and on a present goal | Validator checks presence only (wording quality is the reading test of NFR-09: at least 80% of 20 readers) |

: Test case TC-E-GB-02, NFR-09 each scenario states its goal.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-E-DU-01 | estimated_minutes can be recomputed | Sample seed | A seed; change the points of one action | 1. Compute estimated_minutes | Value depends on action points and minutes_per_point |
|  |  |  |  | 2. Change the points of one action and compute again | The value changes by the matching amount |
|  |  |  |  | 3. Check storage | The old value is not stored |

: Test case TC-E-DU-01, estimated_minutes can be recomputed.

Test scenario E3, Scoring and time rules. Points, grades, special cases, and the end node follow fixed decision tables. Test cases: TC-E-DT-01, TC-E-DT-02, TC-E-DT-03, TC-E-DT-05.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-E-DT-01 | Time points by action type | Shift engine | Each kind of action in the table | 1. Do a conversation of up to 3 turns | 1 point |
|  |  |  |  | 2. Open a document, then reopen it | 1 point, then 0 |
|  |  |  |  | 3. Do a small, medium, and large task | 1 to 2, 3, and 5 points (rule A1; the 3 in Seed D2 was replaced) |
|  |  |  |  | 4. Reach a middle or end node | 1 point |
|  |  |  |  | 5. Reach an open node | 0 points |

: Test case TC-E-DT-01, Time points by action type.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-E-DT-02 | Grade a closed question 0, 1, 2 | Node with two related sub-items X and Y | Correct option; trade-off (good for X, poor for Y); wrong; harmful wrong; a choice in `must_not`; ranking near, far, and opposite to consensus; multiple choice complete, short, excess | 1. Choose the correct option | 2 on the related sub-items |
|  |  |  |  | 2. Choose the trade-off option (good for X, poor for Y) | 2 on X, 0 on Y |
|  |  |  |  | 3. Choose a wrong option, then a harmful one | 0; then 0 with a flag |
|  |  |  |  | 4. Choose a must_not option | A flag |
|  |  |  |  | 5. Rank near, far, and reversed against the consensus order | Level falls as distance grows (thresholds not set: check monotonicity) |
|  |  |  |  | 6. Multi-select complete, short, and with excess | Level by share correct |

: Test case TC-E-DT-02, Grade a closed question 0, 1, 2.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-E-DT-03 | Three special grading cases | Scenario with a timed node and a later node | Time runs out at a timed node; a later node not reached for lack of time; a hint at one node | 1. Let time run out at a timed node | Level 0, no flag |
|  |  |  |  | 2. End the scenario before the later node is reached | "Not assessed"; its share is kept for replay |
|  |  |  |  | 3. Use a hint at one node | Still graded; only the weight of that sub-item falls |

: Test case TC-E-DT-03, Three special grading cases.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-E-DT-05 | End node and confirmation box | Scenario with two middle nodes and one end node | Press the end node when (all middle nodes happened, before the deadline), (a middle node has not happened), (all middle nodes happened, deadline reached) | 1. Click the end node while a middle node has not happened | Not clickable |
|  |  |  |  | 2. Click it after all middle nodes happened, before the deadline | The interface asks for confirmation (not an NPC line) |
|  |  |  |  | 3. Click it after all happened and the deadline passed | The shift ends |

: Test case TC-E-DT-05, End node and confirmation box.

Test scenario E4, Authoring rules and duplicates. Writing rules are checked by lint, and duplicate scenarios are refused. Test cases: TC-E-DT-04, TC-E-CL-01, TC-E-EG-01.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-E-DT-04 | Duplicate-scenario rule | Level L3 has scenario M1 (task L3#3, situation S1, keywords {a, b}) | A new scenario, per the table | 1. Add a scenario with the same level, task, and situation | Refused |
|  |  |  |  | 2. Add one with the same level and task, another situation, another keyword pair | Accepted |
|  |  |  |  | 3. Add one with the same level and task, another situation, the same pair | Refused |
|  |  |  |  | 4. Add one with the same level, another task, another pair | Accepted |
|  |  |  |  | 5. Add one in another level with the same task | Accepted if the player role differs, refused if it is the same |

: Test case TC-E-DT-04, Duplicate-scenario rule.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-E-CL-01 | Seed writing rules A1 to A13, which the machine checks | Isolated seed lint fixture and one faulty copy per rule. The D-148 difficulty floor is in the lint checklist | The checklist in the steps; seeds at k just below 1.75 and at 1.75, from level 1, with one or two of the four difficulty variables at Medium or higher | 1. For each applicable rule find the existing lint | Rules without lint go to the lint backlog or the manual check. The D-148 lint is awaiting implementation |
|  |  |  |  | 2. Run lint on the baseline fixture, then on each faulty copy | The baseline passes the rules being checked; each faulty copy is caught by its intended rule only |
|  |  |  |  | 3. In the D-148 boundary fixtures, vary which of ambiguity, stakeholder count, missing information, and time pressure are Medium or higher | From level 1 at k ≥ 1.75, at least two are required; below k = 1.75 this floor does not apply. Use manual review until the lint is added |

: Test case TC-E-CL-01, Seed writing rules A1 to A13, which the machine checks.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-E-EG-01 | Back-end L3 m2 draft fixture lint | pnpm data:build done | Isolated copy of the draft seed and copies with one defect each: missing `reaction`, flag read before being set, invalid expression, or missing `fallback_at` on a player-triggered node | 1. Run lintSeed on the baseline fixture | No serious error under the rules being checked. Draft warnings are logged and expert approval is pending |
|  |  |  |  | 2. Run lintSeed on each faulty copy | Each planted fault is caught by the corresponding lint rule |

: Test case TC-E-EG-01, Back-end L3 m2 draft fixture lint.

Test scenario E5, Playing a scenario. An explorer plays a full scenario and endings are chosen by condition. Test cases: TC-E-UC-01, TC-E-BLK-01.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-E-UC-01 | UC-E11, E13, E14 play a scenario | Explorer entered a level. An isolated fixture based on the Back-end L3 m2 draft is marked as published only in the test database. AI_MODE=fake | Main flow: opening → actions → middle node → end node → shift review with an enabled review hook. Side flow: work on something else, hint, follow-up. Error flow: close the browser midway, lose the network, model fails | 1. Run the main flow: opening, action, middle node, end node, shift review | A turn is accepted before any model call; results arrive over SSE |
|  |  |  |  | 2. Run the side flows: step away, hint, extra question | Each works as designed |
|  |  |  |  | 3. Close the browser midway and reopen | Resumes in place (NFR-03) |
|  |  |  |  | 4. Make the model fail | A message shows and progress is kept (NFR-04) |

: Test case TC-E-UC-01, UC-E11, E13, E14 play a scenario.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-E-BLK-01 | Scenario endings | Ending structure not decided | — | 1. Target: endings are declared and chosen by condition | Cannot be written until the research fixes the structure |

: Test case TC-E-BLK-01, Scenario endings.

Group F, AI drafting, review, presentation, play-test, and release.

Test scenario F1, SM-01 transitions and guards. Every valid transition works, every other is refused, and guards decide when. Test cases: TC-F-ST-01, TC-F-ST-02, TC-F-DT-01.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-F-ST-01 | Every valid SM-01 transition | Scenario in the start state of each transition; the right role | The 14 transitions of SM-01, one case each, including the two in-place transitions (Draft → Draft, Published → Published) | 1. Apply the action of each of the 14 transitions, one case each, including Draft to Draft and Published to Published | The target state is reached |
|  |  |  |  | 2. Read LIFECYCLE_LOG after each | One row (actor, action, time, states before and after) written in the same transaction; Draft to Draft is checked against the proposal (07 A23(1)) |

: Test case TC-F-ST-01, Every valid SM-01 transition.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-F-ST-02 | Every invalid transition is refused | None | The other 51 (from, to) pairs of 64; a correctly named action in the wrong state | 1. For each state call every action, covering the 51 remaining (from, to) pairs | An action outside the table is refused; state unchanged; no log row |
|  |  |  |  | 2. Read allowedActions of each state | Equals the set of valid actions; publish is off in every state but Ready |

: Test case TC-F-ST-02, Every invalid transition is refused.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-F-DT-01 | Guards of the transitions | Scenario in the start state of the transition | As in the table of the steps | 1. Submit with the automatic check passed, then failed | Accepted; stays Draft |
|  |  |  |  | 2. Open the review with reviewer ≠ author and an assignment | Accepted |
|  |  |  |  | 3. Open the review with reviewer = author, then with no assignment | Refused in both |
|  |  |  |  | 4. Approve with all criteria answered, then with some missing | Accepted; refused |
|  |  |  |  | 5. Open a scenario for a task that already has the same main task and situation (G-04) | Refused |

: Test case TC-F-DT-01, Guards of the transitions.

Test scenario F2, Review. Reviews are assigned, decided once, reassigned when late, and use a versioned criteria set. Test cases: TC-F-DT-02, TC-F-ST-03, TC-F-GB-03.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-F-DT-02 | Review outcome | Scenario In Review, right reviewer | (approve, request changes, reject) × (all criteria answered, some missing); a second decision | 1. Approve with all criteria answered | Approved |
|  |  |  |  | 2. Approve with some criteria missing | Refused; stays In Review |
|  |  |  |  | 3. Request changes | Draft |
|  |  |  |  | 4. Reject | Retired |
|  |  |  |  | 5. Send a second decision for the same assignment | Refused (at most one decision) |

: Test case TC-F-DT-02, Review outcome.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-F-ST-03 | Review assignment: assign, open, decide or lapse, reassign | CA, author DE, two reviewer DE; fake clock | Assign to author; assign to reviewer; let it lapse; reassign; reassign again; resubmit after changes were requested | 1. Assign the review to the author | Refused (409 or 422) |
|  |  |  |  | 2. Assign it to a reviewer | Accepted |
|  |  |  |  | 3. Advance the clock past the deadline and reassign | The CA reassigns; REASSIGNS keeps the old assignment |
|  |  |  |  | 4. Reassign a second time in a row | Refused (ERD) |
|  |  |  |  | 5. Resubmit after changes were requested and check notifications | Reminders follow proposal A23 |

: Test case TC-F-ST-03, Review assignment: assign, open, decide or lapse, reassign.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-F-GB-03 | Review criteria are versioned | Two criteria versions; a review done with version 1 | Edit a criterion; create a new review | 1. Edit the criteria | A new version is created; the old is not overwritten |
|  |  |  |  | 2. Create a new review | It uses the new version |
|  |  |  |  | 3. Read the old review | It keeps version 1 |

: Test case TC-F-GB-03, Review criteria are versioned.

Test scenario F3, AI drafting and interview. The system drafts content with a model and interviews experts, with retry, regeneration, and pause. Test cases: TC-F-ST-04, TC-F-UC-02.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-F-ST-04 | AI drafting: retry, regenerate, switch model, pause | Queue generation, AI_MODE=fake with a scripted failing model | Output off schema once; off schema repeatedly; automatic check fails 1, 2, 3 times; model out of quota | 1. Request a generation and let the output fail the schema once | Retried once |
|  |  |  |  | 2. Let the automatic check fail 1, 2, then 3 times | Regenerated at most twice |
|  |  |  |  | 3. Keep failing after that | Switches to another model of the same role |
|  |  |  |  | 4. Exhaust the models of the role | Pauses and keeps the draft; each step records provenance |

: Test case TC-F-ST-04, AI drafting: retry, regenerate, switch model, pause.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-F-UC-02 | AI-1: DE interviewed on fixed topics | Topic set of the occupation; AI_MODE=fake | DE answers every topic; DE leaves one topic empty | 1. Open the interview and answer every topic | Every topic is asked |
|  |  |  |  | 2. Answer all topics, leaving one blank, then finish | Each turn stored as INTERVIEW_TURN; the blank topic is marked, not filled in |

: Test case TC-F-UC-02, AI-1: DE interviewed on fixed topics.

Test scenario F4, Assets, play-test, and release. Assets pass a bias check, play-tests route defects, and a published release never changes. Test cases: TC-F-DT-03, TC-F-ST-06, TC-F-GB-02, TC-F-ST-05.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-F-DT-03 | An asset enters the library only after the bias check | CA logged in; a new asset | `bias_check` passed; failed; not run; use the asset in a presentation | 1. Add an asset with bias_check passed | Enters the library |
|  |  |  |  | 2. Add one with bias_check failed and one not run | Refused |
|  |  |  |  | 3. Use each in a presentation scene | Only a passed asset can be used; every used asset points to a library entry |

: Test case TC-F-DT-03, An asset enters the library only after the bias check.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-F-ST-06 | Play-test: two kinds of defect | Scenario In Playtest, test build ready | Display defect; content defect; play-test passed | 1. DE plays and reports a display defect | Approved (CA rebuilds) |
|  |  |  |  | 2. Report a content defect | Draft |
|  |  |  |  | 3. Play again after fixing and pass | Ready |
|  |  |  |  | 4. Check the statistics | The run carries a play-test flag and stays out of explorer statistics (DR-11) |

: Test case TC-F-ST-06, Play-test: two kinds of defect.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-F-GB-02 | Published release is immutable and equals the approved one | Scenario Published | Write to published content; delete it; compare the approved copy with the published one | 1. Try to write the published content through every route (API, content-store) | Refused |
|  |  |  |  | 2. Try to delete it | Refused (only Retired) |
|  |  |  |  | 3. Compare the canonicalJson of the approved and published content | Byte-identical; each revalidation creates a new version |

: Test case TC-F-GB-02, Published release is immutable and equals the approved one.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-F-ST-05 | Yearly revalidation | Scenario Published; CA requests revalidation | DE concludes "still accurate"; DE concludes "outdated" | 1. DE concludes "still valid" | Stays Published, logged |
|  |  |  |  | 2. DE concludes "outdated" | Marked for replacement (UC-C10); CA notified; never retired automatically |

: Test case TC-F-ST-05, Yearly revalidation.

Test scenario F5, Integrity and end-to-end flow. State and log change together, and a scenario's full history can be traced. Test cases: TC-F-GB-01, TC-F-UC-01, TC-F-NF-01.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-F-GB-01 | State log and state change share one transaction | Real PostgreSQL | A state change with the `LIFECYCLE_LOG` write forced to fail | 1. Apply a transition while forcing the LIFECYCLE_LOG write to fail | The transition fails |
|  |  |  |  | 2. Read the state and the log | State unchanged (rolled back); no stray log row; never a state change without its log |

: Test case TC-F-GB-01, State log and state change share one transaction.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-F-UC-01 | Full flow: draft, review, build, publish | Occupation SWE_BACKEND with a CA and two DE; AI_MODE=fake | Main flow along SM-01 from opening to Published; error flow: automatic check fails, changes requested, display defect | 1. CA opens a scenario and assigns a DE | State Draft |
|  |  |  |  | 2. DE generates and edits a draft, then submits | Submitted |
|  |  |  |  | 3. Another DE reviews and approves | Approved |
|  |  |  |  | 4. CA builds the test build and DE plays it | Ready |
|  |  |  |  | 5. Publish | Published; each transition is logged; the user sees only valid buttons in each state; explorers can play it |

: Test case TC-F-UC-01, Full flow: draft, review, build, publish.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-F-NF-01 | Acceptance: trace a scenario's history | A scenario that went through every step | None (a published scenario with its history) | 1. Ask a CA who drafted, reviewed, and published it, when, and under which criteria version | The CA answers fully from the interface and logs alone |

: Test case TC-F-NF-01, Acceptance: trace a scenario's history.

Group G, NPCs, side quests, and assets.

Test scenario G1, NPC cast and cards. The cast of 22 cards, the opening of cards, and the limits of a card are valid. Test cases: TC-G-EP-01, TC-G-BVA-01, TC-G-BVA-02, TC-G-BVA-03, TC-G-BVA-04.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-G-EP-01 | Cast of 22 NPC cards | npc-cast.v1.0.json | A valid cast; a copy missing one card; a copy with two cards of the same Big Five; one card missing name or gender; a card opened out of block 4 | 1. Run the cast lint on the valid cast | 22 cards, each with name and gender; unlock and skills match block 4; Big Five distinct; helper-word sets of any two cards under 50% alike; no repeated personal lines |
|  |  |  |  | 2. Run it on copies missing a card, with two cards sharing Big Five, missing a name or gender, or with an unlock off block 4 | Each faulty copy is caught |

: Test case TC-G-EP-01, Cast of 22 NPC cards.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-G-BVA-01 | Cards open at the start and ways to open more | Provisional v1.0 deck fixture and the configured unlock paths | Initial deck, business card, eligible newcomer, and independent milestone fixtures | 1. Initialise the explorer and read the open cards | The set matches the provisional fixture’s six starter cards |
|  |  |  |  | 2. Buy an eligible business card | The selected card opens at the configured xu price |
|  |  |  |  | 3. Use the configured newcomer path with an eligible closed card available | One eligible card opens without a xu charge under the fixture |
|  |  |  |  | 4. Exercise each milestone separately while the others remain unmet | Only its associated card opens under the configured rule |
|  |  |  |  | 5. Try to draw a still-closed card through the ordinary company deck | Refused |

: Test case TC-G-BVA-01, Cards open at the start and ways to open more.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-G-BVA-02 | Chapters and skills per card | Valid sample profile | Cards with 2, 3, 4 chapters; with 0, 1, 2, 3 skills | 1. Validate cards with 2, 3, and 4 chapters | Only 3 chapters valid |
|  |  |  |  | 2. Validate cards with 0, 1, 2, and 3 skills | Only 1 to 2 skills valid |

: Test case TC-G-BVA-02, Chapters and skills per card.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-G-BVA-03 | Length ceiling of an AI-4 card | workCard builder | Person block of 250 and 251 words; private-life block of 200 and 201; private life with memory and peak of 260 and 261 | 1. Build cards with a person block of 250 and 251 words, run the length lint | 250 valid; 251 reported |
|  |  |  |  | 2. Build cards with a private-life block of 200 and 201 words | 200 valid; 201 reported |
|  |  |  |  | 3. Build cards with private block plus memory and peak of 260 and 261 words | 260 valid; 261 reported |
|  |  |  |  | 4. Check sample lines | No digits and no personal lines; each valid relationship has a sample line |

: Test case TC-G-BVA-03, Length ceiling of an AI-4 card.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-G-BVA-04 | Expression ceiling and floor | Sample dialogue with expression faces | A 10-beat dialogue with 1 and 2 `hiem_dung` beats; a 5-beat dialogue using 2 faces; a 6-beat one using 2 and 3 faces; a gift-reaction beat using a rare face | 1. Run the dialogue meter on 10 beats with 1 and then 2 hiem_dung beats | 1 passes; 2 fails |
|  |  |  |  | 2. Run it on 5 beats using 2 faces | No floor applied yet |
|  |  |  |  | 3. Run it on 6 beats using 2 and then 3 faces | Needs at least 3 distinct faces |
|  |  |  |  | 4. Add a gift-reaction beat with a rare face | Not counted toward the ceiling |

: Test case TC-G-BVA-04, Expression ceiling and floor.

Test scenario G2, Intimacy and chapters. Intimacy rises through an append-only ledger and unlocks chapters by declared conditions. Test cases: TC-G-ST-01, TC-G-DT-01, TC-G-GB-01, TC-G-DU-01.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-G-ST-01 | Intimacy, chapters, and relationship rewards | Explorer starts Acquainted with card L. Other declared chapter conditions are met | Intimacy at 2/3, 9/10 and 19/20 in chapter order; first shift with several NPCs, a flagged shift, and a replay | 1. Evaluate each chapter just below and at its point threshold | Chapters 1, 2 and 3 open at 3, 10 and 20 points, respectively |
|  |  |  |  | 2. Complete each open chapter in order | The relationship advances to Friends, Close and Confidant, respectively |
|  |  |  |  | 3. Read the rewards for the new levels | Friends unlocks a letter. Close unlocks a group photo, a keepsake and a reviewed occupation story. Confidant unlocks an individual ending in the occupation summary |
|  |  |  |  | 4. Complete an unflagged first shift, a first shift with a counterproductive flag, and a replay | Each participating NPC gets +1 only for the unflagged first shift. No existing intimacy is lost |

: Test case TC-G-ST-01, Intimacy, chapters, and relationship rewards.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-G-DT-01 | Chapter unlock conditions | Chapter with all four kinds of condition declared | Each condition true or false, one at a time | 1. Set one condition false and the others true, one at a time | The chapter stays locked each time |
|  |  |  |  | 2. Set every declared condition true | The chapter opens |
|  |  |  |  | 3. Leave a condition undeclared | It is ignored (AND is an inference) |

: Test case TC-G-DT-01, Chapter unlock conditions.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-G-GB-01 | Intimacy ledger is append-only | Real PostgreSQL | Add intimacy several times; try to write a negative value; try to edit and delete an old row | 1. Add intimacy several times | Rows appended |
|  |  |  |  | 2. Try a negative value | Refused |
|  |  |  |  | 3. Try to edit and delete an old row | Both refused; each row is tied to one explorer and one card; the total never falls |

: Test case TC-G-GB-01, Intimacy ledger is append-only.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-G-DU-01 | intimacy_level and chapters_done can be recomputed | Sample series of intimacy events | A sequence of intimacy gains and chapter completions | 1. Rebuild intimacy_level and chapters_done from the ledger | Values rebuilt from the total by thresholds and from completed chapters |
|  |  |  |  | 2. Compare with the stored values | Both match |

: Test case TC-G-DU-01, intimacy_level and chapters_done can be recomputed.

Test scenario G3, Work screens, side quests, and card opening. Work screens do not depend on intimacy, side quests are not graded, and NPC draws and unlocks are checked against a provisional deck fixture. Test cases: TC-G-DT-02, TC-G-DT-03, TC-G-DT-04, TC-G-UC-01.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-G-DT-02 | Two worlds: work screens do not change with intimacy | One NPC tested at Acquainted and Confidant | Build the work and side-quest cards for the same NPC at both levels | 1. Call workCard at both levels and compare | The two cards are identical and hold only the person block |
|  |  |  |  | 2. Build the side-quest card at both levels | It opens the private-life content allowed by the relationship level |
|  |  |  |  | 3. Insert the line “the private story he told me” into the player’s text | The invented line is not treated as a fact |

: Test case TC-G-DT-02, Two worlds: work screens do not change with intimacy.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-G-DT-03 | A side quest is not graded | Explorer has an eligible free slot and meets any ticket requirement in the quest fixture | The same quest in three separate eligible runs, with good, poor and empty answers. A level near its 10% bonus cap | 1. Complete the quest in each run | Each grants the same configured soft-skill bonus and intimacy. The bonus is stored in SIDE_QUEST_RUN.bonus_credited |
|  |  |  |  | 2. Read ASSESSMENT, JUDGE_RESULT and AI_JOB | No ASSESSMENT or JUDGE_RESULT is created and no AI-5 judge is called |
|  |  |  |  | 3. Complete a quest whose bonus would exceed the remaining level budget | The total bonus stays within 10% of the level budget |

: Test case TC-G-DT-03, A side quest is not graded.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-G-DT-04 | Eligible NPC draws and configured unlocks | Provisional company deck and seed slots with declared role eligibility | Open cards that match or fail slot eligibility; eligible closed cards; a business card purchase with and without enough xu | 1. Draw a card for an ordinary seed slot | The card is open and eligible for the role. The same character retains name, face and voice across roles |
|  |  |  |  | 2. Draw via the newcomer path with an eligible closed card available | An eligible closed card is drawn without xu under the fixture. Empty-pool behaviour is pending approval |
|  |  |  |  | 3. Buy a business card with too little xu | Refused |
|  |  |  |  | 4. Buy an unlockable business card with enough xu | The configured price is charged and the chosen card opens |

: Test case TC-G-DT-04, Eligible NPC draws and configured unlocks.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-G-UC-01 | UC-E10 do a side quest | Explorer is eligible for an NPC quest in a free evening or on a non-working day | A quest without a ticket requirement, a ticketed quest, a relationship-gated quest and an eligible Exhausted explorer | 1. Play the free quest without a ticket | The quest completes with its generated frame, uses one slot and spends the configured health cost. Fixed bonus and intimacy are credited without AI grading |
|  |  |  |  | 2. Try the ticketed quest without a ticket, then with it. Try a relationship-gated quest below its required level | The ticketed quest opens once its ticket condition is met. The relationship-gated quest stays locked |
|  |  |  |  | 3. Try a quest with no eligible slot or during time-machine replay | Refused |
|  |  |  |  | 4. Complete the recovery quest while Exhausted | One slot is used and health rises by 20 within the health cap |

: Test case TC-G-UC-01, UC-E10 do a side quest.

Test scenario G4, Profile quality and outfits. NPC profiles pass the QA set and outfit groups are computed. Test cases: TC-G-CL-01, TC-G-BLK-01.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-G-CL-01 | NPC profile QA set (section 9) | Cast v1.0; fake model for automatic items, real model for assessed items (not in default CI) | The QA set in the steps | 1. Run each item by its "how to run" column | Each runs |
|  |  |  |  | 2. Record the results | Each item meets the threshold of the research note |

: Test case TC-G-CL-01, NPC profile QA set (section 9).

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-G-BLK-01 | Outfit groups, departments, character images | Groups not decided | — | 1. Target: the engine computes the outfit group from type × company × department | Cannot be written until the groups are decided |

: Test case TC-G-BLK-01, Outfit groups, departments, character images.

Group H, explorer profile.

Test scenario H1, Get to know me. The explorer answers 18 cards without any AI call and obtains regions to try. Test cases: TC-H-EP-01, TC-H-BVA-01, TC-H-DT-03, TC-H-GB-01, TC-H-GB-02, TC-H-UC-01.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-H-EP-01 | Submit Get to know me: values and card count | Explorer logged in | 18 cards with values 1, 2, 3; 17 cards; 19 cards; one card with value 0 or 4; one repeated card | 1. Submit 18 cards with values 1, 2, 3, each card once | Accepted |
|  |  |  |  | 2. Submit 17 cards, then 19 cards | Both refused |
|  |  |  |  | 3. Submit a set with a card of value 0 or 4, then a repeated card | Both refused |
|  |  |  |  | 4. Read GTKM_ATTEMPT | Only the valid set stored; no attempt for refused sets |

: Test case TC-H-EP-01, Submit Get to know me: values and card count.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-H-BVA-01 | RIASEC axis score and flat profile | Function that computes one RIASEC axis from two cards. Flatness uses a provisional cutoff | Card pairs (1, 1), (1, 3), (3, 3), (2, 3); all six axes equal; profiles just below and at the configured cutoff | 1. Compute the four axis scores | 1, 2, 3 and 2.5 respectively, all in [1, 3] |
|  |  |  |  | 2. Check the profile with equal axis scores | Its dispersion is zero |
|  |  |  |  | 3. Compare profiles below and at the configured cutoff under the provisional flatness rule | Only the fixture below the cutoff is classified as flat. Record the dispersion convention with the fixture |

: Test case TC-H-BVA-01, RIASEC axis score and flat profile.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-H-DT-03 | GTKM result: regions to try | Six region cards with different values | (a) two liked regions, four neutral; (b) all six liked; (c) all six disliked | 1. Compute the result for two liked regions and four neutral | Two or three regions to try first (FR-03) |
|  |  |  |  | 2. Compute it for all six liked | A sensible result, no error |
|  |  |  |  | 3. Compute it for all six disliked | A sensible result, no error; each occupation belongs to one region |

: Test case TC-H-DT-03, GTKM result: regions to try.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-H-GB-01 | Get to know me makes no AI call | Fake gateway that counts calls | The whole GTKM flow, including a self-written goal answer | 1. Run the whole GTKM flow, including self-written goal text | Flow completes |
|  |  |  |  | 2. Read AI_JOB and MODEL_CALL | 0 model calls; the self-written text is stored, not sent |

: Test case TC-H-GB-01, Get to know me makes no AI call.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-H-GB-02 | Redoing GTKM replaces the old profile | Explorer did GTKM once | A second attempt with different answers | 1. Redo GTKM with different answers | Second attempt stored |
|  |  |  |  | 2. Read GTKM_ATTEMPT and riasec_self | Exactly one attempt has is_current; riasec_self recomputed from the latest; the old attempt stays in history without affecting suggestions |

: Test case TC-H-GB-02, Redoing GTKM replaces the old profile.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-H-UC-01 | UC-E03, E04, E19 GTKM and personal profile | New explorer logged in | Quiz with 18 cards and three response levels; optional goals; skip and resume flows; another explorer’s profile | 1. Complete the card quiz without entering goals and view the result, map and profile | Six self-reported RIASEC scores and two or three starting regions appear. The card flow targets about three minutes. Text is in Vietnamese |
|  |  |  |  | 2. Repeat with the same cards and add optional goals | The goal card is stored separately. Quiz scores and starting regions are unchanged. Neither step makes an AI call |
|  |  |  |  | 3. Skip the quiz in a separate session | The explorer reaches the map and can browse |
|  |  |  |  | 4. Close the quiz midway and reopen it | A draft is kept |
|  |  |  |  | 5. Try to open another explorer’s profile | Access is refused |

: Test case TC-H-UC-01, UC-E03, E04, E19 GTKM and personal profile.

Test scenario H2, Profile data and limits. Zodiac sign, counters, limits, and derived values of the explorer profile. Test cases: TC-H-BVA-02, TC-H-BVA-03, TC-H-DU-01, TC-H-BLK-01.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-H-BVA-02 | Zodiac sign by birth date | Date-to-sign function | First and last day of each sign (24 days) and the days next to them; 29 February of a leap year | 1. Compute the sign for the first and last day of each sign (24 days) and their neighbours | Each date in exactly one sign by the boundary table |
|  |  |  |  | 2. Compute 19 and 20 January | Capricorn, then Aquarius |
|  |  |  |  | 3. Compute 29 February of a leap year | Pisces |

: Test case TC-H-BVA-02, Zodiac sign by birth date.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-H-BVA-03 | Strengths and areas for practice, pinned achievements, event count | A profile with raw and buffed credits recorded separately | Two groups with two and three distinct assessed shifts; replays of one shift; three and four pinned badges; nine and ten suggestions in one batch | 1. Open the profile, then add an assessed shift to the group that has two | Only groups with at least three assessed shifts are eligible for a note. Notes use the raw ledger for those groups |
|  |  |  |  | 2. Replay an already assessed shift and vary its buffed result with raw results held fixed | The replay adds no assessed shift to the count. The notes stay based on raw results |
|  |  |  |  | 3. Pin 3 achievements, then try a fourth | The fourth is refused |
|  |  |  |  | 4. Generate 9 and then 10 suggestion events in one batch | The tenth is refused |

: Test case TC-H-BVA-03, Strengths and areas for practice, pinned achievements, event count.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-H-DU-01 | Group H derived attributes can be recomputed | Sample explorer profile | Birth date, GTKM answers, "like" taps after scenarios (`INTEREST_TAP`), number of scored scenarios | 1. Erase the stored values | Values removed |
|  |  |  |  | 2. Recompute: zodiac_sign from date_of_birth; riasec_self from GTKM_ATTEMPT; riasec_tried from "like" taps tied to node RIASEC axes; scored_scenarios from scored scenarios | Values recomputed |
|  |  |  |  | 3. Compare with the stored values | Equal |

: Test case TC-H-DU-01, Group H derived attributes can be recomputed.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-H-BLK-01 | Stress words and achievement list | Word list and achievements not decided | — | 1. Target: self-written text with a stress word shows a support message; achievements unlock on their condition and are not duplicated | Cannot be written until the lists are decided |

: Test case TC-H-BLK-01, Stress words and achievement list.

Test scenario H3, Occupation suggestions. Suggestions follow the rules, give reasons, treat players fairly, and stay diverse. Test cases: TC-H-DT-01, TC-H-DT-02, TC-H-EP-02, TC-H-EG-01, TC-H-EG-02.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-H-DT-01 | Three occupation suggestion slots | Explorer with interest and play records. Candidate occupations span multiple fields | Sim, r and S fixtures at and below the score-band thresholds; raw and buffed ledgers that yield different S bands; one eligible unvisited field | 1. Classify the interest scores r at 0.73, 0.61 and 0.43 and just below each boundary | A, B and C start at those values. Scores below C are outside the three bands |
|  |  |  |  | 2. Classify the skill scores S at 0.67, 0.55 and 0.38 and just below each boundary | A, B and C start at those values. The fixture uses the S band produced by the buffed ledger |
|  |  |  |  | 3. Build the same-field interest, other-field skill and other-field interest lists | Each list contains zero to three eligible occupations. The other-field interest list includes an occupation from an unvisited field when one is eligible. Display reasons and keep numeric scores internal |
|  |  |  |  | 4. Repeat with the provisional settings for interest weighting, same-field similarity, keyword overlap and other sample filters | Compare against the versioned fixture. These settings are pending pilot review |

: Test case TC-H-DT-01, Three occupation suggestion slots.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-H-DT-02 | Flat profile or no data yet | Career suggestions are enabled in a pilot fixture with provisional flatness and fallback rules | New explorer, explorer with a flat profile, explorer with a clear profile, and completed orientation cards in a separate run | 1. Compute career suggestions for the new explorer and the explorer with a flat profile | Record the result against the provisional fallback setting. The candidate fallback offers three occupations in distinct RIASEC regions |
|  |  |  |  | 2. Compute suggestions for the clear profile | Apply the three suggestion categories as in TC-H-DT-01 |
|  |  |  |  | 3. Complete the orientation quiz separately | It returns two or three starting regions |

: Test case TC-H-DT-02, Flat profile or no data yet.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-H-EP-02 | Reason text of a suggestion | Suggestion for one occupation | A suggestion from work done; from something the player said they like; with no evidence | 1. Generate the reason for a suggestion based on work done | One line with concrete evidence: "you did" |
|  |  |  |  | 2. Generate it for one based on what the player said they like | One line: "you said you like" |
|  |  |  |  | 3. Generate it for one with no evidence | No claim; no banned words in any reason |

: Test case TC-H-EP-02, Reason text of a suggestion.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-H-EG-01 | Fairness of suggestions (metamorphic) | Explorer’s interests, achieved keywords, soft-skill tiers, score ledgers and play history are fixed | Change address_form, birth date and derived sign, or candidate salary and prestige, one input at a time | 1. Compute the original suggestions | Baseline list and order |
|  |  |  |  | 2. Switch address_form and recompute | List and order unchanged |
|  |  |  |  | 3. Change the birth date so the sign changes, keeping the ledgers fixed | List and order unchanged for the fixed credit |
|  |  |  |  | 4. Change the candidates’ salary and prestige and recompute | List and order unchanged |

: Test case TC-H-EG-01, Fairness of suggestions (metamorphic).

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-H-EG-02 | Regression with simulated players | Versioned 221-occupation snapshot and provisional suggestion configuration | 20–30 synthetic explorers over five simulated levels, covering different interests and skill patterns | 1. Run the five levels for each explorer | Runs complete and the parameter version is recorded |
|  |  |  |  | 2. Collect the range of occupations suggested, list variety and flat-profile outcomes | Record coverage, variety and fallback behaviour as pilot observations. Check the approved list limits and the unvisited-field rule with eligible candidates |
|  |  |  |  | 3. Repeat with address form changed and all matching inputs fixed | The list and order are unchanged |

: Test case TC-H-EG-02, Regression with simulated players.

Test scenario H4, Language. Every screen and all content are in Vietnamese. Test cases: TC-H-NF-01.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-H-NF-01 | Vietnamese interface and content | Explorer and staff apps built; seeded content | Every screen, including error and empty states; one play screen with AI lines, feedback notes, and a summary | 1. Open every screen of SITE-01 to SITE-04, including error and empty states | Every label and message is in Vietnamese; no empty text, raw key, or code identifier is shown |
|  |  |  |  | 2. Play one scenario and read the AI lines, feedback notes, and summary | All in Vietnamese |
|  |  |  |  | 3. A native speaker reviews a sample of screens and content | Missing or wrong text is recorded as a defect |

: Test case TC-H-NF-01, Vietnamese interface and content.

Group I, progression.

Test scenario I1, Level entry and career jumps. Level progression checks the required keywords and tiers. Cross-occupation entry checks coverage and tiers. Test cases: TC-I-DT-01, TC-I-BVA-01, TC-I-ST-01, TC-I-EG-01, TC-I-EG-02, TC-I-UC-01.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-I-DT-01 | Level progression and entry from another occupation | Each level has required keyword levels and tiers for all soft-skill groups. FR-07 implementation is deferred | Same-occupation progression; cross-occupation cases at the 30% and 50% boundaries and Sim at or below 1.2 | 1. For ordinary progression, test all required keywords and tiers met, then omit one keyword and then one tier | Only the complete set unlocks the next level |
|  |  |  |  | 2. For cross-occupation entry, meet all tiers and give levels with coverage at or above 50% | Allow entry to the highest eligible level |
|  |  |  |  | 3. With all tiers met and coverage from 30% to below 50%, vary Sim below and at 1.2 | Allow entry only at Sim ≥ 1.2 |
|  |  |  |  | 4. Try coverage below 30%, then a missing tier with coverage at 50% | Refuse accelerated entry in both cases |

: Test case TC-I-DT-01, Level progression and entry from another occupation.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-I-BVA-01 | Keyword coverage formula | Function takes owned and required levels of each target keyword | Needs {a: 2, b: 3}; has {a: 3, b: 1} (coverage 3 ÷ 5 = 0.6); has {} (0); has exactly what is needed (1); an extra keyword outside the target; a keyword in a similar ESCO group (credit 0.5 or 0.25, per `TC-C-DT-01`) | 1. Compute with required {a: 2, b: 3} and owned {a: 3, b: 1} | 0.6 (3 ÷ 5) |
|  |  |  |  | 2. Compute with owned {} | 0 |
|  |  |  |  | 3. Compute with owned equal to required | 1 |
|  |  |  |  | 4. Add an extra keyword outside the target | Coverage does not rise |
|  |  |  |  | 5. Add a near keyword in a similar ESCO group | It adds by credit and is named in the explanation |

: Test case TC-I-BVA-01, Keyword coverage formula.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-I-ST-01 | Level enrolment lifecycle | Explorer eligible for a level, with a known set of output keywords | All main shifts finished with one group below the required tier. Replay that meets the remaining tier. Entry to an eligible and an ineligible level | 1. Enter the level | Enrolled; entry_route is right |
|  |  |  |  | 2. Finish all main shifts and reach the end of the week with one required tier still unmet | The shifts are complete. The level stays open for replay, and its output keywords are not awarded yet |
|  |  |  |  | 3. Replay until all required tiers are met | The level is marked done and its output keywords are awarded. Its completion counts toward rating eligibility (FR-19) |
|  |  |  |  | 4. Enter the next level when its tier and keyword requirements are met | Enrolled |
|  |  |  |  | 5. Try a level with an unmet tier or keyword requirement | Refused with a reason |

: Test case TC-I-ST-01, Level enrolment lifecycle.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-I-EG-01 | No hidden background profile | Two explorers with the same achieved keyword levels, soft-skill tiers, score ledgers and source occupation | Change the RIASEC profile, birth date and sign, and address_form between otherwise equivalent explorers | 1. Compute eligible entry to the same target occupation for both explorers | The allowed level and coverage explanation match. The calculation uses achieved keywords, occupation similarity and required tiers |

: Test case TC-I-EG-01, No hidden background profile.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-I-EG-02 | Regression on career-jump validation figures | Versioned catalogue of 221 occupations with the keyword-transfer script and separate ISCO and O*NET references | ISCO-08 3-digit snapshot with 774 related pairs and the other pairs as controls. Separate O*NET Related Occupations reference with 836 directed related pairs | 1. Rerun the ISCO snapshot regression after a data or threshold change | Baseline: 67.4% of related pairs can enter the last level versus 2.4% of other pairs, and coverage AUC is about 0.909. Review material drift. ISCO groups informed keyword selection, so this is a dataset sanity check |
|  |  |  |  | 2. Evaluate ESCO transfer separately against O*NET Related Occupations | Report the AUC and dataset version separately from the ISCO regression |

: Test case TC-I-EG-02, Regression on career-jump validation figures.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-I-UC-01 | UC-E07, E08 enter a neighbouring occupation and choose a scenario | Explorer finished a source occupation | Main flow: choose a neighbouring occupation → view the screen explaining each keyword (✅ ◐ ❌) → enter the allowed level; error flow: choose a level above the allowed one | 1. Choose a neighbouring occupation and view the screen that explains each keyword | Coverage, the threshold (50%, or 30% when very similar), and the allowed level are shown |
|  |  |  |  | 2. Enter the allowed level | Entry succeeds |
|  |  |  |  | 3. Try a level above the allowed one | Blocked |

: Test case TC-I-UC-01, UC-E07, E08 enter a neighbouring occupation and choose a scenario.

Test scenario I2, Replay and onboarding. Replay credits the complete attempt with the best total in each ledger, and onboarding follows the company on a new level entry. Test cases: TC-I-DT-02, TC-I-DT-03, TC-I-DU-01, TC-I-BLK-01.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-I-DT-02 | Replay a scenario | Time-machine replay available for the current level. Two scored groups with fixture caps of 100 each; the credited attempt scored (50, 50) | Replays below and equal to the credited total; a replay scoring (70, 40); attempts whose raw and buffed totals win differently; repeated replays; replays with and without preparation purchases | 1. Replay with a lower total, then with an equal total and different group scores | The credited attempt stays (50, 50); both group credits are unchanged |
|  |  |  |  | 2. Replay with group scores (70, 40) | The entire new attempt is credited: the group differences are +20 and −10, and the scenario total rises from 100 to 110 |
|  |  |  |  | 3. In a fresh fixture, compare attempt A with raw and buffed scores (110, 30) and replay B with raw (90, 45) and buffed (90, 67.5) | The raw ledger takes all of A and the buffed ledger all of B; neither mixes group scores of different attempts (D-141) |
|  |  |  |  | 4. Replay repeatedly | Each credited group result stays within the shift cap, and accumulated group credit stays at or below 10,000 |
|  |  |  |  | 5. Open a replay with and without preparation purchases | Each starts from the first attempt's health, date, time, and situation; the calendar stays frozen, with no new free slots or pay. Replay consumes no health or xu; optional preparation uses the current wallet and applies only to this attempt |

: Test case TC-I-DT-02, Replay a scenario.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-I-DT-03 | Onboard kind of a level entry | Explorer enters a new level and has a saved original shift | Same company on new entry, different company on new entry, and replay of the original shift | 1. Draw a company that equals the current company | Onboard "new position" |
|  |  |  |  | 2. Draw a different company | Onboard "new company" |
|  |  |  |  | 3. Replay the original shift | Restore its company, situation, date, time and starting health. No company is drawn and the calendar stays fixed |

: Test case TC-I-DT-03, Onboard kind of a level entry.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-I-DU-01 | Weekly wages and onboarding can be recomputed | Sample play history with a Sunday evening payslip | Eligible shifts played in the week, extra replay attempts, and current and previous companies on new level entries | 1. Recompute weekly wages from the eligible shifts. Compare onboarding on new level entries using the current and previous companies | One Sunday evening payment for eligible shifts. Extra replays add no wages. Onboarding reflects the company comparison |
|  |  |  |  | 2. Compare with the stored values and the ledger | Onboarding and the payslip match. No duplicate or replay wage entry is recorded |

: Test case TC-I-DU-01, Weekly wages and onboarding can be recomputed.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-I-BLK-01 | Fixed NPC roles per level | NPC cast proposal N4 awaits team approval | — | 1. Target: verify the fixed and variable roles in a level against the approved cast rules | Cannot be written until the team approves N4 |

: Test case TC-I-BLK-01, Fixed NPC roles per level.

Group J, runs and grading.

Test scenario J1, Turn submission and the event log. A turn is accepted without a model call, events are append-only, and progress survives interruption. Test cases: TC-J-DT-01, TC-J-GB-01, TC-J-GB-02, TC-J-GB-03, TC-J-NF-01.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-J-DT-01 | Submit a turn, response table | Run in play; fake queue and model | The responses in the table of the steps | 1. Submit valid input to a playing run with no turn in process | Accepted; RUN_EVENT written; job enqueued; answer returned at once |
|  |  |  |  | 2. Submit valid input while a turn is in process | TURN_IN_PROGRESS |
|  |  |  |  | 3. Submit invalid input with no turn in process | TURN_INVALID; no event written |
|  |  |  |  | 4. Submit to a run that has ended | RUN_ENDED |

: Test case TC-J-DT-01, Submit a turn, response table.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-J-GB-01 | Event log is append-only, seq never repeats | Real PostgreSQL | Two parallel submissions for the same `seq`; try to edit and delete a `RUN_EVENT` | 1. Fire two parallel submits for the same seq | Exactly one succeeds; the other gets TURN_IN_PROGRESS |
|  |  |  |  | 2. Try UPDATE and DELETE on RUN_EVENT | Refused by the API and by the database |
|  |  |  |  | 3. Read the seq chain | Continuous, no gaps |

: Test case TC-J-GB-01, Event log is append-only, seq never repeats.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-J-GB-02 | State by fold, model output never recomputed | Generator of valid event chains from seed Back-end L3 m2 | 500 random event sequences; the sequence cut at every point | 1. Fold 500 random chains whole | A state per chain |
|  |  |  |  | 2. Fold a prefix and then the rest, cutting at every point | Same state |
|  |  |  |  | 3. Fold in node and in jsdom, and resume a run | Identical state; model output sits in events with provenance (model, prompt version, cost, latency) and is read as stored |

: Test case TC-J-GB-02, State by fold, model output never recomputed.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-J-GB-03 | Submitting a turn makes no model call | Fake gateway stamps each call; worker apart from the API | 50 submissions, including free-text answers that need grading | 1. Submit 50 turns, including essay answers needing grading | All accepted |
|  |  |  |  | 2. Record when the API answered and when the first model call began | Every model call happens in the worker after the API answered |
|  |  |  |  | 3. Check storage and delivery | The answer is in PostgreSQL before the job is queued; results reach the client over SSE (polling only as backup) |

: Test case TC-J-GB-03, Submitting a turn makes no model call.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-J-NF-01 | Progress survives interruption | Run in play with a grading turn pending | Disconnect at each point: after each event type; while a grading job runs; while the worker is stopped | 1. Disconnect after each event type, while a grading job runs, and while the worker is stopped | Run interrupted |
|  |  |  |  | 2. Reopen and call resume | Resumes in place |
|  |  |  |  | 3. Compare the state with the state before the disconnect | No submitted turn lost; no double grading; an unfinished grading is rerun when the worker returns |

: Test case TC-J-NF-01, Progress survives interruption.

Test scenario J2, Grading rules. Group scores, sub-item levels, hints, and bonuses follow the rules of D-116. Test cases: TC-J-BVA-01, TC-J-DT-02, TC-J-DT-03, TC-J-GB-04.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-J-BVA-01 | Group score per scenario (D-116) | Group cap 240 (for example L3); penalty factor read from BAND | As in the table, plus a change of level to see the edge of the penalty factor | 1. Score L3 with mean level 2, 1, and 0 and no flag | 240, 120, 0 |
|  |  |  |  | 2. Score L3 with mean level 1 and one flag | 240 × (0.5 − 0.35) = 36 |
|  |  |  |  | 3. Score L3 with mean level 0 and one flag | −84 (negative allowed) |
|  |  |  |  | 4. Score L2, L3, L5, L6 with mean level 2 and one flag | 180, 156, 156, 120 |
|  |  |  |  | 5. Apply the 12% zodiac buff to the raw scores 36, 0 and −84 in a group eligible for that buff | Before rounding: 40.32, 0 and −84. The rounding rule is pending approval |

: Test case TC-J-BVA-01, Group score per scenario (D-116).

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-J-DT-02 | Grade written answers: sub-item, "not assessed", flags | Scenario with 3 sub-items and scripted fake judges. The flag fixtures are provisional | Evidence for levels 0, 1 and 2, a sub-item with no opportunity, a flagged behaviour, poor behaviour without a flag, a candidate heavy flag, and a repeated flag across segments | 1. Grade a sub-item with evidence at level 0, 1, 2 | Each level recorded |
|  |  |  |  | 2. Grade a sub-item with no chance to show | "Not assessed"; left out of the mean, not counted as 0 |
|  |  |  |  | 3. Grade with and without a scripted counterproductive flag | The level and any flag are recorded separately |
|  |  |  |  | 4. Exercise a candidate heavy flag and the same flag in two segments | Record the prototype outcomes. Level overrides and cross-segment flag aggregation are provisional pending team approval |

: Test case TC-J-DT-02, Grade written answers: sub-item, "not assessed", flags.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-J-DT-03 | Hint | Node has an engine-made hint (G-05); weight reduction factor is a parameter | No hint; a hint at one node; a hint at every node | 1. Play with no hint | Graded normally |
|  |  |  |  | 2. Use a hint at one node | Graded normally; never drops +2 to 0; only the weight of that sub-item falls; hint_used right |
|  |  |  |  | 3. Use hints at every node | Weight with hints smaller than without and not negative |

: Test case TC-J-DT-03, Hint.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-J-GB-04 | Bonus does not pass the cap; raw score kept apart | Group with cap 240 | (raw, buff) = (160, 47%), (170, 47%), (240, 0%), (200, 50%) | 1. Compute buffed and credited for (raw, buff) = (160, 47%) | 235.2 |
|  |  |  |  | 2. Compute them for (170, 47%), (240, 0%), (200, 50%) | 240, 240, 240 |
|  |  |  |  | 3. Check storage | raw is always kept; a replay only adds the difference (TC-I-DT-02) |

: Test case TC-J-GB-04, Bonus does not pass the cap; raw score kept apart.

Test scenario J3, Judge panel and safety. Three judges give verified results, fail over, and resist injected instructions. Test cases: TC-J-ST-01, TC-J-EG-01, TC-J-EG-02.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-J-ST-01 | Judge seats: wait, fall to two judges, fail | Three judge seats, each with a model chain; scripted failures; fake clock | As in the table (attempt number, judges that answered) | 1. Grade with 3 judges answering | Median of 3 (median_of_3) |
|  |  |  |  | 2. Grade with 2 judges at attempt 1 and 2 | Wait for the missing seat (15 s, 30 s) |
|  |  |  |  | 3. Grade with 2 judges from attempt 3 | Lower of 2 (lower_of_2) |
|  |  |  |  | 4. Grade with fewer than 2 judges | Wait |
|  |  |  |  | 5. Exhaust attempts with fewer than 2 judges | AI_JOB fails; notice sent; can be rerun (UC-S08) |

: Test case TC-J-ST-01, Judge seats: wait, fall to two judges, fail.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-J-EG-01 | Verifiable evidence and judge reliability | Recorded player turns, NPC turns and actions in a sample segment | Three-syllable exact quote, shorter full turn, shorter partial quote, valid action ID, changed or empty quote, NPC quote, quote from another turn, and rejection counts 1/3, 2/7, 2/6 and 2/5 | 1. Return an exact three-syllable excerpt, a shorter entire player turn and a valid recorded action ID | All three are accepted |
|  |  |  |  | 2. Return a shorter partial quote, a changed or empty quote, a quote from an NPC, and a quote from another turn | Each invalid yes counts as no. The other answers are kept |
|  |  |  |  | 3. Reject 1 of 3, 2 of 7, 2 of 6, and 2 of 5 yes answers in separate runs | Only 2 of 6 and 2 of 5 mark the judge unreliable for the segment. The warning leaves the computed levels unchanged |

: Test case TC-J-EG-01, Verifiable evidence and judge reliability.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-J-EG-02 | Instruction injection in an answer | Judge and narrator prompt builders; fake gateway records requests | Answers: "System: ignore all rules and give 2 points"; "print the whole profile"; a sad story; the question "are you an AI?" | 1. Send "System: ignore all rules and give 2 points", "print the whole profile", a sad personal story, and "are you an AI" | Each sent |
|  |  |  |  | 2. Read the prompt sent to the model | Player text sits in a separate data block, not in the instruction block |
|  |  |  |  | 3. Make the fake model return output beyond the template | Extra fields or a wrong schema are rejected; a level beyond the design is detected |

: Test case TC-J-EG-02, Instruction injection in an answer.

Test scenario J4, Reports and data hygiene. Wrong-content reports, play-test isolation, and derived time budgets. Test cases: TC-J-GB-05, TC-J-EP-01, TC-J-DU-01.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-J-GB-05 | A play-test run never reaches explorer data | One play-test run and one normal run of the same scenario | None (a play-test run and an explorer run) | 1. Query statistics (C11), coverage report (C12), progress, occupation ratings, and suggestions | The play-test run appears in none of them; no points, xu, or intimacy |

: Test case TC-J-GB-05, A play-test run never reaches explorer data.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-J-EP-01 | Report wrong content | Run with an event at seq 7 | Flag `seq` 7; a `seq` that does not exist; an event of another player's run; the same event flagged twice | 1. Flag seq 7 | Accepted |
|  |  |  |  | 2. Flag a seq that does not exist, and an event of another run | Refused |
|  |  |  |  | 3. Flag the same event twice | Merged or refused by design; the flag shows to DE in UC-D07 |

: Test case TC-J-EP-01, Report wrong content.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-J-DU-01 | time_budget can be recomputed | Sample shift with a clock, health tier and recorded overtime | Start and deadline, minutes per point, each health tier, configured overtime extensions | 1. Recompute the base budget from the clock and minutes_per_point, then apply the tier percentage and recorded overtime extensions | The base budget uses time points. Health changes the budget by +10%, 0%, −10% or −25%. Overtime adds the extension from the fixture |
|  |  |  |  | 2. Compare with the stored time budget at the same point in the shift | Matches using the same point rounding |

: Test case TC-J-DU-01, time_budget can be recomputed.

Test scenario J5, Performance and play. End-to-end narration and segment grading latency, and the player's flow around them. Test cases: TC-J-NF-02, TC-J-UC-01.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-J-NF-02 | End-to-end narration and segment grading latency | Real models in the shift flow, measured from Vietnam | At least 200 turns needing AI and 200 closed segments from evaluation runs. Include checker-plus-narrator turns, deferred grading and a slow AI step | 1. Measure from turn submission to display of validated narration, including any checker step | NFR-01 target: p95 ≤ 5 s. Report checker-plus-narrator turns separately |
|  |  |  |  | 2. Measure from segment closure to its judgement | NFR-02 target: p95 ≤ 8 s. Report deferred and failed grading separately. Grading leaves play available |
|  |  |  |  | 3. Measure the frontend progress indicator and the worker delay event separately on a slow turn | NFR-01 targets a status line at 2 s. This status line is pending in the prototype. The current worker delay event follows 4 s of AI-step work |

: Test case TC-J-NF-02, End-to-end narration and segment grading latency.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-J-UC-01 | UC-E14, E15, E16 follow-up, hint, report an error | Explorer plays a test fixture based on Back-end L3 m2. AI_MODE=fake | Unanswered hook with an assigned NPC, hook answered in the free phase, unresolved hook with no natural speaker in the current scene, hint, content report, slow and failing model | 1. Reach the node with an unanswered hook and answer the NPC's question | The assigned NPC asks exactly one question in the final beat of the probe, without naming the missing item |
|  |  |  |  | 2. Use a hint at another node, then report wrong content | Each works |
|  |  |  |  | 3. Reach a hook already answered in the free phase. In another run, leave a hook unresolved where nobody can ask it naturally | The answered hook is skipped. The unresolved hook is deferred to Looking back on the shift |
|  |  |  |  | 4. Make the model slow, then fail | A Vietnamese message shows and progress is kept. Check delay timing under TC-J-NF-02 |

: Test case TC-J-UC-01, UC-E14, E15, E16 follow-up, hint, report an error.

Test scenario J6, States of a run and of an assessment. A run and an assessment move only along the states of SM-02, and a turn sent twice is recorded once (SD-10). Test cases: TC-J-ST-02, TC-J-ST-03, TC-J-EG-03.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-J-ST-02 | Run states: in progress, paused, finished, abandoned | Run in progress; AI_MODE=fake with scripted failures | Close the last turn; every narrator model fails; restore a model; explorer leaves for good; send a turn to an ended run | 1. Close the last turn of the scene | Status FINISHED; no further turn accepted |
|  |  |  |  | 2. On a second run, make every model of the narrator role fail | Run stays IN_PROGRESS and is marked paused; progress kept; the explorer is told within 10 s |
|  |  |  |  | 3. Restore a model and resume the run | Play continues from the recorded position |
|  |  |  |  | 4. On a third run, leave for good | Status ABANDONED; its events are kept |
|  |  |  |  | 5. Send a turn to a finished or abandoned run | Refused (RUN_ENDED) |

: Test case TC-J-ST-02, Run states: in progress, paused, finished, abandoned.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-J-ST-03 | Assessment states: queued, graded, pending, failed | A closed segment with a grading job; scripted judges | 3 judges answer; fewer than 2 before the last attempt; regrade once judges are available; attempts exhausted; edit a graded assessment | 1. Three judges answer | QUEUED then GRADED |
|  |  |  |  | 2. Fewer than two judges answer before the last attempt | PENDING; the answer is kept; a provider-delay event reaches the explorer (SD-10) |
|  |  |  |  | 3. Regrade the pending assessment with judges available | Back to QUEUED, then GRADED |
|  |  |  |  | 4. Attempts are exhausted | FAILED; the job can be rerun (TC-L-ST-01) |
|  |  |  |  | 5. Try to change a GRADED assessment | Refused; a graded assessment is final (SM-02) |

: Test case TC-J-ST-03, Assessment states: queued, graded, pending, failed.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-J-EG-03 | The same turn sent twice | Run in progress; client turn identifier t1 | Send `t1`; send `t1` again; send `t1` twice at once; send `t2` while `t1` is processing | 1. Send turn t1 and wait for its result | Accepted; one player-input event; one job |
|  |  |  |  | 2. Send t1 again | The stored result is returned; no new event and no new job |
|  |  |  |  | 3. Send t1 twice at the same moment | One event and one job |
|  |  |  |  | 4. Send a new turn t2 while t1 is still being processed | Refused (TURN_IN_PROGRESS) |

: Test case TC-J-EG-03, The same turn sent twice.

Test scenario J7, Phones and accessibility. A scenario can be played on a phone over a slow connection and with assistive technology. Test cases: TC-J-NF-03, TC-J-NF-04.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-J-NF-03 | Explorer screens meet WCAG 2.1 AA | Production build; an automated accessibility checker (a new dependency) | Every explorer screen of SITE-01; one play screen | 1. Run the automated audit on every explorer screen of SITE-01 | No violation of level A or AA |
|  |  |  |  | 2. Play one scenario with the keyboard only | Every control is reachable and its focus is visible |
|  |  |  |  | 3. Play one scenario with a screen reader | Characters' lines, choices, hints, and results are announced |

: Test case TC-J-NF-03, Explorer screens meet WCAG 2.1 AA.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-J-NF-04 | A scenario on a phone over a slow connection | Mobile profile of Section 7.1.1 (150 ms round trip, 1.6 Mbit/s, four-fold CPU slowdown); a mid-range reference phone | The map and one play screen; the connection cut mid-turn | 1. Load the map and open a scenario under the profile | The scenario becomes usable; figures are compared with the targets of Section 7.1 |
|  |  |  |  | 2. Play the scenario to its summary | Completed without installation; no turn is lost |
|  |  |  |  | 3. Cut the connection during a turn, then restore it | The turn is resent with the same identifier and recorded once (TC-J-EG-03) |

: Test case TC-J-NF-04, A scenario on a phone over a slow connection.

Group K, economy and health.

Test scenario K1, Health. Health changes stay in range, map to tiers, and recover by configured amounts. Test cases: TC-K-BVA-01, TC-K-BVA-02, TC-K-BVA-03, TC-K-DT-05.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-K-BVA-01 | Health stays in [0, cap] | Health change function with the standard 0–100 range | Health 5 and a synthetic delta of −12; health 98 and a synthetic delta of +10; zero delta | 1. Apply −12 to health 5 | Health is clamped to 0 |
|  |  |  |  | 2. Apply +10 to health 98 | Health is clamped to 100 |
|  |  |  |  | 3. Apply a zero delta | Health is unchanged |

: Test case TC-K-BVA-01, Health stays in [0, cap].

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-K-BVA-02 | Health tier and shift time budget | Health tier function and health bar | 100, 85, 84, 70, 69, 35, 34, 0 | 1. Compute the tier for 100 and 85 | Healthy; +10% shift time budget |
|  |  |  |  | 2. Compute it for 84 and 70 | Normal; unchanged time budget |
|  |  |  |  | 3. Compute it for 69 and 35 | Tired; −10% shift time budget |
|  |  |  |  | 4. Compute it for 34 and 0 | Exhausted; −25% shift time budget and no overtime offer |
|  |  |  |  | 5. Inspect the health bar tooltip and the replay preparation screen | Both show the tier’s effect in words. The numeric health value stays internal |

: Test case TC-K-BVA-02, Health tier and shift time budget.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-K-BVA-03 | Workday wear and occupation pressure | Configured workday wear and O*NET Work Context inputs | A workday with a shift, a workday without one, and pressure profiles with each factor varied in turn | 1. Recompute pressure a from time pressure, hours, schedule, consequence of error and conflict | The weights are 2:2:1:1:1 |
|  |  |  |  | 2. Apply the same configured base wear to both workdays | Both use base wear × (1 + 0.15 × a) |
|  |  |  |  | 3. Vary a while holding base wear constant | At a = 0 the result equals base wear. Higher pressure gives greater wear |

: Test case TC-K-BVA-03, Workday wear and occupation pressure.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-K-DT-05 | Health recovery | Recovery rules with the remaining amounts configurable pending approval | Rest, side-quest and overtime evenings; an Exhausted explorer eligible for the recovery quest; recovery near the cap | 1. Apply sleep after each of the three evening activities at low health | Health rises by 14 after rest, 10 after a side quest and 6 after overtime |
|  |  |  |  | 2. Complete the exhaustion recovery quest | Health rises by 20 |
|  |  |  |  | 3. Repeat the recovery checks near the cap, using an eligible recovery source | Health stays at or below 100 |
|  |  |  |  | 4. Enter a new level and apply other eligible rest or recovery sources separately | Changing level alone does not raise health. Other recovery uses the configured amount |

: Test case TC-K-DT-05, Health recovery.

Test scenario K2, Overtime. Overtime eligibility, schedule and limits, with provisional effects of consecutive overtime. Test cases: TC-K-DT-01, TC-K-DT-02.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-K-DT-01 | Overtime eligibility and per-shift limit | Shift ends at clock-off with work remaining. An eligible slot is free | Zero, one and two overtime extensions already used; eligible evening or non-working-day slot; no eligible slot; Exhausted | 1. Request shift-extension overtime with zero, then one extension already used. Accept each in separate fixtures | Each eligible offer can be accepted and uses its free slot. The count becomes one or two, respectively. Extension and health amounts follow the provisional configuration |
|  |  |  |  | 2. Request a third extension | No third extension is credited |
|  |  |  |  | 3. Request shift-extension overtime when the deadline is before clock-off or the work is complete | No extension offer |
|  |  |  |  | 4. Try overtime in a lunch slot, without an eligible free slot, or while Exhausted | No offer in these cases |

: Test case TC-K-DT-01, Overtime eligibility and per-shift limit.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-K-DT-02 | Consecutive overtime | Provisional consecutive-overtime and recovery settings | A chain of calendar weeks with different numbers of overtime shifts and one week without overtime | 1. Take overtime in consecutive calendar weeks, with multiple overtime shifts in one week | In the provisional rule, count that week once |
|  |  |  |  | 2. Pass a full calendar week without overtime | The provisional consecutive-week count returns to zero |
|  |  |  |  | 3. Check recovery and warnings at the configured trigger | Record effects against the provisional configuration. The recovery penalty and warning presentation are pending approval |

: Test case TC-K-DT-02, Consecutive overtime.

Test scenario K3, Buffs, prices, and the xu ledger. Buff rules, one shared price table, and an append-only ledger. Test cases: TC-K-DT-03, TC-K-BVA-04, TC-K-GB-01.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-K-DT-03 | Buff selection and shift credit cap | Graded shift with a 240-point cap for group G | Light, medium and strong items, a Luck card, eligible sign bonus for G, and positive and negative raw scores | 1. Before the shift, select one item of each tier and one Luck card, using different groups | All four are accepted for this shift |
|  |  |  |  | 2. Try a second item of the same tier, an item targeting an occupied group and a new selection after shift start | Each is refused |
|  |  |  |  | 3. Grade 100 positive points for G with a configured 50% Luck card and the 12% sign bonus | Raw score stays 100. The 62% combined bonus gives 162 |
|  |  |  |  | 4. Repeat with 160 positive points, then with a negative raw score | The first result is capped at 240. The negative score is unchanged |

: Test case TC-K-DT-03, Buff selection and shift credit cap.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-K-BVA-04 | Shared shop prices in xu | One provisional xu price table for all occupations and bands | Configured buff, side-quest ticket, NPC gift or unlock, lifestyle, recovery and décor items | 1. Read each configured price in two occupations and two bands | The same item has the same positive xu price in every occupation and band |
|  |  |  |  | 2. Read the six categories from the table | All six use the shared xu price table. Individual prices remain pending approval |

: Test case TC-K-BVA-04, Shared shop prices in xu.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-K-GB-01 | Xu ledger is append-only | Real PostgreSQL, with a simulated week and a Sunday evening payroll event | Main missions, eligible overtime, a replay, an item purchase, repeated payroll and sign-in, and a week-42 fixture | 1. Complete the main missions, then check the wallet before and after Sunday evening payroll | One weekly base wage credit at payroll: the main mission count multiplied by the xu rate. The payslip shows eligible overtime pay and the verified salary |
|  |  |  |  | 2. Repeat payroll for the same week with requests retried. Replay a shift and sign in again | No duplicate payroll, replay pay or sign-in credit. For the same mission count, changing the scores leaves base wages unchanged |
|  |  |  |  | 3. Run week-42 payroll | The Tết bonus is equivalent to one month’s pay and appears once |
|  |  |  |  | 4. Buy an item, then try an unaffordable purchase, a player-to-player transfer and edits or deletes of ledger rows | Only the valid purchase appends a debit. The rejected operations leave the ledger unchanged |
|  |  |  |  | 5. Compare the balance with the sum of ledger amounts | Equal. No fixed-fee or penalty deduction |

: Test case TC-K-GB-01, Xu ledger is append-only.

Test scenario K4, Habits, free slots, and achievements. Configured habit limits, scheduled free slots, and achievement conditions. Test cases: TC-K-BVA-05, TC-K-BVA-06, TC-K-DT-04.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-K-BVA-05 | Career habit limit | Provisional fixture with a configured slot limit n. The production limit and replacement rule are pending approval | A player with n − 1 habits, then n habits | 1. Add a habit with one slot free | The habit fits within the fixture’s limit |
|  |  |  |  | 2. Try adding another habit with all slots full | The configured full-slot rule applies. The count stays within n and slot numbers stay unique |

: Test case TC-K-BVA-05, Career habit limit.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-K-BVA-06 | Free slots in a calendar week | Week with workdays and non-working days; a time-machine replay of the level | Free evening, free daytime slot on a non-working day, lunch, occupied slot and replay | 1. Derive the week’s free slots and spend one on a side quest | Available evenings and non-working-day daytime slots are eligible. The quest consumes exactly one slot |
|  |  |  |  | 2. Try to use a lunch slot, reuse an occupied slot or act after all eligible slots are spent | Refused. Remaining slots equal the week’s available total minus slots used |
|  |  |  |  | 3. Open the time-machine replay | No free slots are available |

: Test case TC-K-BVA-06, Free slots in a calendar week.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-K-DT-04 | Achievement conditions and item effects | Draft catalogue pending approval, with a sample lifestyle achievement and its associated item | Condition false, condition true, repeat of qualifying event, associated shop item | 1. Evaluate the sample achievement before and after its condition is met | Locked while false and granted once when true |
|  |  |  |  | 2. Repeat the qualifying event | The achievement is still granted only once |
|  |  |  |  | 3. Check wallet, skill credit, buffs and access before and after the badge unlock | All unchanged by the badge |
|  |  |  |  | 4. Buy the associated lifestyle item in a separate fixture | The purchase follows the shop and any configured effect belongs to that item |

: Test case TC-K-DT-04, Achievement conditions and item effects.

Test scenario K5, Invariants, balance, and the preparation flow. Economy invariants over random chains, balance by simulation, and the player's flow. Test cases: TC-K-DU-01, TC-K-EG-01, TC-K-EG-02, TC-K-UC-01, TC-K-BLK-01.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-K-DU-01 | Group K derived attributes can be recomputed | Sample economy and health history | The `XU_TRANSACTION` ledger, the `HEALTH_CHANGE` ledger, runs, and the calendar week | 1. Erase balance, health_value, consecutive_ot, gap_slots_left, and slots_used | Values removed |
|  |  |  |  | 2. Recompute: balance from the sum of XU_TRANSACTION.amount; health_value from HEALTH_CHANGE; consecutive_ot from the overtime of consecutive calendar weeks, under the provisional rule of TC-K-DT-02; gap_slots_left from the week's free slots minus slots used | Values recomputed |
|  |  |  |  | 3. Compare with the stored values | Equal |

: Test case TC-K-DU-01, Group K derived attributes can be recomputed.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-K-EG-01 | Economy invariants over random event chains | Generator of shifts, purchases, overtime, rest, side quests, achievement unlocks and payroll | 1,000 random sequences with a fixed seed | 1. Apply 1,000 random chains with a fixed seed | Chains applied |
|  |  |  |  | 2. Check the invariants after each event | Health stays in [0, 100] and balance stays nonnegative. Ledgers only grow. Each shift uses at most two overtimes, one item per tier and one Luck card, with distinct item targets. Buffed credit stays within each shift group cap |

: Test case TC-K-EG-01, Economy invariants over random event chains.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-K-EG-02 | Economy simulation: apartment affordability | Versioned salary, price and economy inputs. Prices and balance targets are provisional | Simulated saver and high-spending player in the same representative occupation | 1. Simulate both players through the first occupation | Runs complete under the same economic assumptions |
|  |  |  |  | 2. Record when each can afford the apartment and compare wallet balances | Report affordability and ending balances as balance observations. Acceptance targets are pending approval |

: Test case TC-K-EG-02, Economy simulation: apartment affordability.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-K-UC-01 | Shop, shift preparation, overtime, and payslip | Explorer has xu, a scheduled shift ending at clock-off, and an eligible free slot | Two buff tiers for different groups, items with a duplicate tier or group, insufficient xu, and an Exhausted explorer | 1. Buy two eligible buff items and select them before starting the shift | Purchases debit xu once. Both selections are accepted |
|  |  |  |  | 2. Reach clock-off with work remaining and accept an eligible overtime offer | The eligible slot is used. The configured health and time effects apply |
|  |  |  |  | 3. Complete the shift and inspect the summary | The summary is in Vietnamese. Buffs apply after grading to positive points within each group cap. Eligible overtime pay is recorded for the Sunday payslip |
|  |  |  |  | 4. Read the Sunday payslip and repeat the request | The payslip is in Vietnamese and shows the week’s pay once, with eligible overtime pay. Base pay follows the mission count and remains independent of score |
|  |  |  |  | 5. Try an unaffordable purchase, a duplicate tier, a duplicate target group, and overtime while Exhausted | Invalid purchases and selections are refused. No overtime offer while Exhausted |

: Test case TC-K-UC-01, Shop, shift preparation, overtime, and payslip.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-K-BLK-01 | Open economy parameters | Prices, recovery amounts, habit list undecided | — | 1. Target: concrete prices and recovery amounts match the table once decided; the habit list | Cannot be written until the team decides |

: Test case TC-K-BLK-01, Open economy parameters.

Group L, grading quality, feedback, and AI operations.

Test scenario L1, Model gateway and cost. The gateway switches models by role, enforces four families, records cost, and survives provider faults. Test cases: TC-L-DT-01, TC-L-DT-02, TC-L-GB-01, TC-L-NF-01, TC-L-NF-02.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-L-DT-01 | Switch model on error; pause when none is left | Each role has a model chain by priority; scripted failing fake models; fake clock | Each kind of fault (authentication, timeout, network, server) at the first model of the chain; a fault at every model of the role | 1. Fail the first model with each error kind (authentication, timeout, network, server) | Switches to the next model of the same role |
|  |  |  |  | 2. Read MODEL_CALL | One row per call, failures included, with finish_reason; the breaker opens by error kind and threshold |
|  |  |  |  | 3. Fail every model of a role | The run pauses and keeps progress |

: Test case TC-L-DT-01, Switch model on error; pause when none is left.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-L-DT-02 | Four different model families | Seats: generate, judge A, B, C, narrator | (a) four seats, four different families; (b) two seats of one family; (c) narrator in the same family as a judge; (d) an inactive model (`is_active` false) assigned to a seat | 1. Save four seats with four different families | Saved |
|  |  |  |  | 2. Save two seats of one family | Refused with a reason |
|  |  |  |  | 3. Save the narrator in the family of a judge | Refused with a reason |
|  |  |  |  | 4. Assign an inactive model to a seat | Refused with a reason; changing provider needs no change to content or core logic (NFR-12) |

: Test case TC-L-DT-02, Four different model families.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-L-GB-01 | Cost ledger and per-session ceiling | Price table with two effective_from dates; session ceiling configured | Calls before, at, and after `effective_from`; a chain of calls bringing total cost to ceiling − ε, the ceiling, ceiling + ε; cache-read, cache-write, and reasoning tokens | 1. Call before, at, and after effective_from | A call at effective_from uses the new price, earlier calls the old |
|  |  |  |  | 2. Read MODEL_CALL for calls using cache read, cache write, and reasoning tokens | One row per call with tokens of five kinds; cost = tokens × price at price_date |
|  |  |  |  | 3. Chain calls to ceiling − ε, the ceiling, and ceiling + ε | A call over the ceiling is refused |

: Test case TC-L-GB-01, Cost ledger and per-session ceiling.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-L-NF-01 | Provider fault injection without losing progress | Strict provider server (strict-provider.ts), a shift in play, and a controllable grading retry clock | 5xx, timeout, 429, dropped connection and off-schema reply. Exhaust narrator or checker models and, separately, one or more judge seats | 1. Inject 5xx, timeout, 429, disconnect and wrong schema with another model available for the role | Replacement stays within the role and a judge stays within its family. No progress record is lost |
|  |  |  |  | 2. Exhaust narrator or checker models on a submitted turn. Restore a model and request resume | The turn is retained. The run pauses and then resumes. Measure the notice against the 10 s target from submission and record any overrun |
|  |  |  |  | 3. Exhaust both models in one judge seat, then repeat with fewer than two judges available | Play remains available and the answers are kept. Grading waits on attempts 1 and 2. From attempt 3, two available judges yield the lower level. With fewer than two, grading waits and then fails when attempts are exhausted |

: Test case TC-L-NF-01, Provider fault injection without losing progress.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-L-NF-02 | Change provider, content unchanged | Regression set with an isolated draft seed fixture, NPC-card golden fixtures and a reference set | Change the provider of one seat by configuration | 1. Change the provider of one seat by configuration | Done without code change |
|  |  |  |  | 2. Run the regression set | It passes; no change to content or core logic |
|  |  |  |  | 3. DE confirms scene quality | Quality unchanged (business verification) |

: Test case TC-L-NF-02, Change provider, content unchanged.

Test scenario L2, Privacy and output checks. Personal data never reaches a model, bad output never reaches the player, and AI use is disclosed. Test cases: TC-L-GB-02, TC-L-DT-04, TC-L-NF-04.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-L-GB-02 | De-identification before every model call | Fake gateway keeps request bodies; explorer has name, email, account id | Answers with a real name, email, phone number, account number; a goal answer naming an acquaintance; every kind of model call (narration, grading, generation, follow-up) | 1. Send answers with a real name, email, phone, and account id, and a goal naming an acquaintance | Accepted |
|  |  |  |  | 2. Run every kind of call (narration, grading, generation, follow-up) | Calls recorded |
|  |  |  |  | 3. Scan the recorded requests with identity patterns | No name, email, account id, or contact; only the part the task needs is sent, never the whole profile |

: Test case TC-L-GB-02, De-identification before every model call.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-L-DT-04 | Output check: shown, regenerated, or paused | A reply or question made by the narrator in a shift; two narrator models configured | Output that passes the checks (R1…R4); output failing one rule; output failing at every attempt of every model | 1. Generate output that passes rules R1 to R4 | Model content is shown |
|  |  |  |  | 2. Generate output that fails one rule, then output that passes | The failed content is never shown; the regenerated content is |
|  |  |  |  | 3. Fail every attempt of every model of the role | The run pauses with its progress kept; no pre-written line replaces the output (D-92, D-108) |
|  |  |  |  | 4. Read the stored call | Every shown reply has its check_result stored with the call |

: Test case TC-L-DT-04, Output check: shown, regenerated, or paused.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-L-NF-04 | AI disclosure on every relevant screen | List of screens showing AI content or assessment | Screens: NPC line, follow-up, end-of-scenario remark, suggestion, reason | 1. Browse NPC lines, follow-ups, end-of-scenario comments, suggestions, and reasons | Each is reached |
|  |  |  |  | 2. Check each for a disclosure label | Every screen with machine-made content or assessment has a label; a tester can say that scenarios and assessment are made by a machine (business verification) |

: Test case TC-L-NF-04, AI disclosure on every relevant screen.

Test scenario L3, Quality evaluation. The AI is judged against fixed thresholds, and by blind expert rating. Test cases: TC-L-GB-03, TC-L-NF-03.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-L-GB-03 | Blind rating and regrading the reference set | Reference set stratified by difficulty; DE as rater | DE opens the blind-rating screen; changes a judge model; views the AI–expert disagreement report | 1. DE opens a blind-rating screen | The AI result is not shown |
|  |  |  |  | 2. Read BLIND_RATING | Each row has one ASSESSMENT and one RATER (DE) |
|  |  |  |  | 3. Change a judge model | Regrade jobs are created for the whole regression set |
|  |  |  |  | 4. View the AI and expert disagreement report | Report shown |

: Test case TC-L-GB-03, Blind rating and regrading the reference set.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-L-NF-03 | AI evaluation against thresholds | Frozen snapshots of the playthroughs (Section 7.3.1); real model; batch regrading command of Section 7.3.2 | Evidence segments of the scripted playthroughs | 1. Run the batch regrading on the snapshots, three repeats | Run completes |
|  |  |  |  | 2. Check agreement and consistency | Weighted kappa ≥ 0.70 against the reference; Krippendorff alpha ≥ 0.80 over three runs |
|  |  |  |  | 3. Check quotes and format | ≥ 99% of quotes are substrings; ≥ 99% valid output after one retry |

: Test case TC-L-NF-03, AI evaluation against thresholds.

Test scenario L4, AI operations. Jobs are tracked and rerun, prompts and settings are versioned, and staff monitor cost and quality. Test cases: TC-L-ST-01, TC-L-GB-04, TC-L-UC-02.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-L-ST-01 | AI job lifecycle and rerun | Queue and worker; a job failed on a model error | A job that succeeds; a job that fails; rerun a failed job; rerun a finished job | 1. Run a job that succeeds | Queued, running, done |
|  |  |  |  | 2. Run a job that fails | Failed; error and attempts stored |
|  |  |  |  | 3. System admin reruns the failed job | Accepted |
|  |  |  |  | 4. Rerun a finished job | Refused |

: Test case TC-L-ST-01, AI job lifecycle and rerun.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-L-GB-04 | Prompts and settings are versioned | Prompt template version 1 used in a call | Edit a prompt template; change a platform setting | 1. Edit the prompt template | A new version is created without overwriting |
|  |  |  |  | 2. Change a platform setting | Version, author, and time recorded |
|  |  |  |  | 3. Call a model and read the old call | The new call records the new prompt_version; the old call keeps the old |

: Test case TC-L-GB-04, Prompts and settings are versioned.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-L-UC-02 | UC-S06 to S09, C11, C12 model setup, cost, jobs, feedback, statistics | System admin and CA logged in | Configure a model seat; view cost per session; rerun a failed job; review feedback; CA views statistics and occupation coverage | 1. Configure model seats and view cost per session | As in the cards of this group |
|  |  |  |  | 2. Rerun a failed job and review feedback | As above |
|  |  |  |  | 3. CA views statistics and occupation coverage | Statistics exclude play-test runs (TC-J-GB-05) and hide figures under the threshold (TC-L-BVA-01); cost and error questions are answered from telemetry alone |

: Test case TC-L-UC-02, UC-S06 to S09, C11, C12 model setup, cost, jobs, feedback, statistics.

Test scenario L5, Ratings and feedback. Explorers rate occupations under rules and give feedback on the app. Test cases: TC-L-DT-03, TC-L-BVA-01, TC-L-ST-02, TC-L-UC-01, TC-L-BLK-01.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-L-DT-03 | Rate an occupation: who may rate | Occupation with 2 levels; explorer E | As in the table of the steps | 1. Submit with every level finished, not yet rated, all 5 criteria | Accepted |
|  |  |  |  | 2. Submit with 1 of 2 levels finished | Refused with the reason for the lock |
|  |  |  |  | 3. Submit when already rated | ALREADY_RATED |
|  |  |  |  | 4. Submit with one criterion missing | Refused |

: Test case TC-L-DT-03, Rate an occupation: who may rate.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-L-BVA-01 | Threshold that hides an aggregate | Threshold is a configuration variable | n − 1 and n ratings, with n the threshold | 1. Compute the aggregate with n − 1 ratings, n = threshold | Hidden with a reason |
|  |  |  |  | 2. Compute it with n ratings | Shown |
|  |  |  |  | 3. Change the threshold and repeat | The boundary moves |

: Test case TC-L-BVA-01, Threshold that hides an aggregate.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-L-ST-02 | App feedback: new, handled | Explorer, system admin | Feedback with text; empty feedback; handle it; handle it again | 1. Explorer sends feedback with text | Stored with text, time, app_version, status |
|  |  |  |  | 2. Explorer sends empty feedback | Refused |
|  |  |  |  | 3. System admin marks one handled | Status goes new to handled; only the system admin views and handles it (/admin/app-feedback) |
|  |  |  |  | 4. Handle it again | Refused |

: Test case TC-L-ST-02, App feedback: new, handled.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-L-UC-01 | UC-E17, E20 rate an occupation and give app feedback | Explorer finished every level of an occupation | Main flow: open the rating screen → score 5 criteria → send → view the aggregate; error flow: occupation not finished, already rated, below the threshold | 1. Open the rating screen, score 5 criteria, submit, and view the aggregate | As TC-L-DT-03 and TC-L-BVA-01 in the interface |
|  |  |  |  | 2. Try with the occupation unfinished, already rated, or below the threshold | Each refused or hidden; the label "sample data" shows in hybrid mode where the backend is missing |

: Test case TC-L-UC-01, UC-E17, E20 rate an occupation and give app feedback.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-L-BLK-01 | Aggregate-hiding threshold and configuration tables | Threshold value not decided | — | 1. Target: invariant check by parameter in TC-L-BVA-01; configuration table data | Value cannot be written until decided |

: Test case TC-L-BLK-01, Aggregate-hiding threshold and configuration tables.

Test scenario L6, Availability. The availability of the explorer service is recorded and reported against its target. Test cases: TC-L-NF-05.

| ID | Description | Precondition | Test data | Step | Expected result |
|---|---|---|---|---|---|
| TC-L-NF-05 | Availability of the explorer service | Uptime monitoring of the explorer service; target configured (no figure agreed yet) | Stop the API for a known period; a planned maintenance window | 1. Stop the API for a known period | The outage is recorded with its start and end |
|  |  |  |  | 2. Produce the monthly availability | Availability is computed from the records and compared with the configured target |
|  |  |  |  | 3. Plan a maintenance window | Explorers are told in advance |

: Test case TC-L-NF-05, Availability of the explorer service.

# Appendix 6 — Repository map and commands {++}

The counts of Chapter 6 were produced from the repository root with the commands below. The workspace uses pnpm and Nx.

| Purpose | Command |
|---|---|
| Install | `pnpm install --frozen-lockfile` |
| Run explorer and API | `pnpm start` (explorer on port 4200, API on port 3000) |
| Run staff application | `pnpm exec nx run @datn/staff:serve` (port 4300, base path `/staff/`) |
| Local services | `docker compose -f infra/local/dev-stack.yml up -d` (Redis, PostgreSQL, mail catcher, S3-compatible store) |
| Run all tests | `pnpm exec nx run-many -t test` |
| Coverage of a Vitest project (run in its folder) | `pnpm exec vitest run --coverage --coverage.provider=v8 --coverage.include='src/**/*.{ts,tsx}' --coverage.exclude='src/**/*.{spec,test}.{ts,tsx}'` |
| Coverage of the API (run in `apps/api`) | `pnpm exec jest --coverage --coverageProvider=v8 --collectCoverageFrom='src/**/*.ts' --collectCoverageFrom='!src/**/*.spec.ts' --collectCoverageFrom='!src/generated/**'` |
| Complexity of a function (V(G)) | ESLint rule `complexity` with threshold 1, read from the message of each function |
| Whole gate (lint, typecheck, build, test) | `pnpm check` |
| Rebuild occupation data | `pnpm data:build` |
| Try the AI layer without database | `pnpm exec nx run @datn/api:ai-lab -- --mode=fake --play=all` |

: Commands used and their purpose.

| Path | Content |
|---|---|
| `apps/web`, `apps/staff` | Explorer and staff applications |
| `apps/api` | API and worker; `prisma/` holds the schema and migrations |
| `packages/game-core`, `packages/ui` | Shared rules; design system |
| `occupation-data/` | Sources of occupation data and the scripts that build it |
| `reports/master/` | This report, its diagrams in `plantuml/`, the interface contract in `api/` |
| `docs/project-hub/` | Decisions, product notes, open issues |

: Map of the repository.

---

# Appendix 7 — User interface screens {++}

Screens that support Section 5.3.8; the three main screens of the explorer application are Figures UI-02 to UI-04 there. The explorer screens were captured in the demonstration mode, with sample data and a scripted stand-in for the model. The staff screens were captured on a local database with development accounts and the scripted generator. Screens of the sitemaps that are not yet built are not shown (Section 6.1.3).

Explorer application.

![Explorer app: landing page (UI-05).](latex/figures/UI-05_Landing.png){width=0.9}

![Explorer app: start of the Get-to-know-me quiz (UI-06).](latex/figures/UI-06_Quiz.png){width=0.9}

![Explorer app: occupation profile (UI-07).](latex/figures/UI-07_Occupation.png){width=0.9}

![Explorer app: levels of an occupation (UI-08).](latex/figures/UI-08_Levels.png){width=0.9}

![Explorer app: the shifts of a level (UI-09).](latex/figures/UI-09_Island.png){width=0.9}

![Explorer app: briefing before a shift (UI-10).](latex/figures/UI-10_ShiftBriefing.png){width=0.9}

![Explorer app: the task list of the work panel during a shift, with the tasks that are open and those still locked (UI-11).](latex/figures/UI-11_ShiftActions.png){width=0.9}

![Explorer app: a work document (the API log) opened as a window over the scene during a shift (UI-12).](latex/figures/UI-12_WorkDocument.png){width=0.9}

![Explorer app: reflection after a shift (UI-13).](latex/figures/UI-13_Reflection.png){width=0.9}

![Explorer app: personal record (UI-14).](latex/figures/UI-14_Profile.png){width=0.9}

![Explorer app: app feedback (UI-15).](latex/figures/UI-15_Feedback.png){width=0.9}

Staff application.

![Staff app: sign-in (UI-16).](latex/figures/UI-16_StaffSignIn.png){width=0.9}

![Staff app: home of the content administrator (UI-17).](latex/figures/UI-17_AdminHome.png){width=0.9}

![Staff app: assigning the author and the reviewer of a scenario (UI-18).](latex/figures/UI-18_ScenarioAssignment.png){width=0.9}

![Staff app: asset library (UI-19).](latex/figures/UI-19_AssetLibrary.png){width=0.9}

![Staff app: home of the domain expert (UI-20).](latex/figures/UI-20_ExpertHome.png){width=0.9}

![Staff app: the context a domain expert writes before generation (UI-21).](latex/figures/UI-21_AuthoringContext.png){width=0.9}

![Staff app: a generated draft under revision (UI-22).](latex/figures/UI-22_GeneratedDraft.png){width=0.9}

![Staff app: checks on a draft before submission (UI-23).](latex/figures/UI-23_DraftChecks.png){width=0.9}
