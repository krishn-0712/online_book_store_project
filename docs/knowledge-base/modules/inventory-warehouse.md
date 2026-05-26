# Inventory and Warehouse

**Article ID range:** `IPF-INV-*`  
**Primary roles:** Warehouse User, Inventory Manager, Sales User, Purchase User, Finance User  
**Recommended priority:** P0

## Overview

Inventory and Warehouse manages items, stock levels, warehouses, locations, batches, serial numbers, stock transfers, adjustments, stock counts, pick-pack-ship, valuation, and reorder planning.

## Setup checklist

1. Create item groups and units of measure.
2. Import item masters.
3. Configure warehouses, bins, and locations.
4. Enable batch or serial tracking where required.
5. Set reorder levels and preferred vendors.
6. Configure inventory valuation method.
7. Import opening stock.
8. Set approval rules for stock adjustments.
9. Configure pick, pack, and shipment workflows.
10. Reconcile inventory valuation with finance.

## Core articles to publish

| Article ID | Title | Type |
| --- | --- | --- |
| `IPF-INV-ITM-001` | Create an item master | How-to |
| `IPF-INV-UOM-001` | Configure units of measure | Reference |
| `IPF-INV-WHS-001` | Create warehouses and bin locations | How-to |
| `IPF-INV-BAT-001` | Enable batch and serial tracking | How-to |
| `IPF-INV-OB-001` | Import opening stock | Workflow |
| `IPF-INV-TRF-001` | Transfer stock between warehouses | How-to |
| `IPF-INV-ADJ-001` | Create a stock adjustment | How-to |
| `IPF-INV-CNT-001` | Perform a stock count | Workflow |
| `IPF-INV-STK-003` | Resolve stock quantity mismatch | Troubleshooting |
| `IPF-INV-VAL-001` | Reconcile inventory valuation with finance | Best practice |

## Sample article: Resolve stock quantity mismatch

### Summary

Use this article when physical stock does not match stock shown in iProfit.

### Before you begin

- Confirm the item, warehouse, bin, batch, and serial number.
- Make sure all purchase receipts, sales shipments, transfers, and adjustments are posted.
- Check whether there are unapproved stock documents.

### Steps

1. Go to **Inventory > Reports > Stock Ledger**.
2. Filter by item, warehouse, and date range.
3. Compare transactions with physical movement documents.
4. Check pending GRNs, shipments, transfers, and stock adjustments.
5. Review batch or serial tracking if the item is controlled.
6. Run a stock count if the difference cannot be explained.
7. Submit a stock adjustment with reason code and approval.
8. Reconcile the inventory valuation report with the general ledger.

### What happens next

After the adjustment is approved and posted, iProfit updates stock quantity and may post inventory gain or loss depending on valuation settings.

### Common causes

- Goods received physically but GRN not posted.
- Shipment created but not posted.
- Wrong warehouse or bin selected.
- Batch or serial number entered incorrectly.
- Opening stock imported twice.
- Backdated transaction posted after reconciliation.

### Troubleshooting

| Symptom | Resolution |
| --- | --- |
| Stock ledger shows correct quantity but item summary does not | Recalculate inventory summary or check report filters. |
| Quantity matches but valuation differs | Review valuation method, landed cost, backdated transactions, and finance posting. |
| Batch quantity is negative | Review batch-level transactions and correct the batch on source documents. |

## Inventory to Fulfillment content path

1. Create item.
2. Receive opening stock or purchases.
3. Reserve stock for sales orders.
4. Pick and pack.
5. Ship goods.
6. Adjust or count stock.
7. Reconcile inventory valuation.

## Related modules

- Sales and CRM
- Purchase and Procurement
- Manufacturing and Production
- Finance and Accounting
- Reports and Analytics
