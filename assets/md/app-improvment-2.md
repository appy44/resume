# Application dashboard: improvement 2, all APIs in one table

Date: 17 December 2026
Status: not built yet. Finish `app-improvment-1.md` first, because this table links to that dashboard.

## Goal

One page that answers "Is any API broken?", with one row per API.

```
API            Status      5xx %   p95 ms   Requests   Owner
payments-api   Attention   2.4     1,240    50,400     team-payments
reports-api    No data     -       -        -          team-reports
claims-api     Healthy     0.3     510      22,200     team-claims
```

The names and numbers are made up.

## Ways to build it in CloudWatch

The normal table widget shows one metric per row, so it can't put requests, errors and response time side by side for each API.

| Option | Result | Use it when |
|---|---|---|
| **Custom widget** (a small Lambda that returns a table) | Everything in one table | Chosen. New APIs appear automatically |
| Logs Insights table | One table from access logs | Every API writes the same log fields |
| Separate metric tables | One table for errors, one for p95 | You can't add a Lambda |

## Prompt

Replace everything in [square brackets].

```
Add an "All APIs" overview dashboard with AWS CDK (Node.js, TypeScript).
Put it in a NEW stack: [ApiOverviewStack]. Do not change existing stacks.
Account: [dev account ID]   Region: [region]
Limits (proposals): 5xx 1%, p95 800 ms
Our own metrics namespace, if any: [namespace or "none"]

RULES
Confirm the account with `aws sts get-caller-identity` first. If it is
different, stop. Work on a new Git branch. Never print, log or save access
keys. If a build or test still fails after two attempts, stop and explain.

FIRST, CHECK (read-only), then show me the plan and stop for approval
1. Find every API: REST, HTTP, and any service behind a load balancer.
2. List the metrics and dimensions that really exist for each one. REST and
   HTTP APIs use different names. Never invent one.
3. Say which APIs have no metrics.

THEN BUILD
- A CloudWatch custom widget, using a Lambda that returns an HTML table
- Columns: API, status, 5xx %, p95 (ms), requests, owner
- One row per API, found automatically, worst first
- Status: Attention (over a limit), Healthy, or No data. Use words as well
  as colour. No traffic or no metrics is never "Healthy".
- Owner comes from the API's "owner" tag. If missing, show "No owner".
- Use the dashboard's selected time range
- Link each API name to our application dashboard: [dashboard name]
- Escape all text before putting it in the HTML
- If one API fails to load, still show the others
- Read-only, least-privilege IAM. No wildcard write actions.
- Batch the metric requests and set a short Lambda timeout
- Set log retention for the Lambda

PROVE
Unit tests: healthy, over limit, no traffic, missing owner, one API failing.
Run build, tests, cdk synth and cdk diff, and show the real output.
The diff must show only new resources: dashboard, Lambda, its role and logs.
Estimate the monthly cost. Stop before deploying.
```

## Deploy it yourself

Read the IAM role's permissions in the diff first. They should only read. Then:

```
npx cdk deploy [ApiOverviewStack] --exclusively
```

## Good to know

- Viewers need permission to run the Lambda, or the table won't load. In shared dashboards, custom widgets are hidden by default.
- It shows one account and one region. For several accounts, build it in the monitoring account.
- Naming the dashboard `CloudWatch-Default` puts it on the CloudWatch home page. That affects everyone in the account, so agree on it first.
- Express services may record errors only in their own metrics. Give Claude the namespace, or that API may show "No data".

## Check after deploying

- [ ] Every API in the account has a row.
- [ ] The numbers for one API match its own metrics page.
- [ ] An API with no traffic shows "No data".
- [ ] Changing the time range changes the table.
- [ ] Each API name opens the application dashboard.
- [ ] A colleague with read-only access can see the table.

## Result

Fill this in after the run.

- What improved:
- What went wrong:
- What to do in improvement 3:
