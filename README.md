# GitHub Secrets + GitHub Account Token + Discord Hello Button = Send Message to Discord Thingy (`discord-hello-button-101.1`)

Live page: https://bottime63.github.io/discord-hello-button-101.1/

A minimal, 100%-GitHub reference project showing how a static **GitHub Pages** button can securely trigger a **GitHub Actions** workflow that uses **GitHub Secrets** to post `"Hello! 👋"` to a Discord channel—with zero external hosting or servers..

---

## Why This Architecture Works (And Why It's Safe)

1. **Secrets stay out of the repo and browser:** `DISCORD_BOT_TOKEN` and `DISCORD_CHANNEL_ID` live in **Settings → Secrets and variables → Actions**. They are only injected into the GitHub Actions runner at runtime and are never exposed in `index.html` or public page source.
2. **Static pages need an auth key to start a workflow:** Because GitHub Pages only serves static HTML/JS and cannot read repository secrets directly, `index.html` provides a `<input type="password">` field for a fine-grained GitHub Personal Access Token (which works seamlessly with iPhone Passwords / Face ID autofill).
3. **Minimal blast radius:** The browser token is kept only in memory during the session (never saved to `localStorage` or committed to Git) and should be scoped **only** to this repository with **Actions: Read and write** permission.

---

## How It Works (Step-by-Step)

1. **User triggers from the browser (`index.html`):** You enter or autofill a fine-grained GitHub token and click **Send Hello**.
2. **Browser dispatches workflow:** `index.html` sends a `POST` request to GitHub's `workflow_dispatch` API endpoint for `send-hello.yml` on `main`.
3. **GitHub Actions runs (`send-hello.yml`):** GitHub spins up an Ubuntu runner, checks out the repo, and injects `DISCORD_BOT_TOKEN` and `DISCORD_CHANNEL_ID` into environment variables.
4. **Script posts to Discord (`scripts/send-hello.js`):** Node.js calls `POST https://discord.com/api/v10/channels/{channelId}/messages` and sends `"Hello! 👋"`.

---

## Repository Files

* `index.html` — Static webpage with a password input for the GitHub trigger token and a **Send Hello** button.
* `.github/workflows/send-hello.yml` — `workflow_dispatch` workflow that injects repository secrets into the Node step.
* `scripts/send-hello.js` — Node.js script that sends `"Hello! 👋"` to the Discord REST API.

*(Note: Any leftover `worker.js` file is unused in this 100%-GitHub setup and can be safely deleted.)*

---

## Setup Checklist

1. **Add Repository Secrets** (`Settings → Secrets and variables → Actions → New repository secret`):
   * `DISCORD_BOT_TOKEN` — Your Discord bot token.
   * `DISCORD_CHANNEL_ID` — Target Discord channel ID.
2. **Enable GitHub Pages** (`Settings → Pages`):
   * Deploy from branch `main` (`/ (root)`).
3. **Create a Fine-Grained GitHub Token** (`GitHub Settings → Developer settings → Personal access tokens → Fine-grained tokens`):
   * **Repository access:** Only `BotTime63/discord-hello-button-101.1`
   * **Permissions:** `Actions: Read and write` (no other permissions needed)
4. **Run it:** Open `https://bottime63.github.io/discord-hello-button-101.1/`, autofill or paste the token, and tap **Send Hello**.


Link to click: 
https://bottime63.github.io/discord-hello-button-101.1/
and
https://bottime63.github.io/discord-hello-button-101.1/
and
https://bottime63.github.io/discord-hello-button-101.1/

