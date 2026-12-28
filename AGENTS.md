# Notes for coding agents

- This is the ARA Solutions website: **Next.js 15** (App Router), React 19, TypeScript, Tailwind CSS v4.
- Stay on Next.js 15 until AWS Amplify Hosting officially supports a newer major version (see README, Deploy).
- Site content lives in `src/content/`; edit it there rather than in components.
- Never commit secrets: `.env.local` and `.env.production` are git-ignored; production values live in the Amplify console.
- Branches: only `dev` and `main` (since 22 Dec 2026; there is no `qa`). Work and test on `dev`, release to `main` through a pull request from `dev` into `main`, merged with a merge commit (not squash or rebase; see README, Releasing a change). Never create other branches. Each push deploys automatically through Amplify.
