# Observability prompts for a company AI assistant

Use these with the `otel-observability-standard` skill to analyse a service, improve it and check the result.

**Order:** run Prompt 1 on 3-5 different services before changing any of them. Then run Prompts 2 to 5 on one non-critical service. Use Prompt 6 to compare services.

## Before you start

1. Check that you're allowed to bring an outside skill file into the company system.
2. In Claude Code, put the skill in the repository at `.claude/skills/otel-observability-standard/`.
3. Work on a new Git branch.
4. Try Prompt 1 on the practice file `references/try-it/service.py` first, and compare the answer with `expected.md`.

Replace everything in [square brackets].

---

## Prompt 1: Analyse

```
Use the otel-observability-standard skill on this repository.
This is analysis only. Do not edit any file.
Context: it runs on [Lambda / ECS / EC2] in [language]. We use [monitoring
tools, for example Dynatrace, AWS and Nobl9]. Our internal observability
library is [name, or "none"].

Report:
1. CURRENT STATE: agents, SDKs, loggers, our library and its version,
   dashboards, alarms and SLOs defined in code. Give file and line.
   Check whether an agent or Lambda layer already traces this service,
   and ask me if you can't tell.
2. REQUEST MAP: each entry point and every call it makes. Mark where the
   trace continues, breaks or is unknown.
3. LAYERS: for business, application, infrastructure and context, list
   what we measure today and what is missing.
4. SENSITIVE DATA: risky log lines. Never show the value.
5. ALERTS: for each alarm, who receives it, whether it has an owner and
   runbook, and whether it shows real user impact.
6. COST: noisy logs, high-variety metric labels, duplicate data.
7. LIBRARY: can our library fill the gaps? Say what it lacks.
8. SCORE: each area as Good, Partial, Missing or Unknown, with evidence.
9. PLAN: top 5 changes by risk and effort, with file and reason.
10. QUESTIONS: anything you could not see in this repository.

Separate facts from assumptions. If something is configured outside this
repository, write "Unknown". Do not guess. Stop and wait for my approval.
```

## Prompt 2: Implement

```
I approve items [1, 2, 4]. Do not do item [3].
Make the smallest change that works. Do not change business behaviour,
public APIs or any infrastructure logical ID.
If you need anything outside this plan, stop and ask me.
```

## Prompt 3: Check the results

```
Now do Phase 4 (prove). Run the build, the existing tests and every check.
Show the real command and its output for each one.
Mark each check PASSED, FAILED or NOT TESTED.
Never mark something as passed if you did not run it.
Then break one thing on purpose (remove trace propagation) and show that
a test fails. Restore it and run the tests again.
```

Why: a test that can't fail proves nothing.

## Prompt 4: Independent review

Open a new chat, so the AI isn't defending its own work.

```
Use the otel-observability-standard skill to review the changes on this
branch against main. Assume there are mistakes. Look for sensitive data in
logs, duplicate tracing, lost trace IDs, invented packages or settings, and
changed business behaviour. Give file, line and reason. Do not edit anything.
```

## Prompt 5: Alerts, SLOs and dashboards

Use this after the code changes work.

```
Design only. Do not create or send anything.
1. Suggest 1-3 SLIs for the main user journey, as good events / total
   events, in a form we can set up in [SLO tool, for example Nobl9].
   Do not set targets.
2. For each alert: condition, reason, owner, runbook, and whether it should
   page someone or only create a ticket. Page only for user impact.
3. Show one single path to [ticket tool, for example ServiceNow], so we
   don't get duplicate incidents.
4. Say which data goes to [Dynatrace, CloudWatch, Power BI], who uses it,
   and why. Avoid sending the same data twice. Never use Power BI for alerts.
5. Draft one dashboard of at most 10 charts, starting with user impact.
```

## Prompt 6: Compare several services

```
Here are the analysis reports for [number] services. Compare them.
Which gaps repeat? Which should be fixed once in the shared library,
and which need work in each service? Suggest a rollout order.
```

---

## What to check yourself

- Read the full diff.
- Send one request in the dev environment and find that one trace, from start to finish.
- Open a log line. Confirm that it has the same trace ID and no customer data.

## What no prompt can decide

- Who owns incident creation
- Which on-call tool is the standard
- The SLO targets
- How long to keep data
