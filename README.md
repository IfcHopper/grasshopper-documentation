# grasshopper-documentation
📚 Documentation of IfcHopper (formerly IfcHopperShell), the Grasshopper plugin for openBIM.

The website is live at
https://ifchopper.github.io/grasshopper-documentation/

- `docs/` contains Unreleased development documentation at `/next`, hidden from the version dropdown and marked `noindex`.
- `versioned_docs/version-1.2/` is the 1.2 documentation served at the site root. Corrections to 1.2 go here and in `docs/`.
- `versioned_docs/version-1.1/` is the frozen 1.1 documentation, in the version menu.
- `versioned_docs/version-1.0/` is the frozen 1.0 documentation, in the version menu.
- `versioned_docs/version-1.0.0-rc.1/` is the frozen rc.1 documentation.
- `versioned_docs/version-1.0.0-beta.5/` is the frozen beta.5 documentation.
- `versioned_docs/version-1.0.0-beta.4/` is the frozen beta.4 documentation.
- `versioned_docs/version-1.0.0-beta.3/` is the frozen beta.3 documentation. The snapshot comes from published `main` commit `35769f95359273671d50a6e366ffdaaf4be32b99`, before local development documentation changes. `versioned_docs/version-0.1/` is IfcHopperShell 0.1.
- The rc.1 and beta versions are hidden from the version dropdown and marked `noindex`; their pages stay available by direct link.
- `docs/components/` is generated from the plugin (`tools/SampleBuilder --docs` in the [code repository](https://github.com/IfcHopper/grasshopper-code)); do not edit it by hand.
- Build locally with `npm ci` and `npm run build`; pushing to `main` deploys the site.

## Beta.2 build validation (2026-11-13)

`npm ci` and the production build passed with Node 22.16.0 / npm 10.9.2. The built sample ZIP was hash-checked against the candidate files. npm reported 66 dependency vulnerabilities (9 low, 15 moderate, 24 high, 18 critical). This is an unresolved documentation dependency audit finding; dependencies were not upgraded as part of the release. The deployed output is a static site. The build also warned about stale browser-support metadata.

## Beta.3 build validation (2026-11-15)

Regenerated 62 component pages from the extracted beta.3 Release ZIP and refreshed the sample download with all 17 examples (36 files, each SHA-256 checked against source). The production build passed using the existing installed dependencies and local Node/npm tools. Updated installation, migration guidance and version labels for Rhino 8/.NET 8 and Rhino 9/.NET 10. The initial restricted Node build stalled; the rerun outside the sandbox passed. The build warned about stale browser and baseline metadata. The beta.2 dependency audit finding above remains unresolved; no new dependency audit or upgrade was performed. No deployment was performed.

## Beta.3 refreshed candidate validation (2026-11-15)

Updated the compact input/output guide, migration notes and Rhino 8 runtime requirements after code PR #32. Regenerated all 62 component pages from the refreshed Release ZIP (SHA-256 `AE4192D47D05E8F88CFFE36E528F0EE81DB76A92E27EC8B273AAC548C402C238`); component help now distinguishes persistent values from tree-control settings. The production build passed with existing dependencies and local Node tooling. Stale browser/baseline metadata warnings and the earlier dependency audit finding remain unresolved; dependencies were not upgraded or audited again. All 36 files in the existing beta.3 sample archive still match the current code-repository samples, so the archive was retained. The extracted plugin passed compact-parameter and high-zoom checks in headless Rhino 8 and Rhino 9 on Windows x64. No deployment or package publication was performed.
## Beta.3 Package Manager publication (2026-11-15)

Published `ifchopper 1.0.0-beta.3` as both `rh8_20-any` and `rh9_0-any` on the production Yak server. Both distributions contain identical validated bytes (SHA-256 `7D989C63B9570EA8A03686DB68417EAA7FFE4F218D11B1D79000FB456093CAE1`). CLI installation passed in both Rhino package directories, and runtime-message regressions passed from each installed payload in headless Rhino 8 / .NET 8 and Rhino 9 / .NET 10. Updated the installation guide with the Package Manager prerelease instructions. No documentation deployment or GitHub release upload was performed. GUI restart/loading, update/uninstall, minimum Rhino 8.20 and macOS validation remain outstanding.
