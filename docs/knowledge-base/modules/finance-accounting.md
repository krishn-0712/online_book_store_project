# Finance and Accounting

**Article ID range:** `IPF-FIN-*`  
**Primary roles:** Finance User, Finance Manager, Business Owner, Auditor  
**Recommended priority:** P0

## Overview

Finance and Accounting manages receivables, payables, journals, chart of accounts, taxes, banking, fixed assets, budgets, period close, and financial statements. It is the system of record for business performance and compliance.

## Setup checklist

1. Confirm fiscal year and base currency.
2. Configure chart of accounts.
3. Set tax rules and tax registrations.
4. Import opening balances.
5. Configure customer and vendor posting accounts.
6. Set invoice, bill, payment, and journal numbering.
7. Connect bank accounts if bank feeds are supported.
8. Configure approval workflows for journals, bills, and payments.
9. Define cost centers, branches, and projects.
10. Validate financial reports before go-live.

## Core articles to publish

| Article ID | Title | Type |
| --- | --- | --- |
| `IPF-FIN-COA-001` | Set up the chart of accounts | How-to |
| `IPF-FIN-OB-001` | Import opening balances | Workflow |
| `IPF-FIN-AR-001` | Create a customer invoice | How-to |
| `IPF-FIN-AR-002` | Record a customer payment | How-to |
| `IPF-FIN-AP-001` | Create and approve a vendor bill | How-to |
| `IPF-FIN-BNK-001` | Reconcile a bank account | Workflow |
| `IPF-FIN-JRN-001` | Post a manual journal entry | How-to |
| `IPF-FIN-TAX-001` | Configure GST or sales tax | Reference |
| `IPF-FIN-CLS-001` | Close an accounting period | Best practice |
| `IPF-FIN-RPT-001` | Generate profit and loss, balance sheet, and cash flow reports | How-to |

## Sample article: Create a customer invoice

### Summary

Create a customer invoice to bill a customer for goods or services and post the receivable to the general ledger.

### Before you begin

- The customer must be active.
- Items, services, tax codes, and receivable accounts must be configured.
- If approval is enabled, the invoice may need approval before posting or sending.

### Steps

1. Go to **Finance > Accounts Receivable > Invoices**.
2. Select **New Invoice**.
3. Choose the customer and billing address.
4. Enter the invoice date, due date, branch, and currency.
5. Add item or service lines with quantity, rate, discount, tax code, and cost center.
6. Review totals, taxes, and payment terms.
7. Attach supporting documents if required.
8. Save as draft or submit for approval.
9. After approval, post and send the invoice to the customer.

### What happens next

iProfit updates accounts receivable, tax payable or receivable, revenue, and customer outstanding balance. If the invoice is linked to inventory, cost and stock postings may also occur based on configuration.

### Common mistakes

- Wrong tax code selected on invoice lines.
- Invoice date posted into a closed period.
- Customer credit limit exceeded.
- Item income account missing.

### Troubleshooting

| Symptom | Resolution |
| --- | --- |
| Invoice cannot be posted | Check approval status, closed period, missing accounts, and mandatory fields. |
| Tax total is incorrect | Review customer tax registration, item tax category, place of supply, and tax rule priority. |
| Invoice is not visible in reports | Confirm posting status, report date range, branch, and user permissions. |

## Month-end close checklist

- Post pending invoices and bills.
- Reconcile bank accounts.
- Review unallocated payments.
- Reconcile inventory valuation with general ledger.
- Post payroll and depreciation journals.
- Review tax liability reports.
- Lock the accounting period after approval.

## Related modules

- Sales and CRM
- Purchase and Procurement
- Inventory and Warehouse
- Reports and Analytics
- Administration and Settings
