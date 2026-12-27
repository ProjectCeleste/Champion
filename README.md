# Champion Mode Tech Tree

A repository used to display AoEO's Champion Mode techs and unit stats, similar to how the in-game tech tree works, but for Champion Mode PvP.

Age of Empires Online © Microsoft Corporation. This website was created under Microsoft's [Game Content Usage Rules](https://www.xbox.com/en-us/developers/rules) using assets from Age of Empires Online, and it is not endorsed by or affiliated with Microsoft.

## Project setup
```
npm install
npm run prebuild
```

You will likely have path sensitiveness issues with images. Solve this by running:
```
cd scripts
node rename.js
```

### Compiles and hot-reloads for development
```
npm run serve
```

### Compiles and minifies for production
```
npm run build
```

### Lints and fixes files
```
npm run lint
```

### Customize configuration
See [Configuration Reference](https://cli.vuejs.org/config/).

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
