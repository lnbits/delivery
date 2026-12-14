# Delivery 0.1.0

Manage shipping regions, weight thresholds and method surcharges in LNbits. This Rust WASM migration of [Shipping](https://github.com/lnbits/shipping) includes owner-scoped storage, authenticated quotes, CSV export and the Quasar dashboard.

Requires LNbits dev [d6c8ec177a5409874459ceaccc9b675a5bf65cfd](https://github.com/lnbits/lnbits/commit/d6c8ec177a5409874459ceaccc9b675a5bf65cfd). The stable v1.7.1 tag lacks required host APIs. For fresh installations use `delivery-0.1.0.zip` and verify against `SHA256SUMS`. Existing Python extension data is untouched.
