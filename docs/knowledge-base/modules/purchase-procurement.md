# Purchase and Procurement

**Article ID range:** `IPF-PUR-*`  
**Primary roles:** Purchase Manager, Procurement User, Finance User, Warehouse User  
**Recommended priority:** P1

## Overview

Purchase and Procurement manages supplier onboarding, purchase requests, quotations, purchase orders, goods receipt, vendor bills, landed cost, approvals, and supplier performance. It supports the Procure to Pay process.

## Setup checklist

1. Import vendors and vendor contacts.
2. Configure item purchasing details and preferred vendors.
3. Define purchase request and purchase order approval rules.
4. Configure tax and withholding rules for vendor bills.
5. Set receiving warehouses and inspection rules.
6. Configure landed cost components.
7. Define three-way matching tolerances.
8. Connect procurement reports to budgets and cash flow.

## Core articles to publish

| Article ID | Title | Type |
| --- | --- | --- |
| `IPF-PUR-VEN-001` | Create and approve a vendor | How-to |
| `IPF-PUR-PR-001` | Create a purchase request | How-to |
| `IPF-PUR-RFQ-001` | Compare supplier quotations | Workflow |
| `IPF-PUR-PO-001` | Create a purchase order | How-to |
| `IPF-PUR-GRN-001` | Receive goods against a purchase order | Workflow |
| `IPF-PUR-BILL-001` | Match a vendor bill with PO and GRN | Workflow |
| `IPF-PUR-LC-001` | Allocate landed costs | How-to |
| `IPF-PUR-RPT-001` | Review vendor performance reports | How-to |

## Sample article: Create a purchase order

### Summary

Create a purchase order to request goods or services from a vendor and control purchasing commitments before receiving and billing.

### Before you begin

- Vendor and items must be active.
- Purchase accounts and tax codes must be configured.
- Approval workflow should be enabled for controlled purchasing.

### Steps

1. Go to **Purchase > Purchase Orders**.
2. Select **New Purchase Order**.
3. Choose the vendor, delivery warehouse, currency, and expected delivery date.
4. Add item or service lines with quantity, rate, discount, and tax code.
5. Add freight, insurance, or other landed-cost placeholders if known.
6. Attach supplier quotation or supporting documents.
7. Save as draft or submit for approval.
8. After approval, send the purchase order to the vendor.

### What happens next

iProfit records the purchase commitment. When goods are received, inventory is updated. When the vendor bill is matched and posted, payables and expenses or inventory valuation are updated.

### Common mistakes

- Selecting the wrong warehouse.
- Bypassing approval by creating bills directly.
- Missing tax treatment for imports or inter-state purchases.
- Not updating expected delivery date when the vendor confirms a delay.

### Troubleshooting

| Symptom | Resolution |
| --- | --- |
| PO cannot be approved | Check approval limits, budget control, mandatory fields, and vendor status. |
| GRN quantity differs from PO | Use partial receipt rules or update the purchase order if allowed. |
| Vendor bill does not match | Review three-way matching tolerance, tax, freight, and quantity differences. |

## Procure to Pay content path

1. Create purchase request.
2. Compare vendor quotations.
3. Create purchase order.
4. Receive goods or services.
5. Match vendor bill.
6. Approve payment.
7. Reconcile vendor ledger.

## Related modules

- Inventory and Warehouse
- Finance and Accounting
- Reports and Analytics
- Administration and Settings
