# carmen-backstage-plugin-settings

Settings plugin for [Carmen Blue Backstage](https://github.com/CarmenSoftware-organization/carmen-backstage).

Works like a WordPress plugin: the Backstage host mounts this repo as a git submodule and
registers `plugin.ts` in `src/plugins/registry.ts`.

## Install in the host

```bash
git submodule add https://github.com/CarmenSoftware-organization/carmen-backstage-plugin-settings.git src/plugins/settings
```

The mount path must be exactly `src/plugins/settings`: the plugin imports core
(`components/`, `hooks/`, `utils/`, `services/api`, `i18n`) by relative path from there.

Then add `import plugin from './settings/plugin';` to `INSTALLED_PLUGINS` in `src/plugins/registry.ts`.

## Routes

- `/backstage/configs`

## Feature flags

`backstage_config` — switch at `/backstage/features` (`active` / `inactive` / `hide`).

## Develop

This repo does not build or test on its own. Work inside the host's submodule folder and run
`bun run typecheck`, `bun run lint` and `bun run test` from the host root. Commit and push here
first, then commit the new submodule pointer in the host.

Rules for plugins: see `src/plugins/README.md` in the host.
