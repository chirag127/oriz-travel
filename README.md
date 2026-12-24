# oriz-travel

Travel category for ORIZ. Coming soon.

Tools and guides for trips, routes, visas, currency and budgets will go here.
The Astro category landing page lives in `site/` and is served at `/travel/`.
No individual travel tools are available yet; `oriz.json` keeps the category
entry without advertising placeholder items.

## Local development

Use Node 24 or newer and the repository's pnpm workspace. With dependencies
already installed, run these commands from this repository:

```bash
pnpm --dir site dev
pnpm --dir site build
node --test site/tests/manifest.test.mjs
```

The build requires the linked ORIZ design and shell packages from
`../oriz-misc/subs/oriz-kit/packages/`. After a successful build,
`node --test site/tests/shell.test.mjs` checks the rendered shell in `site/out/`.
See [repository knowledge](okf/index.md) for ownership and family navigation.
