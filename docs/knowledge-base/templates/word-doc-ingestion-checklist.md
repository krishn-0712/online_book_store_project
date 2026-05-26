# Word Document Ingestion Checklist

Use this checklist when module-wise Word documents are added for iProfit ERP. The goal is to convert each document into structured, searchable, support-ready articles.

## 1. Inventory source documents

Create a tracker with these columns:

| Field | Description |
| --- | --- |
| Source file | Original Word document name. |
| Module | Finance, Inventory, Sales, etc. |
| Owner | Person responsible for validation. |
| Version/date | Source document version or date. |
| Status | Not started, extracting, in review, approved, published. |
| Target articles | Article IDs generated from this document. |

## 2. Split by article intent

Do not publish long Word manuals as one article. Split them into:

- Setup articles.
- Task articles.
- Workflow articles.
- Reference articles.
- Troubleshooting articles.
- FAQs.

## 3. Normalize terminology

For each document:

- Replace inconsistent product names with "iProfit".
- Standardize module names from `information-architecture.md`.
- Standardize menu paths.
- Map old field labels to current product labels.
- Add synonyms for search where users may use legacy terms.

## 4. Add metadata

Every extracted article must include:

- Article ID.
- Module and submodule.
- Article type.
- Roles.
- Difficulty.
- Version.
- Region.
- Keywords.
- Related articles.
- Owner and last reviewed date.

## 5. Validate business logic

Ask the module owner to verify:

- Steps match the current product.
- Screenshots are current.
- Required permissions are correct.
- Accounting, inventory, tax, payroll, or approval impacts are accurate.
- Edge cases and restrictions are documented.

## 6. Convert screenshots and diagrams

For each screenshot:

- Remove sensitive customer data.
- Crop to the relevant screen.
- Add alt text.
- Name files using article ID and sequence number.
- Example: `IPF-FIN-AR-001-step-03.png`.

## 7. Create related article links

Add links between:

- Setup and task articles.
- Task and troubleshooting articles.
- Workflow and report articles.
- Functional and API articles.
- Release notes and changed articles.

## 8. Publish review

Before publication:

- Run the article quality checklist in `content-model.md`.
- Test steps in iProfit.
- Confirm search keywords.
- Confirm no confidential customer data remains.
- Confirm support team can use the article to answer tickets.

## 9. Suggested conversion workflow

1. Upload Word documents to a source folder.
2. Create a tracker using the table above.
3. Extract headings and screenshots.
4. Split content into article templates.
5. Add metadata and related links.
6. Validate with module owner.
7. Publish to the help center.
8. Monitor search and support feedback.
