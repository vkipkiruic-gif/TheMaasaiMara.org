# Maasai Mara v21 (Pages CMS Form-Ready + WebP Workflow)

- `content/tabs.json` and `content/lodges.json` are wrapped in `{"items": [...]}` so Pages CMS renders form lists without crashing.
- `index.html` unwraps `items` automatically while staying backward-compatible with plain arrays.
- `.github/workflows/webp-uploads.yml` converts new JPG/PNG uploads in `images/uploads/` into `.webp` with `[skip ci]` loop protection.
- Once legacy Unsplash URLs are migrated to `/images/uploads/*.webp`, you can switch `image` fields in `.pages.yml` from `string` to `image` for visual pickers.
