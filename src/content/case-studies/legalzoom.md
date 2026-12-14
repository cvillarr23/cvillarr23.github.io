---
title: 'LegalZoom: intern to senior engineer'
company: LegalZoom
description: >-
  How I went from intern to senior engineer at LegalZoom, automating legal
  filings with AI-assisted forms, state payments and in-house filing bots.
intro: >-
  I joined LegalZoom as an intern in June 2023 and have stayed on the team that
  automates legal filings: preparing documents, paying state fees and
  submitting to government sites. Most of my work replaces a step an agent did
  by hand with software that does it, checks its own output, and pages us when
  it breaks. In 2026 that increasingly meant code written by AI and verified
  by tests built from real past work.

timeline:
  - date: 2023-06
    role: Software Engineer Intern
    note: >-
      Connected product filing flows to a new in-house bot platform, so a
      filing could launch a per-state browser bot as a Kubernetes job.
  - date: 2023-08
    role: Software Engineer
    note: >-
      Rebuilt a special-filings workflow platform from C# .NET into Kotlin and
      Spring Boot. Ran print-and-ship integrations with outside print vendors.
      Cut a slow Spring Boot test suite by about 70% by running local AWS
      stand-ins concurrently and removing the flaky tests.
  - date: 2025-01
    role: Software Engineer II
    note: >-
      Moved filing bots from a third-party automation platform to the in-house
      one. Rolled out Datadog APM, tracing and metrics. Rewrote GitHub Actions
      CI/CD with automated release tagging and deploys. In 2026, built MCP
      servers that give AI assistants read-only production context, and led a
      cross-team service-authentication migration.
  - date: 2026-08
    role: Senior Software Engineer
    note: >-
      Scaled an AI-assisted workflow for building filing-form templates, and
      led a four-engineer product launch.

projects:
  - id: ai-docgen
    title: AI-assisted filing forms
    problem: >-
      Each county has its own paper filing form, and preparing them was manual
      work. Adding support for a new form was a custom build each time.
    did: >-
      Built a workflow that turns a blank county form into a tested template,
      with Claude Code writing the fill code and automated checks against past
      filings before release. Also built the fill service, template storage
      and promotion, and a browser editor for reviewing a form’s fields.
    result: >-
      20 California counties live. The first county took about a month; later
      ones took about a day each. Teammates now use the same workflow for
      business-formation forms in other states.
    tech: [Claude Code, Python, Kotlin, Spring Boot, WebSockets, AWS]
  - id: tax-payments
    title: California LLC annual tax payments
    problem: >-
      Every California LLC owes an annual tax to the Franchise Tax Board, and
      missing it means penalties and loss of good standing. We had no way to
      pay it on a customer’s behalf.
    did: >-
      Owned the launch and split it into PR-sized pieces for four engineers
      across checkout, the customer dashboard, the workflow engine and the bot
      platform, and saw it through finance, legal and security review. Built
      the Playwright bot that makes the payment, designed so a payment is never
      made twice, with a regression suite and a rollout dashboard.
    result: >-
      The first live payment went through 31 days after kickoff, and customers
      could buy it a few days later.
    tech: [Kotlin, Playwright, Camunda BPMN, Kubernetes, Datadog]
  - id: record-access
    title: Business-record access requests
    problem: >-
      Requests for online access to a company’s California business record
      arrived by email and were approved by hand, one at a time.
    did: >-
      Built it end to end: email intake, one workflow per request, automated
      approval for requests that pass verification, a dashboard, monitors whose
      alerts carry their own troubleshooting steps, and reporting.
    result: >-
      Requests that pass verification are approved without waiting on a
      person. The rest go to a person with the reason attached.
    tech: [Kotlin, Spring Boot, Camunda BPMN, Playwright, Datadog]
  - id: ai-tooling
    title: AI tooling for engineers and agents
    problem: >-
      Engineers and AI assistants debugging production needed context without
      broad database or console access.
    did: >-
      Built read-only MCP servers for order, workflow and job state, and
      bundled them with skills in a team plugin. Rewrote a shared Slack support
      bot so another team can add its channel with configuration instead of
      code.
    result: >-
      The bot is used across several teams, and another team built its own MCP
      tools on the same pattern.
    tech: [TypeScript, Kotlin, Model Context Protocol, Claude Code, Slack API]
  - id: ci-auth
    title: Faster CI and a service-auth upgrade
    problem: >-
      Slow builds, and dashboards and monitors edited by hand in the UI.
    did: >-
      Added a Gradle remote build cache and made PR end-to-end tests opt-in.
      Moved dashboards and monitors into YAML, validated in CI. Led a
      cross-team service-authentication upgrade, with staged rollouts and
      rollback, including a change to a shared .NET library so other teams’
      services could adopt it.
    result: >-
      The CI test step is 40–60% faster, and monitoring changes go through
      code review.
    tech: [Gradle, GitHub Actions, Argo CD, Datadog, OAuth 2.0]
  - id: bots-in-house
    title: Moving filing bots in-house
    problem: >-
      State filing bots ran on a third-party automation platform and were hard
      to test, version and scale.
    did: >-
      Connected filing products to an in-house bot platform that runs each bot
      as a Kubernetes job, and released business-formation bots on it.
    result: >-
      The migrated bots match the old platform’s success rate, with code
      review, tests and deploys like any other service.
    tech: [Kotlin, Playwright, Kubernetes, Spring Boot]

skills:
  - group: Languages
    items: [Kotlin, Java, Python, TypeScript, 'C#', SQL]
  - group: Backend and workflow
    items: [Spring Boot, Camunda BPMN, Kafka, REST, Playwright]
  - group: Cloud and DevOps
    items: [AWS, Kubernetes, Argo CD, Docker, GitHub Actions, Gradle]
  - group: Observability and data
    items: [Datadog (APM, monitors as code), Snowflake]
  - group: AI
    items: [Claude Code, MCP servers, AI code generation with automated verification]
---
