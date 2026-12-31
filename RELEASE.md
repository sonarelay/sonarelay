# Windows builds and GitHub Releases

This is the maintainer guide. The user guide is [README.md](README.md).
The **Windows build** workflow runs on pushes, pull requests and manual dispatches. It installs dependencies from `package-lock.json`, configures the updater to use the repository running the workflow, then checks types, runs tests, builds the app and verifies the Windows x64 NSIS installer.

Download the installer, blockmap, SHA-256 checksum and channel metadata (`beta.yml` or `latest.yml`) from the **sonarelay-windows-x64** workflow artifact. The artifact is for installation and testing. Installed apps get automatic updates from published GitHub Releases.

## One-time repository setup

Install Node.js and Git for Windows. In PowerShell, open this project folder and run:

```powershell
npm.cmd ci
npm.cmd run configure:github -- sonarelay/sonarelay
```

The release destination is `sonarelay/sonarelay`. The command updates `release.config.json` and the repository links in `package.json`.

If `sonarelay/sonarelay` has yet to be created, create it as a public repository without initializing it with additional files. Alternatively, run `npm.cmd run github:create` after setting `GH_TOKEN` as described below. The command creates a public repository or verifies that an existing one is public.

If this folder is not already a Git repository:

```powershell
git init -b main
git add .
git commit -m "Prepare SonaRelay public release"
git remote add origin https://github.com/sonarelay/sonarelay.git
git push -u origin main
```

For an existing repository, use its normal commit and push workflow. Keep `project-history.md`, `.env` files, build outputs and tokens out of Git.

## GitHub token

Publishing reads a GitHub Personal Access Token from **GH_TOKEN** in the local process environment. If it is unset, the release command loads the ignored `.env` from the project folder or, if missing, from the repository root. Keep that file local. Never put a real token in tracked JSON/YAML, npm scripts, commits, command arguments, or the distributed app. Environment values take precedence over `.env`.

For an existing repository, a fine-grained PAT needs access to that repository and **Contents: Read and write** for releases and tags. Creating a repository additionally requires repository-creation permissions; you can create the repository in the GitHub UI instead. A classic PAT can use `public_repo` for public repositories.

To enter a token without putting it in PowerShell history:

```powershell
$releaseToken = Read-Host 'GitHub PAT' -AsSecureString
$releaseCredential = [System.Net.NetworkCredential]::new('', $releaseToken)
$env:GH_TOKEN = $releaseCredential.Password
Remove-Variable releaseCredential, releaseToken
```

After publishing, remove it from the shell:

```powershell
Remove-Item Env:GH_TOKEN
```

Installed apps read public GitHub Releases anonymously. Their update configuration contains the public repository address, not the publishing token.

## Local application build

```powershell
npm.cmd run build
```

Compiled application files are written to `out/`.

## Local installer, without publishing

Configure the real repository first, then run:

```powershell
npm.cmd run dist
```

This runs type checks, tests, the application build and NSIS packaging. It never uploads files. The installer is `dist/SonaRelay-Setup-<version>-x64.exe`.

Run `node scripts/verify-dist.cjs` to check the packaged application, public feed, matching versions and SHA-512 metadata, blockmap, FFmpeg and installer integrity.

`dist/` also contains the installer blockmap and `latest.yml` for a stable build, or `beta.yml` for a beta build. The installed app includes electron-builder's generated `app-update.yml`. No separate update URL needs to be maintained.

For an unpacked local build:

```powershell
npm.cmd run dist:unpacked
```

The update flow is intended for NSIS-installed builds. Development runs do not check for updates.

Development uses `%APPDATA%\sonarelay-dev`, and installed builds use `%APPDATA%\sonarelay`. Each profile has its own Chromium session and cache and allows one running instance. Use `--user-data-dir` to choose another profile.

## Publish a stable release with GitHub Actions

Write release notes for every beta and stable version in both languages. Within the version section of `CHANGELOG.md`, put the Russian notes under `**Русский**` and the English notes under `**English**`. These notes become the GitHub release description.

