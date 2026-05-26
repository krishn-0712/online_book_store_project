# Reports and Analytics

**Article ID range:** `IPF-RPT-*`  
**Primary roles:** Business Owner, Finance Manager, Department Manager, Analyst  
**Recommended priority:** P1

## Overview

Reports and Analytics provides operational, financial, compliance, and management reporting across iProfit ERP. It includes dashboards, standard reports, saved filters, scheduled reports, exports, KPIs, and audit-ready drilldowns.

## Setup checklist

1. Define company KPIs and reporting owners.
2. Configure branches, departments, cost centers, and projects for reporting dimensions.
3. Assign report permissions by role.
4. Create dashboard templates for executives and departments.
5. Configure scheduled reports.
6. Validate finance, inventory, sales, purchase, and payroll reports after go-live.
7. Define export and data retention policies.

## Core articles to publish

| Article ID | Title | Type |
| --- | --- | --- |
| `IPF-RPT-DASH-001` | Create and customize dashboards | How-to |
| `IPF-RPT-FIN-001` | Generate financial statements | How-to |
| `IPF-RPT-INV-001` | Review stock summary and stock ledger | How-to |
| `IPF-RPT-SAL-001` | Analyze sales performance | How-to |
| `IPF-RPT-PUR-001` | Analyze purchase and vendor performance | How-to |
| `IPF-RPT-SCH-001` | Schedule reports by email | How-to |
| `IPF-RPT-SEC-001` | Control access to sensitive reports | Best practice |
| `IPF-RPT-DRL-001` | Drill down from reports to source transactions | Concept |

## Sample article: Create an executive dashboard

### Summary

Create an executive dashboard that shows revenue, cash position, receivables, payables, inventory value, and profitability in one view.

### Before you begin

- You must have dashboard customization permission.
- Finance, sales, purchase, and inventory data should be posted.
- Branch and cost-center access should be configured.

### Steps

1. Go to **Reports > Dashboards**.
2. Select **New Dashboard**.
3. Choose **Executive Dashboard** as the layout.
4. Add widgets for revenue, gross margin, cash balance, overdue receivables, overdue payables, stock value, and top customers.
5. Apply filters for company, branch, period, and currency.
6. Save the dashboard.
7. Share it with selected roles or users.

### What happens next

Users with access can view the dashboard. Each widget should allow drilldown to the underlying report and source transactions where permissions allow.

### Common mistakes

- Sharing finance widgets with operational users who should not see margins or cash.
- Comparing reports with different date filters.
- Ignoring unposted documents that are excluded from official reports.

### Troubleshooting

| Symptom | Resolution |
| --- | --- |
| Dashboard totals do not match a report | Compare date range, branch, currency, posting status, and report basis. |
| User cannot see a widget | Check dashboard sharing, report permission, and data-level restrictions. |
| Scheduled report email is missing | Confirm schedule, recipient email, export permission, and email delivery logs. |

## Reporting principles

- Every report should show filters clearly.
- Users should be able to drill down to source transactions.
- Sensitive reports must respect role and data-level permissions.
- Exported reports should include timestamp, user, filters, and company.
- Management dashboards should not replace statutory financial reports.

## Related modules

- Finance and Accounting
- Inventory and Warehouse
- Sales and CRM
- Purchase and Procurement
- HR and Payroll
