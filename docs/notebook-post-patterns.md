# Notebook Post Patterns

Patterns extracted from studying a well-structured Astro notebook site, adapted for
this Payload CMS + Next.js project.

## Fields to add to the Posts collection

### `description` (standalone text)
A short summary for use in listings and cards. Different from `meta.description`
which is SEO-only. Both should exist independently.

### `resume` (one-liner text, optional)
An even shorter one-liner — used in tight card layouts or tooltips where description
is too long. Optional field.

### `starred` (boolean, optional)
Simple flag to mark a post as featured. Avoids a separate "featured posts" query
or relationship field.

### `lastUpdate` (date, optional)
Separate from `publishedAt`. Shown as "updated on" in the UI and used as
`lastmod` in the sitemap.

### `tags` (array of text, optional)
Freeform tag strings. Complement to the existing `categories` relationship.

## Taxonomy: two-tier system

Use **categories** (structured Payload collection with title, icon, description)
as the primary taxonomy and **tags** (freeform strings) as secondary.
Categories are curated; tags are ad-hoc.

The existing `Categories` collection already supports this — just needs `icon`
and `description` fields added to it.

## Self-healing slugs

Append a short immutable code (e.g. 6 chars) to post URLs so that if the slug
is renamed, the old URL can still resolve via the code. This prevents broken links
without needing a full redirects table. Consider using the Payload redirects plugin
as an alternative if self-healing URL complexity is not desirable.

## Author as a public profile (separate from auth users)

The `authors` field currently points to `users` (auth-coupled). Consider a
separate `Team` collection with public profile fields (name, bio, avatar, social
links) that is not tied to authentication.
