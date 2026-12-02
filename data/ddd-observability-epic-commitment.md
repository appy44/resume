# DDD Observability & Traceability Enablement through Skillet

**Capacity commitment:** 40% allocation of one engineer.  
**Initial scope:** DDD applications.  
**Backlog estimate:** 92 story points (preliminary).

## Objective

Enable engineers to implement standardized observability and end-to-end traceability in DDD applications using reusable skills distributed through Skillet. Use validated PoCs as reference implementations and templates, and enhance existing shared library capabilities where required. The approach should be extensible to other application patterns in the future.

## Current status

| Activity | Status |
|---|---|
| Discovery and SLI/SLO catalog | Completed |
| CloudWatch dashboard PoC | In progress |
| Observability platform selection | Pending alignment |
| Shared library traceability | Limited coverage; assessment and enhancement required |
| Templates, skills, testing and rollout | Planned |

## Proposed approach

Continue the AWS-native-first PoC for infrastructure and application monitoring. Evaluate centralized observability and distributed tracing requirements alongside existing enterprise capabilities. The recommendation is to retain CloudWatch for local infrastructure and application monitoring and make the required telemetry available in Dynatrace for centralized visibility, business observability and end-to-end correlation, in alignment with Principal's enterprise standards. Final platform selection, telemetry routing and alert/SLO ownership remain subject to alignment. AWS-native distributed tracing is also an option.

Assess and enhance the shared library to support consistent runtime instrumentation, request and trace context propagation across synchronous and asynchronous boundaries, and trace/log correlation. Reuse existing infrastructure provisioning capabilities; no CDK construct library changes are assumed in this epic.

## Epic backlog

Story points represent relative effort, complexity and uncertainty, not time. Proposed sizing: XS = 1, S = 2–3, M = 5, L = 8, XL = 13 (split where practical). Estimates cover remaining work, including story-level validation.

| ID | Story | Key scope | Points | Size |
|---|---|---|---:|:---:|
| OBS-01 | Complete CloudWatch dashboard PoC | Native metrics, dashboards and alarm validation | 3 | S |
| OBS-02 | Align observability platform selection | CloudWatch, Dynatrace, tracing and telemetry routing | 3 | S |
| OBS-03 | Create reusable SLI/SLO templates | Implementation templates based on completed catalog | 5 | M |
| OBS-04 | Enhance shared library instrumentation | Assess gaps; standardize custom metrics, logs and metadata where required | 8 | L |
| OBS-05 | Enhance shared library traceability | Assess existing coverage; implement context propagation and trace/log correlation | 8 | L |
| OBS-06 | Develop reference implementation PoCs | Validate monitoring and end-to-end tracing patterns for skill development | 8 | L |
| | **Milestone 1 — Foundation and reference PoCs** | | **35** | |
| OBS-07 | Create infrastructure observability skill | Standard native resource monitoring, dashboards and alarms | 5 | M |
| OBS-08 | Create application observability skill | Application metrics, SLIs, dashboards and alarms | 8 | L |
| OBS-09 | Create integration observability skill | Queue, stream, outbox and consumer monitoring | 5 | M |
| OBS-10 | Create traceability skill | Shared library adoption, instrumentation and exporter configuration | 5 | M |
| OBS-11 | Create business observability skill | Business events and correlation for a representative workflow | 8 | L |
| OBS-12 | Enable centralized telemetry and SLO management | Approved platform integration and SLO/alert configuration | 8 | L |
| | **Milestone 2 — Skills and integration** | | **39** | |
| OBS-13 | Package and publish skills through Skillet | Versioning, distribution and local installation | 5 | M |
| OBS-14 | Validate skills in DDD demo application | Apply installed skills; deploy and test metrics, alarms, tracing, repeat execution and regressions | 8 | L |
| OBS-15 | Document adoption and roll out | Installation guidance, feedback and wider DDD release | 5 | M |
| | **Milestone 3 — Distribution, testing and rollout** | | **18** | |
| | **Total** | **15 stories** | **92** | |

## Capacity and commitment

Commit 40% engineering allocation to this epic. Plan and prioritize stories within that capacity. The 92-point backlog is a preliminary scope estimate, not a fixed-date delivery commitment. Story points are not directly convertible to hours, days or allocation percentages. Sprint-level commitments and release forecasts should be based on observed velocity at the agreed allocation and refined during grooming.

## Expected outcome / acceptance criteria

- Reusable SLI/SLO templates and validated reference implementations are available.
- Shared library enhancements enable consistent instrumentation and end-to-end context propagation for supported DDD patterns.
- Standard observability and traceability skills are packaged, published and installable locally through Skillet.
- A representative DDD demo application validates skill execution, metrics, dashboards, alarms, trace continuity and regression behavior.
- Adoption guidance is published and validated skills are rolled out to the wider DDD engineering audience.

## Dependencies and scope boundaries

Platform alignment, repository and environment access, shared library assessment and Skillet publishing support are required. Existing provisioning components will be reused. Any confirmed CDK construct library changes will be separately assessed and estimated. Non-DDD adoption, migration of every existing application, comprehensive multi-runtime support, legacy WebSphere instrumentation and Skillet platform development are outside the initial scope.

The sizing scale is proposed and should be aligned with the team's existing estimation convention. Actual library gaps and platform integration complexity remain to be verified.
