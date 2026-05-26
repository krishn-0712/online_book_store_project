# Content Model and Publishing Standards

## Article structure

Use this structure for most iProfit knowledge-base articles:

1. **Title**
   - Start with a user task or clear concept.
   - Good: "Create a customer invoice"
   - Avoid: "Invoice module overview screen"

2. **Summary**
   - One or two sentences explaining the outcome.

3. **Applies to**
   - Module
   - Roles
   - Versions
   - Regions, if applicable

4. **Before you begin**
   - Required permissions
   - Master data
   - Settings
   - Related transactions

5. **Steps**
   - Numbered.
   - One action per step.
   - Include exact menu paths.

6. **Example**
   - Use realistic business data.
   - Include edge cases where useful.

7. **What happens next**
   - Ledger posting, stock update, approval trigger, notification, or report impact.

8. **Common mistakes**
   - Missing tax setup.
   - Incorrect posting date.
   - Unapproved document.
   - Inactive item/customer/vendor.

9. **Troubleshooting**
   - Symptoms and resolutions.
   - Link to deeper error articles.

10. **Related articles**
    - Setup, workflow, reports, and API references.

## Metadata schema

| Field | Required | Example |
| --- | --- | --- |
| `article_id` | Yes | `IPF-INV-STK-003` |
| `title` | Yes | `Resolve stock quantity mismatch` |
| `module` | Yes | `Inventory and Warehouse` |
| `submodule` | No | `Stock Count` |
| `article_type` | Yes | `Troubleshooting` |
| `roles` | Yes | `Warehouse User`, `System Administrator` |
| `difficulty` | Yes | `Beginner`, `Intermediate`, `Advanced` |
| `version` | Yes | `2026.05` |
| `region` | No | `Global`, `India`, `GCC` |
| `keywords` | Yes | `stock`, `adjustment`, `inventory mismatch` |
| `related_articles` | No | `IPF-INV-ADJ-001` |
| `owner` | Yes | `Product Documentation` |
| `last_reviewed` | Yes | `2026-05-26` |

## Article ID convention

```text
IPF-{MODULE}-{SUBMODULE}-{NUMBER}
```

Examples:

- `IPF-ADM-USR-001` - Add users and assign roles.
- `IPF-FIN-AR-001` - Create a customer invoice.
- `IPF-INV-STK-003` - Resolve stock quantity mismatch.
- `IPF-MFG-BOM-001` - Create a bill of materials.

## Tone and writing rules

- Use direct, simple language.
- Write for the user who is doing the task now.
- Prefer "Create a sales order" over "Sales order creation can be performed".
- Explain business impact when the action posts accounting, changes stock, or triggers approvals.
- Keep setup and task articles separate when they become too long.
- Use notes only for critical warnings, constraints, or irreversible actions.

## Required quality checklist

Before publishing an article:

- [ ] Title is task-based and searchable.
- [ ] Article ID is unique.
- [ ] Menu paths match the current product.
- [ ] Permissions are listed.
- [ ] Steps are tested in the product.
- [ ] Accounting, inventory, tax, or approval impact is explained.
- [ ] At least three search keywords are added.
- [ ] Related articles are linked.
- [ ] Screenshots or videos are attached where the workflow is visual.
- [ ] The article has an owner and review date.

## Content lifecycle

| Status | Meaning |
| --- | --- |
| Draft | Article is being written or migrated from source documents. |
| In review | Product owner, implementation expert, or support lead is validating it. |
| Approved | Ready to publish. |
| Published | Available in the customer knowledge base. |
| Needs update | Product behavior changed or feedback indicates confusion. |
| Deprecated | Replaced by a newer article or feature. |

## Feedback loop

Capture these signals from the help center:

- Searches with no results.
- Articles with low helpfulness scores.
- Support tickets linked to missing or unclear articles.
- Repeated chat questions.
- Release changes without matching documentation updates.

Each signal should create a documentation backlog item with module, severity, owner, and target release.

## AI-ready enrichment

To support future AI search or chatbot usage, every article should include:

- Short summary.
- Clear prerequisites.
- Structured steps.
- Known errors and exact error text.
- Synonyms for product terms.
- Related article IDs.
- Escalation criteria when support is required.
