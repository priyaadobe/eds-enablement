# Your Project's Title...
Your project's description...

## Environments
- Preview: https://main--{repo}--{owner}.aem.page/
- Live: https://main--{repo}--{owner}.aem.live/

## Documentation

Before using the aem-boilerplate, we recommand you to go through the documentation on https://www.aem.live/docs/ and more specifically:
1. [Developer Tutorial](https://www.aem.live/developer/tutorial)
2. [The Anatomy of a Project](https://www.aem.live/developer/anatomy-of-a-project)
3. [Web Performance](https://www.aem.live/developer/keeping-it-100)
4. [Markup, Sections, Blocks, and Auto Blocking](https://www.aem.live/developer/markup-sections-blocks)

## Installation

```sh
npm i
```

## Linting

```sh
npm run lint
```

## Local development

1. Create a new repository based on the `aem-boilerplate` template
1. Add the [AEM Code Sync GitHub App](https://github.com/apps/aem-code-sync) to the repository
1. Install the [AEM CLI](https://github.com/adobe/helix-cli): `npm install -g @adobe/aem-cli`
1. Start AEM Proxy: `aem up` (opens your browser at `http://localhost:3000`)
1. Open the `{repo}` directory in your favorite IDE and start coding :)

## Session 2 capstone

To preview the [local draft](drafts/session-2.html), run:

```sh
npx -y @adobe/aem-cli up --no-open --no-stop-other --html-folder drafts --html-mount / --url https://main--eds-enablement--priyaadobe.aem.page
```

Open [localhost:3000/session-2](http://localhost:3000/session-2). The draft sets the expected page title directly; AEM resolves metadata for authored pages.

1. In [da.live](https://da.live/#/priyaadobe/eds-enablement), create `session-2`. Use `Session 2: EDS Capstone` as the page heading.
2. Add a two-column block table with the merged header `EDS Enablement Block (session-two, session-practice)`. Put an image with descriptive alt text in the left cell. The [Columns example in the Block Collection](https://www.aem.live/developer/block-collection/columns) has a sample image. In the right cell, add an `EDS Enablement Block` heading, copy, and a link to [da.live live preview limitations](https://docs.da.live/authors/reference/live-preview#limitations).
3. Add a page-level `Metadata` block with `Title` set to `session-2 setup first page`.
4. In the root [bulk metadata sheet](https://www.aem.live/docs/bulk-metadata), add or update the site-wide row with `URL` set to `**` and `Title` set to `session-2 setup`. Retain existing values in other columns and keep this row above more specific entries. Check the content in the da.live editor's Preview panel, then preview the sheet and page on AEM. Verify that `/session-2` uses the page title rather than the bulk default.
5. Once the feature branch has synced, verify `/session-2` on its `.aem.page` host and include that URL in the PR. After merge, [install AEM Sidekick](https://chromewebstore.google.com/detail/aem-sidekick/igkmdomcgoebiipaifhmpfjhbjccggml) and [use it to publish](https://www.aem.live/docs/sidekick) the metadata sheet and page. Confirm the title and block on the production `.aem.live` URL and capture a screenshot.
