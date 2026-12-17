# Application dashboard: improvement 1

Date: 17 December 2026
Based on a written description of the deployed dashboard, not a screenshot. Check each point against the real page.

## What is deployed now, top to bottom

1. Name and time range
2. HTTP method dropdown (Express only): GET, POST and others
3. Application health, details, how to read
4. Numbers: API requests, without server error %, server errors 5xx, client errors 4xx, p95 (ms), p50 (ms)
5. API traffic and errors, with graphs: without server error %, server error rate %, requests and errors, response time (ms)
6. Top 10 requests by path and status (uses the selected method)
7. Event publication (outbox), with graphs
8. Notes about these metrics

## What is good: keep it

- Health numbers come first, then graphs, then detail.
- p50 and p95 are both shown.
- 4xx and 5xx are separate. 4xx is usually the caller's mistake, and 5xx is ours.
- The outbox section. Without it, an API can look healthy while its events are never published.

## What to improve

| Now | Problem | Change |
|---|---|---|
| "Details" and "How to read" near the top | They push the numbers down | One short line at the top, the rest at the bottom |
| "Without server error %" and "server error %" | Same fact twice | Keep server errors % only |
| HTTP method dropdown, Express only | It may change only some widgets | Group those widgets and mark them "(filtered by method)" |
| Top 10 by path and status | Busy isn't the same as broken | Most 5xx first, then a table of the slowest paths |
| Outbox graphs | May show only how many were published | Show waiting, oldest waiting and failed |

**Check whether these exist:** limit lines, release marker, API dropdown, owner and runbook, calls to other services or the database.

## Target order

```
Title | owner | environment | runbook
1. HEALTHY NOW?   Requests | Server errors % | p95 | p50 | Oldest waiting event
2. WHEN?          Server errors % + limit   | Response time + limit
                  Requests                  | Client errors 4xx
3. WHERE?         [method filter]  Most failing paths | Slowest paths
4. EVENTS         Waiting | Oldest waiting | Failed to publish
5. HOW TO READ    short notes
```

## Prompt

This works on its own, in a new chat. Replace everything in [square brackets].

```
Improve our deployed APPLICATION observability dashboard, built with AWS CDK.

SETTINGS
- Stack file: [path]          Stack name: [name]
- Allowed AWS account: [dev account ID]   Region: [region]
- Limits: server errors 1%, p95 800 ms (proposals)
- Owner: [team]               Runbook: [link or "none"]

STOP RULES: stop, explain and wait for me if
- the AWS account or region is different from the settings
- the branch has uncommitted changes that you did not make
- cdk diff shows any replacement or deletion, or any change other than the
  application dashboard
- a build, test or synth still fails after two attempts
- the live dashboard differs from the deployed template
Never print, log or save access keys. Never use --force or
--require-approval never. Never deploy with --all.

BEFORE EDITING
Confirm the account. Create a Git branch. Save the live dashboard to
backup/application-dashboard-1.json. Run cdk diff: if it is not empty, stop.

CHANGES
1. Reorder it: healthy now, when it changed, which path, events, how to read.
2. Move "Details" and "How to read" to the bottom. Keep one header line with
   owner, environment and runbook.
3. Remove "without server error %" where it repeats server error %.
4. List which widgets the HTTP method dropdown changes. Group them, and add
   "(filtered by method)" to their titles.
5. Sort the path table by 5xx count. Add a table of the slowest paths by p95
   with their request count. Use routes, never real IDs.
6. For the outbox, show events waiting, age of the oldest waiting event and
   failed publishes. If a metric doesn't exist, list it as "needs
   instrumentation". Do not invent it.
7. Add limit lines for server errors % and p95, if missing.
8. Keep at most 10 charts. Tell me which ones you removed and why.
Keep the stack name, construct IDs, logical IDs and dashboard name.
Do not change the infrastructure or business dashboards.

PROVE, DEPLOY, VERIFY
Run build, tests, cdk synth and cdk diff. Show the real output and apply the
STOP rules. If everything passes: npx cdk deploy [stack name] --exclusively
Then read the live dashboard back and check that each metric returns data.
Commit to the branch. Do not push or merge.

SUMMARY, one page
What changed and why | Widgets before and after | Needs instrumentation |
Checks PASSED, FAILED or NOT TESTED | How to roll back
```

## Check after deploying

- [ ] Choose `POST` in the dropdown. Which numbers change? Widgets that don't change must not look filtered.
- [ ] Server errors % and p95 show a limit line.
- [ ] The most failing path is at the top of the table.
- [ ] The outbox section shows events waiting, not only events published.
- [ ] With no traffic, it shows no data, not "healthy".

## Result

Fill this in after the run.

- What improved:
- What went wrong:
- What to do in improvement 2:
