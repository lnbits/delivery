# Delivery

> This extension is a Rust WASM migration of [Shipping](https://github.com/lnbits/shipping/tree/6275ec6020160044bbff5882dc751cbcaa8be21a) by Alan Bits and the LNbits community.

Set delivery prices by region, parcel weight and shipping method. Each LNbits account manages its own rules. The dashboard retains Shipping’s region and method tables, search, pagination, CSV exports, settings and editing dialogs.

![Desktop shipping dashboard](docs/desktop.png)
<img src="docs/mobile.png" alt="Mobile shipping dashboard in dark mode" width="300">

## Compatibility and installation

Use LNbits dev [2b9cbbbd4a6a179c1669b3efc7d209251c32fa5d](https://github.com/lnbits/lnbits/commit/2b9cbbbd4a6a179c1669b3efc7d209251c32fa5d), the verified minimum build. The manifest uses its project version 1.7.1. **The released v1.7.1 tag lacks synchronized exports, HTTP response handling and the CSV and theme bridge.** Use this development build until a compatible stable release ships.

Use the installable `delivery-0.1.1.zip` from [Releases](https://github.com/lnbits/delivery/releases) and verify it against the attached `SHA256SUMS`. On the compatible server, use a WASM manifest that references the tested ZIP and checksum. Add that source in server extension settings, select Delivery in Extensions, review permissions, install, activate and enable it for your account. The public development registry entry is pending a compatible version. This is a fresh installation. Existing Python Shipping data stays separate.

| Permission | Purpose |
| --- | --- |
| `ext.storage.read` | Read your private rules and settings |
| `ext.storage.transaction` | Validate region assignments and method references in the same transaction as the update. |
| `ext.storage.write` | Create, update and remove shipping records |
| `utils.basic` | Retrieve the instance’s supported currencies |

Delivery has no wallet permissions and never charges a customer.

## Configuration and quotes

1. Open Shipping settings and choose a currency and available destinations. Clearing the destination list restores the defaults.
2. Select **New Regions**, name a group, select one or more destinations and set its base price. Each destination can belong to one group. Optional price per gram applies only above the weight threshold.
3. Select **New Method** and enter a surcharge percentage. Leave regions empty for an unrestricted method or select valid groups.
4. Use an authenticated request to `GET /api/v1/ext/delivery/get_regions` for current options. Submit a quote with `POST /api/v1/ext/delivery/calculate_price` and a JSON object such as `{"region":"Europe","weight":205,"method":"Fast"}`. Weight is in whole grams. Method is optional and accepts a title or ID.

Base 12.30 USD, threshold 200 grams, 0.10 USD per excess gram and a 10% surcharge give 14.08 USD at 205 grams. Decimal arithmetic rounds each displayed value independently, half up to whole sats or yen and two places otherwise. Negative prices and weights are rejected. All APIs require the current user. The host scopes ownership and does not expose account IDs. Times are Unix seconds. CSV downloads require parent confirmation. The iframe follows the parent’s colors and dark mode and uses the default LNbits card styling.

## Development and verification

Use Rust 1.96.1, Node 24, Python 3.12 and uv. Set absolute paths to clean checkouts of the pinned core above and the [registry validator](https://github.com/lnbits/lnbits-extensions-wasm/tree/f8fc89e69dd1ee6c6a90f42f33405ddf7cf25687).

```sh
export LNBITS_CORE_PATH=/path/to/lnbits
export LNBITS_REGISTRY_PATH=/path/to/lnbits-extensions-wasm
export PYTHON="$LNBITS_CORE_PATH/.venv/bin/python"
(cd "$LNBITS_CORE_PATH" && uv sync --locked && npm ci && npx playwright install chromium)
rustup target add wasm32-wasip2
rustup component add clippy rustfmt
npm ci --ignore-scripts
make check
make build
make package
make test-integration
```

`make check` checks formatting, runs Clippy on native and WASM targets and runs the pricing tests. The build compiles the Vue template at build time to comply with CSP. Edit `dev/controller.js` and `dev/index.vue`, then rebuild `static/app.js`. The bridge derives from [Nostr Tipbot](https://github.com/lnbits/nostr-tipbot) under [MIT](LICENSE.bridge). Shipping’s original license and copyright are in [LICENSE](LICENSE).

The integration target installs the ZIP through a temporary FakeWallet server and tests approval, reactivation, account isolation, concurrent duplicate requests and quote calculations. Chromium edits and deletes shipping methods in light desktop and dark mobile layouts and checks console and CSP errors. Set `CAPTURE` to an absolute directory to save screenshots. Use `TEST_PUBLISHED=1` after registry publication to test the hosted release.

## Release

Check versions in Cargo, npm and the manifest. Run the checks and review the resulting ZIP and screenshots. After main CI passes, create and push a new matching version tag such as `v0.1.1`. The release job uses the verified workflow artifact and publishes the ZIP, checksum and [release notes](RELEASE.md). Verify the downloaded ZIP with `shasum -a 256 -c SHA256SUMS`. Never replace an existing release or tag.
