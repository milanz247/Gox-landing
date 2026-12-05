# Gox documentation site

This Next.js site presents the Gox Go starter framework. It is a separate documentation and marketing application; the Gox runtime remains the Go binary in the repository root.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. `npm run lint` and `npm run build` verify the site.

## Pages

- `/` — framework overview, features, architecture, helper highlights and quick start.
- `/docs/*` — getting started, architecture, routing, authentication, data, views, helpers and deployment.
- `/ui-kit` — catalogue of all 47 Go template components. Previews here are illustrative; interactive demos run in the Go app at `/dev/ui-kit` in development after sign-in.

The documentation content is maintained in `lib/content.ts` and the component catalogue in `lib/ui-kit.ts`. Source details come from the parent Go codebase. Update these files when the framework behavior changes. The site uses local CSS and SVG artwork; it does not require a font or image service at build time.
