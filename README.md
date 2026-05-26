# iProfit ERP Knowledge Base

This repository now contains a module-wise, competitor-informed knowledge-base blueprint for iProfit ERP. It is designed to become a help portal similar to Zoho Help, with stronger role-based journeys, advanced search metadata, implementation playbooks, and support-ready article templates.

## What is included

- `portal/index.html` - a self-contained static prototype of the iProfit Help Center homepage.
- `docs/knowledge-base/README.md` - executive overview and recommended knowledge-base model.
- `docs/knowledge-base/information-architecture.md` - navigation, taxonomy, roles, article types, and search metadata.
- `docs/knowledge-base/competitor-benchmark.md` - benchmark of Zoho, NetSuite, SAP, Microsoft Dynamics, Odoo, ERPNext, Sage Intacct, Acumatica, Infor, and TallyPrime.
- `docs/knowledge-base/content-model.md` - article structure, metadata schema, quality checklist, and publishing rules.
- `docs/knowledge-base/modules/` - ready-to-expand module-wise knowledge articles for core ERP areas.
- `docs/knowledge-base/templates/` - reusable article and Word document ingestion templates.

## Recommended model

The strongest approach for iProfit is a hybrid model:

1. Zoho-style simple module categories for fast browsing.
2. NetSuite-style searchable support articles, best practices, and article IDs.
3. Microsoft Learn-style role-based learning paths.
4. SAP-style administrator, configuration, audit, and compliance depth.
5. Odoo/ERPNext-style implementation transparency and community-ready examples.

## How to preview the working website

No build step is required. Use either option:

1. Open `index.html` or `portal/index.html` directly in a browser.
2. Serve the repository locally for a more realistic preview:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/`.

## Prototype features

- Interactive article search by task, error, module, role, keyword, or article ID.
- Module and article-type filters.
- Dynamic article detail panel with steps, impact, common mistakes, troubleshooting, and related links.
- ERP module browsing cards.
- Business-process journeys such as Lead to Cash, Procure to Pay, Plan to Produce, and Record to Report.
- Competitor benchmark section.
- Mock support-ticket form that demonstrates the expected support workflow.
- Direct links from website sections to the underlying Markdown knowledge-base documentation.

## Notes for module-wise Word documents

The user mentioned module-wise Word documents, but no `.doc` or `.docx` attachments are currently present in this repository. Use `docs/knowledge-base/templates/word-doc-ingestion-checklist.md` to convert those documents into publishable iProfit articles when they are added.
