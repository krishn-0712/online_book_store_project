# HR and Payroll

**Article ID range:** `IPF-HR-*`  
**Primary roles:** HR User, Payroll User, Finance User, Business Owner  
**Recommended priority:** P2

## Overview

HR and Payroll manages employee records, departments, attendance, leave, salary structures, payroll processing, statutory deductions, payslips, reimbursements, and payroll accounting.

## Setup checklist

1. Configure departments, designations, and locations.
2. Import employee masters.
3. Set attendance and leave policies.
4. Define salary components and salary structures.
5. Configure statutory deductions and employer contributions.
6. Set payroll calendar and cut-off dates.
7. Map payroll components to finance accounts.
8. Configure payroll approval workflow.
9. Restrict access to salary and personal information.
10. Test payroll posting before go-live.

## Core articles to publish

| Article ID | Title | Type |
| --- | --- | --- |
| `IPF-HR-EMP-001` | Add an employee | How-to |
| `IPF-HR-ATT-001` | Configure attendance rules | Reference |
| `IPF-HR-LEV-001` | Create leave policies | How-to |
| `IPF-HR-SAL-001` | Create salary structures | How-to |
| `IPF-HR-PAY-001` | Process monthly payroll | Workflow |
| `IPF-HR-PAY-002` | Post payroll to finance | Workflow |
| `IPF-HR-SEC-001` | Secure payroll data | Best practice |
| `IPF-HR-RPT-001` | Review payroll and employee reports | How-to |

## Sample article: Process monthly payroll

### Summary

Process payroll for a payroll period by validating attendance, leave, earnings, deductions, reimbursements, and approvals.

### Before you begin

- Employees must have active salary structures.
- Attendance and leave data must be approved.
- Payroll calendar and statutory settings must be configured.
- Finance account mapping should be complete.

### Steps

1. Go to **HR and Payroll > Payroll Runs**.
2. Select **New Payroll Run**.
3. Choose the payroll period, location, department, and employee group.
4. Import approved attendance, leave, overtime, and reimbursement data.
5. Review earnings, deductions, employer contributions, and net pay.
6. Resolve validation errors.
7. Submit payroll for approval.
8. Generate payslips after approval.
9. Post payroll journal to finance.

### What happens next

iProfit generates employee payslips and posts payroll liabilities, salary expense, deductions, and employer contributions to finance based on account mapping.

### Common mistakes

- Processing payroll before attendance approval.
- Missing salary component account mapping.
- Not locking payroll period after approval.
- Giving salary visibility to non-payroll roles.

### Troubleshooting

| Symptom | Resolution |
| --- | --- |
| Employee missing from payroll run | Check active status, joining/leaving date, salary structure, and payroll group. |
| Net pay is incorrect | Review attendance, leave, overtime, deductions, reimbursement, and tax setup. |
| Payroll journal cannot post | Check finance account mapping, closed period, and approval status. |

## Hire to Pay content path

1. Add employee.
2. Assign salary structure.
3. Track attendance and leave.
4. Process payroll.
5. Approve payroll.
6. Generate payslips.
7. Post payroll to finance.

## Related modules

- Finance and Accounting
- Administration and Settings
- Reports and Analytics
