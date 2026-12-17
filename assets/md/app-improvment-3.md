# Application dashboard: improvement 3, choose a service and an endpoint

Date: 17 December 2026
Status: not built yet. Get the "All services" table from `app-improvment-2.md` working first. If something then breaks, you'll know which part caused it.

## Goal

Two dropdowns above the table:

| Choice | What the table shows |
|---|---|
| All services | One row per service, worst first |
| One service | One row per endpoint, worst first |
| One service and one endpoint | Only that endpoint |

The numbers at the top follow the choice.

```
Service [payments-api v]   Endpoint [All endpoints v]   [Apply]

Requests per minute 420  |  Failed 2.4%  |  Slowest 5% 1,240 ms

Endpoint             Status      Failed   Slowest 5%   Per minute
POST /payments       Attention   9.8%     2,140 ms     96
POST /refunds        Healthy     0.3%     420 ms       30
GET /accounts        Healthy     0.2%     310 ms       84
GET /payments/{id}   Healthy     0.1%     240 ms       210
```

The names and numbers are made up.

## How it works in CloudWatch

- CloudWatch's own dropdown (a dashboard variable) can switch between services. AWS's page about it doesn't mention an "All" choice, or a second dropdown that depends on the first. So both dropdowns go inside the custom widget.
- Custom widgets can't run JavaScript, so the user chooses and then clicks **Apply**.
- The dropdowns change only this widget, not the other graphs on the page. For graphs, link to the service's own dashboard.
- Endpoint rows need endpoint data. API Gateway may need detailed metrics turned on, which cost extra. An Express app may already send its own.

## Two calculation rules

1. **Failed % for All** = total errors / total requests. Never average the percentages. Example: one API has 10 requests and 50% errors, another has 10,000 and 0%. The average says 25%. The real figure is about 0.05%.
2. **p95 can't be averaged.** For All, show the worst API's p95 and label it that way.

## Prompt

Run it in the project that already has the "All APIs" widget. Replace everything in [square brackets].

```
Extend our "All APIs" CloudWatch custom widget with two dropdowns and an
Apply button. It is in the stack [ApiOverviewStack], built with AWS CDK
(Node.js, TypeScript). Do not change any other stack.
Account: [dev account ID]   Region: [region]
Limits (proposals): 5xx 1%, p95 800 ms

RULES
Confirm the account with `aws sts get-caller-identity` first. If it is
different, stop. Work on a new Git branch. Never print, log or save access
keys. If a build or test still fails after two attempts, stop and explain.
Never invent a metric, dimension or log field.

CloudWatch custom widgets can't run JavaScript. Use an HTML form with
cwdb-action, and read the choices from widgetContext.forms.

1. Service: "All services" (default), then every service found.
2. Endpoint: "All endpoints", then that service's endpoints. If no service
   is chosen, show "Choose a service first".
3. All services: one row per service, worst first.
   One service: one row per endpoint, worst first.
   One endpoint: only that row.
4. Top numbers follow the choice: requests, failed %, slowest 5%.
5. For All, calculate failed % as total errors / total requests. Never
   average percentages. Never average p95: show the worst one and label it.
6. If the service changes, reset the endpoint.
7. Keep the choice when the dashboard refreshes, if CloudWatch allows it.
   Prove it, or tell me it can't.
8. Check the chosen values against the list you found. Never put them
   directly into a query or the HTML.
9. No endpoint data: say "Endpoint metrics are not available" and tell me
   what it would take and cost. Do not turn anything on.
10. Tests: all, one service, one endpoint, no data, invalid choice.

Show the plan first and wait for my approval. Then build it.
Run build, tests, cdk synth and cdk diff, and show the real output.
The diff must show changes only in [ApiOverviewStack], with no new write
permissions. Stop before deploying.
```

## Deploy it yourself

```
npx cdk diff [ApiOverviewStack] --exclusively
npx cdk deploy [ApiOverviewStack] --exclusively
```

## Check after deploying

- [ ] "All services" shows every service.
- [ ] Choosing a service and clicking Apply shows only its endpoints.
- [ ] Choosing one endpoint shows only that row, and the top numbers match it.
- [ ] Changing the service resets the endpoint.
- [ ] The requests of all endpoints add up to the service's total. If not, some routes are missing.
- [ ] A service with no data shows "No data", not "Healthy".
- [ ] You know what happens to the choice when the dashboard refreshes.

## Result

Fill this in after the run.

- What improved:
- What went wrong:
- What to do in improvement 4:

## Sources (checked 17 December 2026)

- Dashboard variables: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_dashboard_variables.html
- Custom widget interactivity: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/add_custom_widget_dashboard_interactivity.html
