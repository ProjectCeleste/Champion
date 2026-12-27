# Champion Mode Tech Tree

A repository used to display AoEO's Champion Mode techs and unit stats, similar to how the in-game tech tree works, but for Champion Mode PvP.

Age of Empires Online © Microsoft Corporation. This website was created under Microsoft's [Game Content Usage Rules](https://www.xbox.com/en-us/developers/rules) using assets from Age of Empires Online, and it is not endorsed by or affiliated with Microsoft.

Built with [Vue 3](https://vuejs.org) and [Vite](https://vite.dev).

## Project setup
Requires the Node.js version in `.nvmrc`.
```
npm install
```

| Command | What it does |
|---|---|
| `npm run serve` | Starts a development server with hot reload |
| `npm run build` | Builds the site for production into `dist` |
| `npm run preview` | Serves the built site locally |
| `npm test` | Checks the generated data and that its images exist |
| `npm run lint` | Lints the code (`npm run lint -- --fix` to fix) |

### Updating the game data
Copy the new game files into `gamedata`. See [gamedata/README.md](gamedata/README.md) for how to override what's in them. Serving, building and testing all regenerate the app's data from these files, or run `npm run data` to do only that.

This fails if a tech uses an icon that isn't in `src/assets/img/Art`, and lists the missing files. File names are case-sensitive. If newly extracted icons have the wrong case, this can fix them:
```
cd scripts
node rename.js
```

## Deployment
GitHub Actions builds every pull request. Deploys go through the `Deploy` workflow:

- **Production** (https://champion.projectceleste.com): every push to `master`.
- **Staging**: run the workflow by hand, pick a branch and choose `staging`.

It needs these under *Settings > Secrets and variables > Actions*:

| Name | Kind | Value |
|---|---|---|
| `DEPLOY_SSH_KEY` | Secret | Private SSH key that can log in as `DEPLOY_USERNAME` |
| `DEPLOY_HOST`, `DEPLOY_PORT`, `DEPLOY_USERNAME` | Variable | Web server address and user |
| `DEPLOY_KNOWN_HOSTS` | Variable | The server's host key, as printed by `ssh-keyscan` |
| `DEPLOY_TARGET_PROD`, `DEPLOY_TARGET_STAGING` | Variable | Folder each site is served from |

The user must be able to write to those folders, and the server needs `rsync`.