Set a stable version in `package.json` and `package-lock.json` and add matching release notes to `CHANGELOG.md`. Commit and push all changes before tagging:

```powershell
git push origin main
git tag v0.0.1
git push origin v0.0.1
```

Watch **Actions ? Publish stable**. Only stable version tags trigger this workflow. The script verifies that the tag matches the package version, builds and verifies the installer, then publishes a full GitHub Release marked as latest with the installer, blockmap and `latest.yml`.

## Publish a beta with GitHub Actions

Choose an unused beta version and update `package.json` and `package-lock.json` with npm. Add a matching `## [<version>]` section with release notes to `CHANGELOG.md`. Commit the version, changelog and workflow before tagging.

Example for the first beta, `0.0.1-beta.1`, from the `main` branch:

```powershell
# Commit the version, release notes and workflow.
git push -u origin main
git tag v0.0.1-beta.1
git push origin v0.0.1-beta.1
```

Watch **Actions → Publish beta**. The workflow uses GitHub's built-in token to build and publish the Windows x64 installer, its blockmap and `beta.yml` as a GitHub prerelease. The tag must match the package version and the repository must match `release.config.json`. If a run fails before publishing, inspect the logs and any draft release before re-running the failed job.

## Publish an update locally

1. Choose a new Semantic Version and update it with npm. Do not reuse a published version.
2. Add a matching `## [<version>]` section and notes to `CHANGELOG.md`.
3. Commit and push all source changes to the configured repository.
4. Set `GH_TOKEN` in the current PowerShell session.
5. Run `npm.cmd run release:beta` or `npm.cmd run release:stable` locally on Windows x64. Each command checks that the package version belongs to its channel, preventing accidental publication to the other channel. The generic `release` command remains available for compatibility.

Stable example:

```powershell
npm.cmd version 1.2.0 --no-git-tag-version
# Edit CHANGELOG.md, then commit and push the changes.
npm.cmd run release:stable
```

Beta example:

```powershell
npm.cmd version 1.2.0-beta.1 --no-git-tag-version
# Edit CHANGELOG.md, then commit and push the changes.
npm.cmd run release:beta
```

The release script requires a clean Git checkout and verifies that the current commit exists in the public repository. **electron-builder GitHub Publisher** uploads the installer, update metadata and blockmap into a draft release. The script publishes after the installer verification passes and the draft contains all required assets. A failed upload can leave a draft for inspection and retry.

Release tags are `v<package.json version>`, for example `v1.1.1` or `v1.2.0-beta.1`. The release name, updater metadata and installer use the same version. No token is supplied to electron-builder configuration or embedded into the app.

## Channels and installation

| Installed build | Update policy | Metadata |
| --- | --- | --- |
| Stable `x.y.z` | Newer stable versions only | `latest.yml` |
| Beta `x.y.z-beta.N` | Newer beta versions and newer stable releases | `beta.yml`, with stable metadata fallback provided by electron-updater |

The channel is derived from the installed version. A stable user opts into beta by deliberately installing a beta installer. There is no automatic stable-to-beta transition. Downgrades and prereleases other than `beta.N` are rejected by the app. To leave beta before a newer stable version exists, install the desired stable version manually.

At startup, installed Windows builds check GitHub Releases. A new version is shown in the app and downloaded in the background. The panel shows progress and a **Restart and install** button when ready. Closing the app normally does not install a pending update. Pressing the button finishes the existing shutdown routine before starting the installer. Network or download errors are shown in English or Russian and can be retried.

## Verification before a public rollout

Install one NSIS version, publish a higher version, and verify discovery, download progress, restart and the resulting installed version on Windows. Test stable against an available higher beta to confirm that it stays on stable, and test a beta installation against a higher beta and a subsequent stable release. A unit test or a successful installer build does not replace this real two-version update test.

The app currently uses unsigned Windows installers. The configured checksums still validate downloaded artifacts; code signing can be added separately when a publisher certificate is available. Keep the app ID and installation mode stable between versions so updates target the existing installation.

Reference: [electron-builder auto updates](https://www.electron.build/docs/features/auto-update/), [GitHub Publisher](https://www.electron.build/docs/publish/).
