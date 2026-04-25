# Cloudflare Pages Git Integration Setup

This guide is written as a reusable template for static Astro projects deployed to Cloudflare Pages through Git integration. It separates work that can be automated in the repo from steps that must be completed manually in Cloudflare, GitHub, or GitLab.

Cloudflare Pages Git integration automatically builds and deploys when commits are pushed to the connected repository. Production deployments usually come from `main`; other branches and pull requests receive preview deployments.

## Project Defaults

For this project:

- Project name: `thundertonk`
- Framework preset: `Astro`
- Production branch: `main`
- Build command: `pnpm build`
- Build output directory: `dist`
- Node version: `>=22.12.0`

For future projects, replace the project name, branch, package manager, and Node version as needed.

## One-Time Repo Automation

Run the preflight script from the project root:

```sh
pnpm cloudflare:preflight
```

The script:

- Detects the package manager from the lockfile.
- Reads the current Git branch and remote.
- Reads `engines.node` from `package.json`.
- Runs the production build locally.
- Prints the exact Cloudflare Pages settings to enter in the dashboard.

For future projects, you can override the detected values without editing the script:

```sh
CLOUDFLARE_PAGES_PROJECT_NAME=my-site \
CLOUDFLARE_PAGES_FRAMEWORK_PRESET=Astro \
CLOUDFLARE_PAGES_BUILD_COMMAND="pnpm build" \
CLOUDFLARE_PAGES_BUILD_OUTPUT_DIR=dist \
pnpm cloudflare:preflight
```

This script does not create the Cloudflare Pages project because Git-provider authorization and repository selection are dashboard-driven steps.

## Manual Step: Put The Project On GitHub Or GitLab

Skip this section if the repository already exists remotely and `git remote get-url origin` prints the correct URL.

1. Create a new GitHub or GitLab repository.
2. Add it as `origin`:

```sh
git remote add origin <repository-url>
```

3. Commit the deployment setup files and any current site work.
4. Push the production branch:

```sh
git push -u origin main
```

Cloudflare requires at least one pushed branch before it can select a production branch.

## Manual Step: Create The Cloudflare Pages App

In the Cloudflare dashboard:

1. Open **Workers & Pages**.
2. Select **Create application**.
3. Choose **Pages**.
4. Choose **Connect to Git**.
5. Authorize Cloudflare for GitHub or GitLab if prompted.
6. Select the repository and begin setup.
7. Enter the build settings:

| Field | Value |
| --- | --- |
| Framework preset | `Astro` |
| Project name | `thundertonk` |
| Production branch | `main` |
| Build command | `pnpm build` |
| Build output directory | `dist` |
| Deploy command | Leave blank |

If Cloudflare asks for environment variables, add:

| Variable | Value |
| --- | --- |
| `NODE_VERSION` | `22.12.0` or newer Node 22 release |

Then select **Save and Deploy**.

Do not set the deploy command to `wrangler deploy`. In a Git-integrated Pages project, Cloudflare deploys the build output directory automatically after the build command succeeds. `wrangler deploy` is for Workers and will fail for this static Pages site unless it is configured as a Workers assets deployment, which is not this workflow.

## Automated Step: Verify Before Each Push

Before pushing changes that should deploy:

```sh
pnpm build
```

Or run the fuller deployment preflight:

```sh
pnpm cloudflare:preflight
```

After the branch is connected, Cloudflare handles deployment when you push:

```sh
git push
```

## Manual Step: Confirm The First Deployment

After Cloudflare finishes the first build:

1. Open the generated `https://<project-name>.pages.dev` URL.
2. Check all primary routes.
3. Confirm preview deployments appear for non-production branches or pull requests.
4. If using a custom domain, add it under the Pages project domain settings.

## Reusing This Setup In Another Astro Project

Copy these files:

- `docs/cloudflare-pages-git-integration.md`
- `scripts/cloudflare-pages-git-preflight.sh`

Add this package script:

```json
{
  "scripts": {
    "cloudflare:preflight": "bash scripts/cloudflare-pages-git-preflight.sh"
  }
}
```

Then update the document's project defaults for the new project.

## Notes

- Git integration and Direct Upload are separate Cloudflare Pages project modes. Choose Git integration when you want deployments tied to pushes and pull requests.
- The Cloudflare Pages deploy command setting should be empty for this workflow.
- A Git-integrated Pages project can disable automatic builds later, but start with Git integration if that is the workflow you want.
- This static Astro site does not need the `@astrojs/cloudflare` adapter because it does not use server rendering, API routes, or Pages Functions.
