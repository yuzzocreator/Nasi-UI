# Publish NasiUI to npm

Goal: make NasiUI usable by other developers via:

```bash
npx @nasiui/cli init
npx @nasiui/cli add button
```

## What this repo already has

- Public package names (`@nasiui/*`)
- `publishConfig.access = public`
- Changesets + `.github/workflows/release.yml`
- Local dry-run: `pnpm publish:dry-run`

## What only you can do (requires your npm account)

### 1. Create an npm account (if needed)

https://www.npmjs.com/signup

### 2. Create the `@nasiui` organization

1. Open https://www.npmjs.com/org/create
2. Organization name: **`nasiui`**
3. Choose the free **Unlimited Private Packages** / public packages plan as appropriate
4. Confirm the org exists at https://www.npmjs.com/org/nasiui

> If `nasiui` is taken, pick another scope and we rename packages (e.g. `@yuzzo/ui`).

### 3. Log in on this machine

```bash
npm login
npm whoami
```

### 4. Create an automation token for GitHub Releases

1. https://www.npmjs.com/settings/~/tokens
2. Generate **Granular Access Token** or **Automation** token
3. Grant publish access to the `nasiui` org packages
4. In GitHub repo **Settings → Secrets and variables → Actions**:
   - Name: `NPM_TOKEN`
   - Value: the token

### 5. First publish (local, recommended once)

```bash
pnpm install
pnpm build
pnpm publish:dry-run
pnpm release
```

Or merge a Changesets “Version packages” PR and let CI publish on `main`.

### 6. Verify others can install

```bash
npx @nasiui/cli --help
npm view @nasiui/cli version
npm view @nasiui/ui version
```

## Packages that will publish

| Package              | Purpose           |
| -------------------- | ----------------- |
| `@nasiui/cli`        | `nasiui` binary   |
| `@nasiui/ui`         | Components        |
| `@nasiui/hooks`      | Hooks             |
| `@nasiui/utils`      | Utilities         |
| `@nasiui/themes`     | Themes            |
| `@nasiui/animations` | Animations        |
| `@nasiui/icons`      | Icons             |
| `@nasiui/templates`  | Template metadata |
| `@nasiui/ai`         | AI page helper    |

Not published: website, docs, playground, registry app, vscode extension (`private`).

## After first publish

Update README quick start to:

```bash
pnpm dlx @nasiui/cli init
pnpm dlx @nasiui/cli add button
```

Then external apps can use NasiUI for real.
