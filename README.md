<p align="center">
  <img src="docs/hero.png" alt="huntellect — Desktop App for macOS" width="900">
</p>

# huntellect — Desktop App for macOS

Write, save and publish your [huntellect](https://huntellect.cc/en/) build logs from a
native macOS app — no browser needed. Give a log a title, a cover image, a markdown body,
your stack with monthly costs, and content blocks (tool cards, images, links). Switch
between a dark and a light theme, save drafts, publish, or take a published log offline
again. The app talks to your huntellect account over its own interfaces; your password
stays in the macOS Keychain and never touches the repository.

## Links

- 🌐 **Web app** — https://huntellect.cc/en/
- ✍️ **Create an account** — https://huntellect.cc/en/signup
- 📓 **Example build log** — https://huntellect.cc/en/log/huntellect-desktop-app-for-macos-21

## Features

- Build-log list with draft / published filters and a “keep writing” card
- Native editor: title, cover image, markdown body, stack & costs, content blocks
- Tool catalogue and a “My Stack” overview aggregated from your logs
- Dark and light theme (dark by default)
- Draft / publish / unpublish, with optimistic-locking conflict handling

## Run it

Requires [Node.js](https://nodejs.org) and a running huntellect install (local or live).

```bash
npm install
npm start
```

## Build the app

```bash
npm install
npx electron-builder --mac --x64
```

The signed-less `.app` and `.dmg` land in `dist/`. On first launch, right-click the app
and choose **Open** (it is not notarised).

## License

MIT
