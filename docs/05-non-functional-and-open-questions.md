# 05. Non-Functional Requirements and Open Questions

## 9. Non-Functional Requirements

| Requirement | Description |
|---|---|
| Offline Operation | Mobile app works fully offline after morning sync. Local storage in sqflite/Hive. |
| Performance | Web screens load under 3 seconds on LAN; mobile sync completes in reasonable local Wi-Fi time. |
| Data Integrity | No negative stock; no orphan records; matching ledger entries for financial data; midnight reset logic for unrecovered bills. |
| Security | Authenticated sessions; hashed passwords (bcrypt or equivalent); sensitive action logging with user and timestamp. |
| Backup | Daily automatic MySQL backup with configurable time; admin restore from web panel; local backup folder. |
| Scalability | Supports minimum: 10 order bookers, 10 salesmen, 10 delivery men, 500 shops, 200 products, 1000 orders/day. |
| Print Compatibility | Bills in CBL Salesflo format; company profile on print; reports exportable to Excel. |
| Audit Trail | Create/update/approve/verify actions logged and filterable by user/date/entity. |
| Midnight Scheduler | Auto-return unrecovered assignments and flag order bookers with assignments but no sync. |

## 10. Open Questions and Future Considerations

| Item | Status | Detail |
|---|---|---|
| OQ-01 | Decision Needed | Delivery man future role: if mobile confirmation is needed later, add role and app screens. |
| OQ-02 | Resolved | Midnight server-side job handles unrecovered bill auto-return. |
| OQ-03 | Resolved | Order booker salary tracking included with salesmen and delivery men. |
| OQ-04 | Decision Needed | Should Recovery Tab include manual refresh assignments button without full sync? |
| OQ-05 | Decision Needed | Should admin be allowed to recall a recovery assignment before action? |
