# SL999 AppVerse — GitHub Pages
Target: https://sl999apps.github.io/ (organization root). 48 canonical pages + /amp/.

## Deploy (recommended)
Clone existing repository https://github.com/sl999apps/sl999apps.github.io.git, extract this ZIP into the clone root (keep .git), then git add -A; git commit -m "Publish AppVerse"; git push origin main. In Settings > Pages choose GitHub Actions. Workflow validates AMP with the official validator before publishing dist. If validation fails, read the Actions log; deployment will not continue. No npm build required for this workflow.

## Preview and changes
`py -3 -m http.server 8000 --directory dist`
`py -3 -m pip install -r requirements.txt` then `py -3 scripts/build.py` regenerates HTML, assets and generated.json. Edit scripts/build.py and catalog.json. The generator uses DejaVu font on Linux; on Windows set font path in script to an installed font, or use WSL. Assets are editorial illustrations, not official app logos. No live versions, ratings or APK downloads are claimed.

## Next.js optional build
`npm install`, `npm run dev`, `npm run build`. Export out/ includes the standalone AMP file copied after Next build. Next build was not executed in the creation environment due to DNS/network restriction; dist was generated independently. AMP is intentionally separate from Next hydration. To deploy Next output instead, change workflow artifact path after adding npm install and npm run build and validate out/amp/index.html.

## AMP
`npx --yes amphtml-validator dist/amp/index.html` (requires network). Official validator not available in creation environment; structural checks only. AMP uses canonical homepage and normal homepage links back to /amp/. AMP has no custom JS and video is linked, not embedded. Verification meta appears on both. Only canonical URLs in sitemap. Browser and live external links not tested.

## Google Search Console
Add URL-prefix https://sl999apps.github.io/ and choose HTML tag verification. Submit sitemap_index.xml after site is public.
