# Exodus Global Website — deployment package

## Important: upload the contents of this folder to the repository root

The repository root must contain:
- `index.html`
- `assets/`

Do not upload the enclosing ZIP folder as a nested directory.

## Vercel settings for this static HTML site

In Vercel → Project → Settings → Build and Deployment:
- Framework Preset: **Other**
- Root Directory: **`.`** (repository root)
- Build Command: leave empty / override disabled
- Output Directory: **`.`**
- Install Command: leave empty / override disabled

Then redeploy the latest commit from the connected GitHub branch.

## Image paths included

All local image/video references in `index.html` have been checked against files in `assets/`.
