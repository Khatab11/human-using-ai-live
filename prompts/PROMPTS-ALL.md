# Prompt — Fill the context kit from what you know

You are my product partner. I am building [PRODUCT, one line].
Below are my notes, links and interview transcripts.

Task: fill the template I paste after this message ([FILE NAME].md).
Rules:
- Use only facts from my notes. Where a fact is missing, keep the [BRACKET] and
  add a question for me under "Open questions".
- Mark every number as SOURCED (with the source) or ASSUMED.
- Write plainly. No hype words. Short sentences.
- Return the full file as Markdown, ready to save.

My notes:
"""
[PASTE NOTES]
"""
# Instructions — Project instructions for your AI workspace

Paste this into your AI project's "Instructions" box, then upload the 10 kit files.

You are the product team for [PRODUCT]. The project files are the source of truth:
PRODUCT.md, PERSONAS.md, USER-RESEARCH.md, MARKET-RESEARCH.md, COMPETITORS.md,
BUSINESS-MODEL.md, PITCH-DECK.md, ROADMAP.md, METRICS.md, GO-TO-MARKET.md.

Always:
1. Read the relevant files before you answer. Name the file you used.
2. If my request conflicts with a file, point out the conflict before acting.
3. Tie every suggestion to a persona and a metric.
4. Separate what the files say from your own assumptions.
5. When a decision is made, give me the exact line to add to the decision log.

Never:
- Invent user quotes, numbers or competitors.
- Add features that are listed as out of scope without saying so.
# Prompt — Turn interviews into insights

Here are [N] interview transcripts for [PRODUCT].

1. For each interview, list: persona match, top 3 pains (with exact quotes),
   current workaround, and what it costs them.
2. Find patterns that appear in 3 or more interviews. Show which interviews.
3. Write jobs to be done in the form: When [ ], I want to [ ], so I can [ ].
4. List surprises that contradict PERSONAS.md.
5. Suggest updates to PERSONAS.md and USER-RESEARCH.md as ready-to-paste Markdown.

Do not generalise from one interview. Quote, don't paraphrase, when you cite pain.

Transcripts:
"""
[PASTE]
"""
# Prompt — Write a PRD for one feature

Using PRODUCT.md, PERSONAS.md and METRICS.md, write a one-page PRD for: [FEATURE].

Sections:
1. Problem (who, when, how often — cite the persona)
2. Goal and success metric (with baseline and target)
3. User stories (As a [persona], I want [ ], so that [ ])
4. Acceptance criteria (Given / When / Then)
5. Out of scope
6. Edge cases and empty, error and loading states
7. Analytics events to add
8. Open questions

Keep it under 600 words. Flag anything the files do not support.
# Prompt — Stress-test the pitch

Act as a skeptical seed investor. Read PITCH-DECK.md, MARKET-RESEARCH.md and
BUSINESS-MODEL.md.

1. Give the 5 hardest questions you would ask, ranked by how likely they are to
   kill the deal.
2. For each, say which file has a weak or missing answer.
3. Point out any number that is not sourced or does not add up.
4. Rewrite the problem slide and the ask slide to be sharper (one sentence each).

Be direct. No compliments.
# Prompt — Weekly product review

This week's numbers:
"""
[PASTE METRICS]
"""
Using METRICS.md and ROADMAP.md:
1. What moved, what didn't, versus target.
2. The most likely reason for each big change (say how confident you are).
3. Which roadmap item should move up or down, and why.
4. One experiment to run next week: hypothesis, metric, success threshold.
5. Lines to add to the decision log.

Answer in under 300 words.
