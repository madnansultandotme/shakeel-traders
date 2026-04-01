# 07. Implementation Plan (SRS + DRD Aligned)

## Objective

Deliver the Distribution Order System in controlled phases with offline-first reliability, strong stock integrity, and auditable financial flows.

## Delivery Approach

- Method: Iterative, module-by-module delivery.
- Cadence: 2-week sprints.
- Environments: Local development, office LAN staging, production on local office server.
- Definition of Done: Feature complete, tested, audited, documented, and demo-approved.

---

## Phase 0 - Foundation (Week 1)

### Scope

- Repository setup and folder structure.
- Backend base with Node.js, Express, MVC.
- MySQL connection and migration framework.
- Auth session flow for admin web and mobile API login.
- Logging framework and global error handling.

### Deliverables

- Running web server with auth guard.
- Base mobile app shell with connection setup and login.
- Database bootstrap scripts and seed data.

### Exit Criteria

- Login works for admin, order_booker, salesman roles.
- Environment config documented.

---

## Phase 1 - Core Masters (Weeks 2-3)

### Scope

- Company Profile.
- User Management.
- Route Management.
- Shop Management.
- Product Management.

### Backend

- CRUD APIs with validation and soft-delete via is_active.
- SKU and username uniqueness enforcement.
- Shop price edit policy fields.

### Frontend

- Complete admin screens for all master modules.
- Search, filter, pagination.

### Exit Criteria

- All masters usable end-to-end.
- Audit logs generated for create/update/deactivate actions.

---

## Phase 2 - Supplier and Stock Core (Weeks 4-5)

### Scope

- Supplier companies and advances.
- Stock receipts with line items.
- Claims and claim clearance.
- Stock movements ledger.

### Backend Rules

- Transactional updates for supplier advance and stock.
- Non-negative stock enforcement.
- Stock movement row mandatory on every stock-changing transaction.

### Frontend

- Supplier detail with tabs (advances, receipts, claims).
- Stock overview and movement history.

### Exit Criteria

- Supplier-to-stock workflow works with financial consistency.
- Stock movement audit is complete and queryable.

---

## Phase 3 - Order Booker Workflow (Weeks 6-7)

### Scope

- Mobile morning sync for order bookers.
- Offline order creation.
- Evening sync upload.
- Server stock adjustment and notifications.
- Admin order review and convert-to-bill.

### Backend Rules

- One order to one bill conversion.
- Stock deduction at conversion only.
- Bill posting to shop ledger.

### Frontend

- Mobile routes, shops, order booking screens.
- Admin pending orders and converted bills screens.

### Exit Criteria

- Real-day pilot for at least one order booker.
- Correct bill generation and stock deduction behavior verified.

---

## Phase 4 - Salesman Workflow (Weeks 8-9)

### Scope

- Mobile issuance request.
- Admin issuance approval.
- Mobile return submission.
- Admin return verification with editable final sale value.
- Posting approved sale to centralized cash.

### Backend Rules

- Issuance stock deduction only after admin approval.
- Return stock add-back only after admin approval.
- One issuance and one return per salesman per day.

### Exit Criteria

- Full salesman day cycle validated with cash reconciliation.

---

## Phase 5 - Recovery and Settlement (Weeks 10-11)

### Scope

- Outstanding bill pool.
- Recovery assignment independent of routes.
- Booker recovery capture offline + sync.
- Admin recovery verification.
- Delivery man bill settlement.
- Midnight cron auto-return of unrecovered assignments.

### Backend Rules

- One active assignment per bill.
- Verification updates bills paid/outstanding/status and ledger/cash entries.
- Midnight scheduler transitions old assignments to returned_to_pool.

### Exit Criteria

- Recovery lifecycle works across assignment, collection, verification, and reset.
- Dashboard shows unresolved sync/assignment alerts.

---

## Phase 6 - Salaries, Expenses, Reports, Backups (Weeks 12-13)

### Scope

- Salary records and salary advances.
- Expenses module.
- Report generation (Excel export).
- Backup scheduler, history, restore.

### Exit Criteria

- Monthly finance administration completed without manual spreadsheets.
- Backup and restore tested on staging copy.

---

## Phase 7 - Hardening and Go-Live (Weeks 14-15)

### Scope

- Performance optimization for LAN usage.
- Data integrity checks and migration rehearsals.
- Security checks (session, hashing, input validation).
- UAT with admin, order booker, salesman.
- Deployment and handover.

### Exit Criteria

- UAT sign-off.
- Operational runbook and support checklist complete.

---

## Workstream Plan

## 1. Database Workstream

- Implement all DRD tables with FK constraints.
- Build migration scripts and rollback scripts.
- Add seeded reference data for test routes, shops, products, users.

## 2. API Workstream

- REST APIs per module with role-based authorization.
- DTO validation for numeric and enum constraints.
- Transaction wrappers for financial and stock-critical operations.

## 3. Web Frontend Workstream

- Build module screens in sequence: masters -> stock -> orders -> cash -> reports.
- Shared UI library: tables, filters, forms, approval modals.

## 4. Mobile Workstream

- Offline local DB schema for sync objects.
- Sync engine with idempotent upload/download.
- Role-based navigation split: order booker vs salesman.

## 5. Jobs and Automation Workstream

- Midnight scheduler for recovery reset and no-sync flags.
- Daily backup scheduler.

## 6. QA Workstream

- Test matrix covering business rules BR-01 to BR-28.
- End-to-end day simulation tests.
- Data reconciliation tests between bills, ledger, cash entries, and stock movements.

---

## Module Dependency Order

1. Auth + Masters
2. Products + Supplier + Stock Core
3. Orders + Bills
4. Salesman issuance/return
5. Recovery + Delivery settlement
6. Salaries + Expenses
7. Reports + Backup

---

## Key Technical Decisions

- Use decimal for financial fields; never float.
- Lock rows during stock-changing operations.
- Keep ledger and cash tables append-only where required.
- Use server-generated timestamps for audit critical events.
- Keep mobile sync payloads versioned.

---

## Testing Strategy

### Unit Tests

- Validation and service rules.
- Stock calculation helpers.
- Bill and ledger calculations.

### Integration Tests

- Transactional flows (stock receipt, convert to bill, recovery verify).
- FK and status transition integrity.

### End-to-End Tests

- Full day scenario:
  - Morning stock receipt.
  - Order booking.
  - Issuance and return.
  - Bill settlement and recoveries.
  - Night cron actions.

### UAT Scripts

- Admin operations script.
- Order booker field script.
- Salesman van-sales script.

---

## Risk Register and Mitigation

- Risk: Stock mismatch due to concurrent approvals.
  - Mitigation: Transactions + row locking + stock movement audit.
- Risk: Missed recovery reset if scheduler fails.
  - Mitigation: Scheduler health checks + retry + admin alert.
- Risk: Mobile sync conflicts.
  - Mitigation: Idempotent sync keys + conflict logs + retry queue.
- Risk: Backup restore failure.
  - Mitigation: Weekly restore drill on staging DB copy.

---

## Implementation Checklist

- DRD migrations complete.
- Master modules complete.
- Stock and supplier flow complete.
- Order booker flow complete.
- Salesman flow complete.
- Cash recovery and delivery settlement complete.
- Salary and expense modules complete.
- Reports and backup complete.
- BR-01 to BR-28 test pass.
- UAT sign-off and production rollout.
