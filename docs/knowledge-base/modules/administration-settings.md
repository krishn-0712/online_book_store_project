# Administration and Settings

**Article ID range:** `IPF-ADM-*`  
**Primary roles:** System Administrator, Implementation Consultant, Business Owner  
**Recommended priority:** P0

## Overview

Administration and Settings is the foundation of iProfit ERP. It controls company setup, users, roles, permissions, approvals, custom fields, numbering series, audit logs, taxes, currencies, and module activation.

## Setup checklist

1. Create the organization profile.
2. Set fiscal year, base currency, and time zone.
3. Configure tax regions and statutory settings.
4. Enable required modules.
5. Create document numbering series.
6. Add users and assign roles.
7. Configure approval workflows.
8. Define custom fields and mandatory fields.
9. Set notification preferences.
10. Review audit log and backup settings.

## Core articles to publish

| Article ID | Title | Type |
| --- | --- | --- |
| `IPF-ADM-ORG-001` | Set up your organization profile | How-to |
| `IPF-ADM-MOD-001` | Enable or disable iProfit modules | How-to |
| `IPF-ADM-USR-001` | Add users and assign roles | How-to |
| `IPF-ADM-RBAC-001` | Understand role-based access control | Concept |
| `IPF-ADM-WFL-001` | Create an approval workflow | How-to |
| `IPF-ADM-NUM-001` | Configure document numbering series | Reference |
| `IPF-ADM-AUD-001` | Review audit logs | How-to |
| `IPF-ADM-IMP-001` | Import master data during setup | Workflow |

## Sample article: Add users and assign roles

### Summary

Add users to iProfit and assign roles so each person can access only the modules and actions required for their job.

### Before you begin

- You must be a System Administrator.
- The role must already exist, or you must create it during setup.
- The user's email address should be active.

### Steps

1. Go to **Settings > Users and Security > Users**.
2. Select **Add User**.
3. Enter the user's name, email address, phone number, and department.
4. Select one or more roles.
5. Choose the allowed branches, warehouses, or cost centers if access is restricted.
6. Select **Send invitation email**.
7. Save the user.

### What happens next

iProfit sends an invitation email. The user can sign in after setting a password or completing single sign-on, depending on the organization's login configuration.

### Common mistakes

- Assigning administrator permissions to operational users.
- Forgetting branch or warehouse restrictions.
- Creating duplicate users instead of reactivating inactive users.

### Troubleshooting

| Symptom | Resolution |
| --- | --- |
| User cannot see a module | Check whether the module is enabled and included in the user's role. |
| User cannot approve a document | Confirm the approval workflow includes that role and amount limit. |
| Invitation email not received | Resend the invitation and ask the user to check spam or email security quarantine. |

## Advanced configuration topics

- Segregation of duties for finance approvals.
- Field-level permissions for sensitive salary, margin, and bank information.
- Maker-checker workflows for payments and journal entries.
- Audit log review for compliance.
- Single sign-on and multi-factor authentication.

## Related modules

- Finance and Accounting
- HR and Payroll
- Integrations and API
- Reports and Analytics
