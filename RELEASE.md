# Delivery 0.1.1

Manage shipping regions, weight thresholds and method surcharges in LNbits. This Rust WASM migration of [Shipping](https://github.com/lnbits/shipping) includes owner-scoped storage, authenticated quotes, CSV export and the Quasar dashboard.

Approve the new ext.storage.transaction permission. Concurrent region edits recheck area ownership before saving. Method validation, deletion and settings updates now run in owner-scoped transactions.

Requires LNbits dev [2b9cbbbd4a6a179c1669b3efc7d209251c32fa5d](https://github.com/lnbits/lnbits/commit/2b9cbbbd4a6a179c1669b3efc7d209251c32fa5d). The stable v1.7.1 tag lacks required host APIs. For fresh installations use `delivery-0.1.1.zip` and verify against `SHA256SUMS`. Existing Python extension data is untouched.
