# Sales and CRM

**Article ID range:** `IPF-SAL-*`  
**Primary roles:** Sales User, Sales Manager, Finance User, Business Owner  
**Recommended priority:** P1

## Overview

Sales and CRM manages leads, customers, opportunities, quotations, sales orders, pricing, discounts, credit checks, shipments, invoices, and collections follow-up. It supports the Lead to Cash process.

## Setup checklist

1. Configure lead sources and sales stages.
2. Import customers and contacts.
3. Define price lists, discounts, and customer groups.
4. Configure quotation and sales order numbering.
5. Set credit limits and credit-control rules.
6. Connect sales orders to inventory reservation and fulfillment.
7. Configure invoice and payment handoff to finance.
8. Set sales approval rules for discount, margin, and credit override.

## Core articles to publish

| Article ID | Title | Type |
| --- | --- | --- |
| `IPF-SAL-LED-001` | Create and qualify a lead | How-to |
| `IPF-SAL-OPP-001` | Track a sales opportunity | How-to |
| `IPF-SAL-QTN-001` | Create a customer quotation | How-to |
| `IPF-SAL-SO-001` | Convert a quotation to a sales order | Workflow |
| `IPF-SAL-PRI-001` | Configure price lists and discounts | Reference |
| `IPF-SAL-CRD-001` | Manage customer credit limits | Best practice |
| `IPF-SAL-FUL-001` | Fulfill a sales order from stock | Workflow |
| `IPF-SAL-RPT-001` | Review sales pipeline and order reports | How-to |

## Sample article: Convert a quotation to a sales order

### Summary

Convert an accepted quotation into a sales order so stock can be reserved, fulfillment can begin, and finance can invoice the customer.

### Before you begin

- The quotation must be approved or accepted.
- Customer, items, tax, and price list should be active.
- Stock reservation rules must be configured if inventory is involved.

### Steps

1. Go to **Sales > Quotations**.
2. Open the accepted quotation.
3. Select **Convert to Sales Order**.
4. Review customer details, delivery address, payment terms, and item lines.
5. Confirm expected delivery date and warehouse.
6. Review credit limit and stock availability warnings.
7. Save or submit the sales order for approval.

### What happens next

iProfit creates a sales order linked to the original quotation. Depending on settings, stock may be reserved and a pick list may be generated for the warehouse.

### Common mistakes

- Converting expired quotations without updating price validity.
- Ignoring credit-limit warnings.
- Selecting a warehouse that does not have available stock.
- Missing delivery terms or customer purchase order number.

### Troubleshooting

| Symptom | Resolution |
| --- | --- |
| Convert button is disabled | Check quotation status, user permission, and expiry date. |
| Stock cannot be reserved | Review item availability, warehouse, batch/serial requirement, and reservation rules. |
| Sales order requires approval | Check discount, margin, credit limit, or amount-based workflow rules. |

## Lead to Cash content path

1. Create lead.
2. Qualify opportunity.
3. Prepare quotation.
4. Convert to sales order.
5. Reserve and ship stock.
6. Create invoice.
7. Record customer payment.
8. Review sales and receivable reports.

## Related modules

- Inventory and Warehouse
- Finance and Accounting
- Reports and Analytics
- Administration and Settings
