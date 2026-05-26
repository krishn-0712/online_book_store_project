# Knowledge Base Governance

## Ownership model

| Area | Owner | Reviewer |
| --- | --- | --- |
| Information architecture | Product Documentation | Product leadership |
| Finance articles | Finance product owner | Implementation lead |
| Inventory articles | Inventory product owner | Support lead |
| Sales and CRM articles | Sales product owner | Customer success lead |
| Admin and security articles | Platform product owner | Security/admin lead |
| API articles | Engineering or integrations lead | Partner support lead |
| Release notes | Product manager | QA and support |

## Publishing workflow

1. Draft article from product behavior, support ticket, release note, or source document.
2. Add metadata and related articles.
3. Validate steps in the product.
4. Review with module owner.
5. Review for tone and formatting.
6. Publish.
7. Monitor feedback and search analytics.

## Review cadence

| Content type | Review trigger |
| --- | --- |
| P0 setup articles | Every major release or when setup flow changes. |
| Finance, tax, payroll articles | Any statutory or posting logic change. |
| Troubleshooting articles | When support ticket patterns change. |
| API articles | Any endpoint, payload, auth, or rate-limit change. |
| Release notes | Every release. |

## Documentation backlog sources

- Product release changes.
- Support tickets with repeated answers.
- Search terms with no results.
- Customer onboarding questions.
- Implementation project lessons learned.
- Sales demo objections.
- Compliance or audit findings.

## Metrics

Track these metrics monthly:

- Search success rate.
- Searches with no results.
- Article helpfulness score.
- Top viewed articles by module.
- Support deflection rate.
- Tickets linked to knowledge-base articles.
- Articles overdue for review.
- Release changes missing documentation.

## Escalation criteria

An article should tell users to contact support when:

- Data correction requires database or backend intervention.
- Accounting postings are inconsistent after standard reconciliation.
- Payroll or statutory reports may be legally incorrect.
- Integration logs show repeated server-side failures.
- User access appears compromised.
- A documented step produces a different result in the current product version.

## Versioning rules

- Add version metadata to every article.
- Keep current-version content primary.
- Use warning boxes for version-specific behavior.
- Archive deprecated workflows but keep redirects for old URLs.
- Link release notes to affected articles.

## Localization rules

Create regional variants only when behavior differs by law, tax, language, or business convention. Use the global article as the parent and add region-specific sections for India, GCC, US, EU, or other target markets.

## Support handoff

Support agents should be able to:

- Search by article ID, error text, or customer phrase.
- Send article links directly to customers.
- Flag article gaps from tickets.
- See known issues and escalation notes.
- Request urgent updates for high-volume incidents.
