# Delivery 0.1.2

Manage shipping regions, weight thresholds and method surcharges in LNbits. This Rust WASM migration of [Shipping](https://github.com/lnbits/shipping) includes owner-scoped storage, authenticated quotes, CSV export and the Quasar dashboard.

Approve the ext.storage.transaction permission. Concurrent region edits recheck area ownership before saving. Method validation, deletion and settings updates run in owner-scoped transactions.

This patch raises the minimum LNbits version to **1.8.0-rc1** for transactional updates to shipping rules. Tested against core [b8e160f74](https://github.com/lnbits/lnbits/commit/b8e160f74de0118bc2e0e25f7b905000c059d0a8). For fresh installations use `delivery-0.1.2.zip` and verify against `SHA256SUMS`. Existing Python extension data is untouched.
