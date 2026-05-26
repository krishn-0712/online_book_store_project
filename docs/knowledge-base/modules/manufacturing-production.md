# Manufacturing and Production

**Article ID range:** `IPF-MFG-*`  
**Primary roles:** Production Planner, Shop Floor User, Inventory Manager, Finance User  
**Recommended priority:** P2

## Overview

Manufacturing and Production manages bills of materials, routings, work centers, production orders, material issue, work in progress, finished goods receipt, scrap, rework, and production costing.

## Setup checklist

1. Enable the manufacturing module.
2. Create work centers and operations.
3. Define cost templates.
4. Create bills of materials.
5. Configure routings and standard times.
6. Set raw material issue rules.
7. Configure WIP and finished goods accounts.
8. Define scrap and rework reason codes.
9. Connect production orders to demand planning or sales orders.
10. Validate production costing reports.

## Core articles to publish

| Article ID | Title | Type |
| --- | --- | --- |
| `IPF-MFG-BOM-001` | Create a bill of materials | How-to |
| `IPF-MFG-ROU-001` | Configure routing and operations | Reference |
| `IPF-MFG-WC-001` | Create work centers | How-to |
| `IPF-MFG-PO-001` | Create a production order | Workflow |
| `IPF-MFG-MAT-001` | Issue materials to production | How-to |
| `IPF-MFG-FG-001` | Receive finished goods | How-to |
| `IPF-MFG-CST-001` | Review production costing | Best practice |
| `IPF-MFG-SCR-001` | Record scrap or rework | How-to |

## Sample article: Create a bill of materials

### Summary

Create a bill of materials to define the raw materials, quantities, scrap assumptions, and costing inputs required to manufacture a finished item.

### Before you begin

- Finished goods and component items must exist.
- Units of measure must be configured.
- Work centers and cost templates should be configured if production costing is enabled.

### Steps

1. Go to **Manufacturing > Bill of Materials**.
2. Select **New BOM**.
3. Choose the finished item and production quantity.
4. Add raw materials with quantity, unit, scrap percentage, and issue warehouse.
5. Add operations or routing if applicable.
6. Review estimated material and operation cost.
7. Set the BOM status to active after review.
8. Save and approve the BOM.

### What happens next

iProfit uses the active BOM when creating production orders. Material requirements, WIP postings, and production cost estimates are calculated from the BOM and routing.

### Common mistakes

- Creating multiple active BOMs without effective dates.
- Missing scrap percentage for high-loss operations.
- Using a purchase item where a manufactured item is required.
- Not updating BOM after engineering changes.

### Troubleshooting

| Symptom | Resolution |
| --- | --- |
| BOM cannot be activated | Check missing components, inactive items, duplicate active BOM, or missing cost template. |
| Production order material quantity is wrong | Review BOM quantity basis, unit conversion, scrap, and alternate item rules. |
| Finished goods cost is unexpected | Check material valuation, operation cost, overhead, and WIP account setup. |

## Plan to Produce content path

1. Create item masters.
2. Create BOM and routing.
3. Plan production demand.
4. Create production order.
5. Issue materials.
6. Record operation completion.
7. Receive finished goods.
8. Review cost variance.

## Related modules

- Inventory and Warehouse
- Purchase and Procurement
- Finance and Accounting
- Reports and Analytics
