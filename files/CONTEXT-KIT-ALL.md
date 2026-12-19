# PRODUCT.md — Product documentation

> The single source of truth for what you are building and why.
> Fill every [BRACKET]. Keep it under two pages. Update it when a decision changes.

## 1. One line
[Product] helps [who] do [job] without [pain].

## 2. Problem
- What hurts today: [describe the pain in the user's words]
- How often it happens: [daily / weekly / per project]
- What they do now instead: [current workaround]
- Why the workaround fails: [cost, time, risk]

## 3. Solution
- Core idea: [one paragraph]
- The "aha" moment: [the first moment the user feels the value]
- What we will NOT do: [explicit out-of-scope list]

## 4. Users
- Primary persona: see PERSONAS.md → [name]
- Secondary persona: [name]
- Buyer (if different from user): [role]

## 5. Features (v1)
| # | Feature | User value | Must / Should / Could |
|---|---------|------------|-----------------------|
| 1 | [feature] | [value] | Must |
| 2 | [feature] | [value] | Must |
| 3 | [feature] | [value] | Should |

## 6. Core flows
1. Onboarding: [step → step → aha]
2. Main loop: [trigger → action → reward → return]
3. Sharing / growth: [how one user brings the next]

## 7. Constraints
- Platforms: [web / iOS / Android]
- Languages and markets: [ ]
- Legal, privacy, data: [ ]
- Tech stack: [ ]

## 8. Open questions
- [question] — owner: [name] — due: [date]

## 9. Decision log
| Date | Decision | Why | Who |
|------|----------|-----|-----|
| [ ] | [ ] | [ ] | [ ] |
# PERSONAS.md — Who you build for

> Personas come from interviews, not imagination. Every line should trace back
> to something a real person said or did. Link the source in USER-RESEARCH.md.

## Persona template (copy once per persona)

### [Name] — [one-line label, e.g. "The overloaded solo founder"]
- Role / context: [job, company size, setting]
- Age range / location: [only if it changes the product]
- Tools they use today: [ ]
- Tech comfort: [low / medium / high]

**Jobs to be done**
- When [situation], I want to [motivation], so I can [outcome].

**Pains**
1. [pain, in their words — quote if possible]
2. [ ]

**Gains they want**
1. [ ]

**Triggers** — what makes them look for a solution now: [ ]

**Objections** — why they would NOT buy or switch: [ ]

**Where they hang out** — channels, communities, creators: [ ]

**Quote**
> "[a real sentence from an interview]"

**Evidence** — interviews #[ ], survey n=[ ], data source [ ]

---

## Anti-persona
Who this is NOT for, and why: [ ]

## Priority
| Persona | Size of segment | Pain level | Ability to pay | Priority |
|---------|-----------------|------------|----------------|----------|
| [ ] | [ ] | [1–5] | [1–5] | [1/2/3] |
# USER-RESEARCH.md — What real users told you

> Research is a record, not an opinion. Write what you heard and saw, then what
> you concluded, and keep the two apart.

## Research goals
- Decision this research must inform: [ ]
- Questions we need answered: 1. [ ] 2. [ ] 3. [ ]

## Method
- Type: [interviews / survey / usability test / diary study]
- Participants: n=[ ], recruited from [ ], screener: [criteria]
- Dates: [ ]

## Interview script (core)
1. Tell me about the last time you [did the job].
2. What was the hardest part?
3. What did you try? What happened?
4. What did that cost you (time, money, stress)?
5. If you had a magic wand, what would change?
(Never pitch. Never ask "would you use…?")

## Raw notes log
| # | Who (persona) | Date | Key quotes | Observed behaviour |
|---|---------------|------|------------|--------------------|
| 1 | [ ] | [ ] | "[ ]" | [ ] |

## Synthesis
**Patterns** (seen in 3+ participants)
- [pattern] — seen in #[ ], #[ ], #[ ]

**Surprises**
- [ ]

**Jobs to be done**
- When [ ], I want to [ ], so I can [ ].

## Insights → decisions
| Insight | Confidence (low/med/high) | Product decision |
|---------|---------------------------|------------------|
| [ ] | [ ] | [ ] |

## Next research
- [ ]
# MARKET-RESEARCH.md — The market you are entering

> Show your sources. A number without a source is a guess — label it as one.

## Market definition
- Category: [ ]
- Geography: [ ]
- Customer type: [B2C / B2B / B2B2C]

## Market size
| Level | Definition | Size | Method | Source |
|-------|------------|------|--------|--------|
| TAM | everyone who could ever buy | [ ] | [top-down / bottom-up] | [link] |
| SAM | who you can reach with this model | [ ] | [ ] | [link] |
| SOM | what you can win in 3 years | [ ] | [ ] | [link] |

Bottom-up check: [number of target customers] × [price per year] = [ ]

## Trends
1. [trend] — evidence: [link] — what it means for us: [ ]
2. [ ]

## Why now
- [technology / regulation / behaviour change that opens the door today]

## Competition (summary — full detail in COMPETITORS.md)
| Competitor | Who they serve | Price | Strength | Weakness |
|------------|----------------|-------|----------|----------|
| [ ] | [ ] | [ ] | [ ] | [ ] |

## Substitutes
What people use instead of any product: [spreadsheets, agencies, doing nothing]

## Risks
- Market risk: [ ]
- Timing risk: [ ]

## Sources
- [title] — [link] — [date]
# COMPETITORS.md — Competitive analysis

## Landscape
| Name | Type (direct / indirect / substitute) | Target user | Pricing | Funding / size | Link |
|------|---------------------------------------|-------------|---------|----------------|------|
| [ ] | [ ] | [ ] | [ ] | [ ] | [ ] |

## Feature comparison
| Capability | Us | [A] | [B] | [C] |
|------------|----|-----|-----|-----|
| [ ] | ✓ / ✗ / partial | | | |

## Teardown (one per main competitor)
### [Competitor]
- Promise (their headline): "[ ]"
- Onboarding: [steps until value]
- What users love (reviews): [ ]
- What users hate (reviews): [ ]
- How they make money: [ ]
- How they acquire users: [ ]

## Positioning map
- X axis: [e.g. simple ↔ powerful]
- Y axis: [e.g. self-serve ↔ done-for-you]
- Where each player sits: [ ]
- Our empty corner: [ ]

## Our edge
- Why we win: [ ]
- Why they cannot copy it fast: [ ]
- Where we lose (be honest): [ ]
# BUSINESS-MODEL.md — Business research and economics

## Model
- Who pays: [ ]
- For what: [ ]
- How: [subscription / usage / transaction fee / license / ads]
- Price points: [ ] (see pricing test results below)

## Lean canvas
| Block | Answer |
|-------|--------|
| Problem | [ ] |
| Customer segments | [ ] |
| Unique value proposition | [ ] |
| Solution | [ ] |
| Channels | [ ] |
| Revenue streams | [ ] |
| Cost structure | [ ] |
| Key metrics | [ ] |
| Unfair advantage | [ ] |

## Unit economics
| Metric | Value | Assumption / source |
|--------|-------|---------------------|
| ARPU (monthly) | [ ] | [ ] |
| Gross margin | [ ] | [ ] |
| CAC | [ ] | [ ] |
| Monthly churn | [ ] | [ ] |
| LTV = ARPU × margin ÷ churn | [ ] | |
| LTV : CAC | [ ] | target ≥ 3 |
| CAC payback (months) | [ ] | target ≤ 12 |

## Pricing research
- Willingness to pay (Van Westendorp or interviews): [ ]
- Tiers: Free [ ] / Pro [ ] / Team [ ]

## Costs (first 12 months)
| Item | Monthly | Notes |
|------|---------|-------|
| People | [ ] | |
| Infrastructure / AI | [ ] | |
| Marketing | [ ] | |

## Runway
Cash [ ] ÷ monthly burn [ ] = [ ] months

## Biggest business risks
1. [ ] — how we test it: [ ]
# PITCH-DECK.md — The deck, slide by slide

> One idea per slide. If a slide needs a paragraph, the idea is not clear yet.

1. **Title** — [Name]: [one-line promise]
2. **Problem** — [the pain, with one sharp number or story]
3. **Solution** — [what it does, shown not told: one screenshot]
4. **Why now** — [the shift that makes this possible today]
5. **Product** — [3 core features → 3 user outcomes]
6. **Market** — TAM [ ] / SAM [ ] / SOM [ ] (from MARKET-RESEARCH.md)
7. **Traction** — [users, revenue, growth rate, retention, logos]
8. **Business model** — [who pays, how much, unit economics]
9. **Competition** — [positioning map + our edge]
10. **Go-to-market** — [first channel, cost, proof it works]
11. **Team** — [why these people win this market]
12. **Ask** — raising [ ], for [ ] months, to reach [milestone]

## Speaker notes
- Slide 2: [story to tell]
- Slide 7: [the metric to repeat twice]

## Appendix
- Detailed financials
- Product roadmap (ROADMAP.md)
- Customer quotes (USER-RESEARCH.md)

## Investor FAQ (prepare answers)
- Why you? [ ]
- What if [big company] does this? [ ]
- What do you know that others don't? [ ]
# ROADMAP.md — What ships, in what order, and why

> Plan by outcome, not by feature. Each item names the metric it should move.

## North star for this period
[ ] — from [baseline] to [target] by [date]

## Now (this 6 weeks)
| Item | Outcome / metric | Owner | Status |
|------|------------------|-------|--------|
| [ ] | [ ] | [ ] | [todo / doing / done] |

## Next (6–12 weeks)
| Item | Outcome / metric | Confidence |
|------|------------------|------------|
| [ ] | [ ] | [low/med/high] |

## Later (ideas, not promises)
- [ ]

## Prioritisation (RICE)
| Item | Reach | Impact (0.25–3) | Confidence % | Effort (weeks) | Score |
|------|-------|-----------------|--------------|----------------|-------|
| [ ] | [ ] | [ ] | [ ] | [ ] | R×I×C÷E |

## Release checklist
- [ ] Problem and success metric written in PRODUCT.md
- [ ] Designs reviewed
- [ ] Analytics events defined (METRICS.md)
- [ ] Release notes drafted

## Killed / parked
| Item | Why | Date |
|------|-----|------|
| [ ] | [ ] | [ ] |
# METRICS.md — How you know it works

## North star metric
- Metric: [ ] (the one number that captures value delivered)
- Why this one: [ ]
- Current: [ ] → Target: [ ] by [date]

## Input metrics (what drives the north star)
| Metric | Definition | Current | Target |
|--------|------------|---------|--------|
| Activation | % of signups who reach [aha] within [N] days | [ ] | [ ] |
| Engagement | [actions] per active user per week | [ ] | [ ] |
| Retention | % active in week 4 (cohort) | [ ] | [ ] |
| Referral | invites sent per active user | [ ] | [ ] |
| Revenue | MRR / conversion to paid | [ ] | [ ] |

## Funnel
Visit → Signup → Activated → Retained → Paying
[ ]  →  [ ]   →   [ ]     →   [ ]    →   [ ]

## Events to track
| Event name | When it fires | Properties |
|------------|---------------|------------|
| signup_completed | account created | source, plan |
| [aha_event] | [ ] | [ ] |

## Guardrails (must not get worse)
- [support tickets per user, load time, refund rate]

## Review rhythm
- Weekly: funnel + north star
- Monthly: cohorts + unit economics
# GO-TO-MARKET.md — How the first 1,000 users arrive

## Positioning
For [target persona] who [need], [Product] is a [category] that [key benefit].
Unlike [main alternative], we [key difference].

## Messaging
- Headline: [ ]
- Sub-line: [ ]
- 3 proof points: 1. [ ] 2. [ ] 3. [ ]

## Launch audience
- First 100 users come from: [named community, list, or network]
- First 1,000 users come from: [channel]

## Channels
| Channel | Why it fits | Cost | Test | Result |
|---------|-------------|------|------|--------|
| [ ] | [ ] | [ ] | [experiment] | [ ] |

## Launch plan
| Week | Action | Owner |
|------|--------|-------|
| -4 | Waitlist page live | [ ] |
| -2 | Beta with 20 users | [ ] |
| 0 | Public launch: [where] | [ ] |
| +2 | Case study from beta user | [ ] |

## Content
- Pillars: [ ]
- Formats: [ ]
- Cadence: [ ]

## Success criteria
- [ ] signups, [ ]% activation, [ ] paying by [date]
