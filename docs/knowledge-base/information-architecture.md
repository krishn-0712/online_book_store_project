# Information Architecture

## Top navigation

1. Home
2. Get Started
3. Modules
4. Business Processes
5. Role Guides
6. Troubleshooting
7. Implementation Hub
8. Admin and Developer Center
9. Release Notes
10. Contact Support

## Homepage layout

1. **Hero search**
   - Placeholder: "Search by task, error, module, report, or article ID"
   - Suggested searches: "create invoice", "stock mismatch", "GST setup", "approval workflow", "opening balance"

2. **Popular quick links**
   - Set up company
   - Import masters
   - Create first invoice
   - Configure GST/tax
   - Add users and roles
   - Resolve stock mismatch
   - Close accounting period
   - Connect API

3. **Module cards**
   - Finance and Accounting
   - Sales and CRM
   - Purchase and Procurement
   - Inventory and Warehouse
   - Manufacturing and Production
   - HR and Payroll
   - Projects and Services
   - Reports and Analytics
   - Administration and Settings
   - Integrations and API

4. **Role-based journeys**
   - New business owner
   - Finance team
   - Sales team
   - Purchase team
   - Warehouse team
   - Manufacturing planner
   - HR/payroll team
   - System administrator
   - Implementation consultant

5. **Support and trust**
   - Known issues
   - System status
   - Release notes
   - Community or customer forum
   - Contact support

## Module page structure

Each module landing page should follow the same structure:

1. Module overview
2. Before you begin
3. Setup checklist
4. Common tasks
5. Advanced configuration
6. Reports
7. Troubleshooting
8. Related modules
9. FAQs
10. Release notes for this module

## Business process taxonomy

| Process | Modules involved | Example articles |
| --- | --- | --- |
| Lead to Cash | Sales, CRM, Inventory, Finance | Convert quotation to sales order, create shipment, raise invoice, record payment. |
| Procure to Pay | Purchase, Inventory, Finance | Create purchase request, issue PO, receive GRN, match vendor bill, pay vendor. |
| Inventory to Fulfillment | Inventory, Sales, Warehouse, Finance | Reserve stock, pick, pack, ship, adjust stock, post COGS. |
| Plan to Produce | Manufacturing, Inventory, Purchase, Finance | Build BOM, plan production, issue materials, close work order. |
| Hire to Pay | HR, Payroll, Finance | Add employee, assign salary structure, process payroll, post salary journal. |
| Record to Report | Finance, Reports, Admin | Chart of accounts, journals, reconciliations, close period, financial statements. |
| Project to Invoice | Projects, Services, Sales, Finance | Create project, track time/cost, approve milestones, invoice customer. |

## Role taxonomy

| Role | Primary need | Recommended content |
| --- | --- | --- |
| Business owner | Understand business health and approvals. | Dashboards, KPIs, approval center, cash flow, profitability. |
| Finance user | Accurate accounting and compliance. | Invoices, bills, journals, tax, bank reconciliation, period close. |
| Sales user | Convert leads and orders. | Leads, quotations, sales orders, pricing, customer credit, invoices. |
| Purchase manager | Control spend and vendors. | Purchase requests, POs, approvals, vendor bills, landed cost. |
| Warehouse user | Maintain accurate stock. | Receipts, transfers, adjustments, pick-pack-ship, stock counts. |
| Production planner | Execute manufacturing. | BOM, routing, work orders, WIP, production costing. |
| HR/payroll user | Manage employee lifecycle and payroll. | Employees, attendance, leave, salary, payroll processing. |
| System administrator | Configure and secure the system. | Users, roles, workflows, audit logs, integrations, custom fields. |
| Implementation consultant | Deploy iProfit for customers. | Data migration, UAT scripts, go-live checklist, training plans. |

## Article type taxonomy

| Type | Purpose | Example title |
| --- | --- | --- |
| Concept | Explain a feature or business concept. | Understanding stock valuation in iProfit. |
| How-to | Complete a specific task. | Create a purchase order. |
| Workflow | End-to-end business process. | Procure to Pay workflow. |
| Reference | Field definitions and configuration options. | Sales order field reference. |
| Troubleshooting | Resolve errors or unexpected results. | Fix stock quantity mismatch. |
| Best practice | Recommended configuration or operating pattern. | Month-end close checklist. |
| Release note | Explain what changed. | Finance updates in version 2026.05. |
| API guide | Integration or developer help. | Create an invoice through the API. |

## Search metadata

Every article should include front matter or CMS fields:

```yaml
article_id: IPF-FIN-AR-001
title: Create a customer invoice
module: Finance and Accounting
submodule: Accounts Receivable
article_type: How-to
roles:
  - Finance User
  - Sales User
difficulty: Beginner
version: 2026.05
region: Global
keywords:
  - invoice
  - receivable
  - customer billing
related_articles:
  - IPF-SAL-SO-001
  - IPF-FIN-PAY-002
last_reviewed: 2026-05-26
owner: Product Documentation
```

## URL pattern

Use predictable, stable URLs:

```text
/kb/get-started/company-setup
/kb/modules/finance/create-customer-invoice
/kb/modules/inventory/resolve-stock-mismatch
/kb/business-processes/procure-to-pay
/kb/troubleshooting/ipf-import-004
/kb/developers/api/create-invoice
```

## Related-content rules

- A task article should link to its setup prerequisite, reports, and troubleshooting article.
- A troubleshooting article should link to the workflow where the issue occurs.
- A release note should link to changed articles.
- An API article should link to the functional business article for the same object.
