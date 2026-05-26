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

## How to preview

Open `portal/index.html` in a browser. No build tools are required.

## Notes for module-wise Word documents

The user mentioned module-wise Word documents, but no `.doc` or `.docx` attachments are currently present in this repository. Use `docs/knowledge-base/templates/word-doc-ingestion-checklist.md` to convert those documents into publishable iProfit articles when they are added.
