# Single prompt: review, improve and deploy the application dashboard

For an existing CloudWatch dashboard built with AWS CDK (Node.js). It analyses, compares, improves, tests, deploys to **dev**, verifies and summarises.

## Before you run it

- Use it only in dev. For production, use the normal pull request and pipeline.
- Never paste access keys into the chat or the code. The tool uses the credentials already set in the terminal. Short-lived SSO credentials are safer than permanent keys.
- The prompt is only an instruction. AWS permissions are the real protection, so use a dev role that can deploy only this stack.
- Take a screenshot of the current dashboard for a before-and-after comparison.
- Replace everything in [square brackets].

**For the first run,** add this line at the end of Step 3:

```
Stop here and wait for me to choose the improvements.
```

## The prompt

```
Review, improve and deploy our APPLICATION observability dashboard.
Work through all steps without waiting for me, unless a STOP rule applies.

SETTINGS
- Stack file: [path]          Stack name: [name]
- Allowed AWS account: [dev account ID]   Region: [region]
- Limits: failed 1%, p95 800 ms (proposals)
- Owner: [team]               Runbook: [link or "none"]

STOP RULES: stop, explain and wait for me if
- the AWS account or region is different from the settings
- the branch has uncommitted changes that you did not make
- cdk diff shows any replacement or deletion, or any change other than the
  application dashboard (security, IAM, other dashboards, other resources)
- a build, test or synth still fails after two attempts
- the live dashboard differs from the currently deployed template, because
  someone may have edited it in the console
Never print, log or save access keys. Never use --force or
--require-approval never. Never deploy with --all.

STEP 1: SAFETY
Run `aws sts get-caller-identity` and confirm the account. Create a new Git
branch. Save the live dashboard with `aws cloudwatch get-dashboard` to
backup/application-dashboard.json. Run cdk diff before any edit: if it is
not empty, stop.

STEP 2: ANALYSE
List every current widget: title, metric, dimension, statistic, position.
Check with read-only AWS commands that each metric has recent data.

STEP 3: COMPARE, score each out of 10 with a reason
1. Healthy now: requests, failed %, p95, p50 as top numbers
2. When it changed: trends with limit lines and a release marker
3. Worst endpoints first, using routes and never real IDs
4. Errors and response time for each dependency
5. One dropdown to change the API
6. Plain labels, at most 10 charts
7. Owner, runbook, links to logs and traces
8. Correct maths: p95 not average, safe with no traffic, missing data is
   never shown as healthy
9. No infrastructure or business metrics in the wrong dashboard
Say what is already good. Keep anything that beats this target.

STEP 4: IMPROVE
Make only improvements that today's data supports. Never invent a metric.
List the rest as "needs instrumentation".
Keep the stack name, construct IDs, logical IDs and dashboard name.
Do not change the infrastructure or business dashboards.
Confirm CDK classes in the installed aws-cdk-lib. Update the tests.

STEP 5: PROVE
Run build, tests, cdk synth and cdk diff. Show the real output.
Apply the STOP rules to the diff.

STEP 6: DEPLOY
Only if everything passed and no STOP rule applies:
npx cdk deploy [stack name] --exclusively

STEP 7: VERIFY
Read the live dashboard back, compare it with the code, and check that each
metric returns data. If it is broken, explain how to restore the backup.
Commit to the branch. Do not push or merge.

STEP 8: SUMMARY, one page
What was good | What changed and why | Score before and after |
Moved or removed | Needs instrumentation | Checks PASSED, FAILED or
NOT TESTED | How to roll back | What I should look at myself
```

## After it finishes, check yourself

1. Change the dropdown and confirm that every chart changes.
2. Compare one number with the API's own metrics page in AWS.
3. Choose an API with no traffic. It should show no data, not "healthy".
4. Read the full diff before merging.

## Good to know

- If several dashboards share one stack, the deployment covers the whole stack. That's fine as long as the diff shows only the application dashboard changing.
- Keep the dashboard name. Changing it replaces the dashboard and breaks saved links.
- For the infrastructure or business dashboard, reuse this prompt with a different Step 3 list.

Status: the prompt has not been run against a real project yet.
