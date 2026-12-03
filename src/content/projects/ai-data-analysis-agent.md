---
title: AI agent that analyzes spreadsheet data for enterprises
period: 2025 – present
summary: LLM agent that turns raw CSV data into statistics and interactive charts for Japanese enterprise customers.
stack: [OpenAI API, Python, Chart.js, pandas, DA-Code]
order: 1
---
## Context
An AI data-analysis agent used by Japanese enterprise customers. I own its LLM integration layer and evaluation stack.

## Approach
- Moved the agent across multiple OpenAI GPT generations and reduced non-deterministic behavior through prompt design and systematic failure analysis.
- Replaced manual spot-checks with an automated evaluation framework that combines LLM-based semantic scoring with DA-Code benchmark tasks.
- Added statistical functions, better chart-text extraction and interactive Chart.js charts from raw CSV.

## Challenge
Enterprise customers need exact numbers and correct Japanese formatting, so a plausible answer is not enough.

## Outcome
- Zero regressions across model migrations.
- Repeatable, objective accuracy measurement in place of manual checks.
- Japanese date localization and numeric-precision handling in 100% of export formats.
