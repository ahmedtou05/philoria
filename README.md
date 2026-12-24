# Philoria | فيلوريا

Philoria is an Arabic-first publishing platform for original fiction. Readers can discover and read public chapters without an account.

The public source tree uses independently written test data. Private editorial materials belong in authorized storage outside Git.

## Run the reading preview

Use Node 22.22.1 and pnpm 10.27.0.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:3000. Development shows an original two-chapter sample. Set `PHILORIA_DEMO=0` in `.env.local` to see the empty state. Production hides synthetic fixtures. The design gallery is available at `/design-gallery` in development.

```sh
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm exec playwright install chromium
pnpm test:e2e
```

On Windows with Microsoft Edge already installed, set `PHILORIA_TEST_EDGE=1` before running `pnpm test:e2e`.

See the [development checklist](docs/progress.md), [design notes](docs/DESIGN.md), and [art manifest](docs/art.md). Framework decisions follow the official [Next.js App Router guide](https://nextjs.org/docs/app/getting-started/server-and-client-components) and [next-intl setup guide](https://next-intl.dev/docs/getting-started/app-router).
