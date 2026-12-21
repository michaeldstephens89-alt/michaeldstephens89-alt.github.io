# Michael Stephens · Nonprofit leadership, technology and training

[Portfolio](https://michaeldstephens89-alt.github.io/index.html) · [Try the interactive staff portal](https://michaeldstephens89-alt.github.io/demo.html) · [Training portfolio](https://michaeldstephens89-alt.github.io/training.html) · [LinkedIn](https://www.linkedin.com/in/michael-stephens-306347370/)

## Project studies

- [Staff Portal](https://michaeldstephens89-alt.github.io/portal.html) — service records, manager review and reporting
- [ProAmes](https://michaeldstephens89-alt.github.io/proames.html) — compare directory and administrative views in a private alpha
- [Funding Tracker](https://michaeldstephens89-alt.github.io/funding.html) — evaluate a fictional grant against three criteria
- [Curriculum and training](https://michaeldstephens89-alt.github.io/training.html#mentorship) — five titles across six editions
- [Restorative justice](https://michaeldstephens89-alt.github.io/training.html#programs) — program design, facilitation and evaluation

Interactive examples use fictional data. The public site contains only portfolio illustrations and independent demonstrations. No production access is required.

## Local preview

Run `python3 -m http.server 8000` from this directory and open http://localhost:8000. The demo resets when refreshed. No build or database required.

## Browser checks

[check.cjs](check.cjs) exercises all six pages at nine widths from 320 to 1,440 pixels. It checks keyboard activation, dialog focus restoration, attendance corrections, approvals, summary totals, resets, view changes and grant decisions. These checks cover the public portfolio and its fictional demo. The case study describes separate tests on the staff application.

With Node.js and Playwright installed, run `npx playwright install chromium` and then `node check.cjs`. To use an existing Chromium executable, set `CHROME_PATH` to its full path.

## Explore the implementation

- [Review workflow](demo.js) tracks a correction through submission, approval and reporting.
- [Project previews](index.html) use native buttons and show all examples when JavaScript is disabled.
- [Styles](style.css) adapt the interface to small screens and provide visible focus indicators.

