# Greenerhealthlinktree

One page that links every website Steven Jeanty has built on GitHub Pages:
https://greenerhealthwny-crypto.github.io/Greenerhealthlinktree/

## It updates itself

Every 6 hours, `.github/workflows/linktree-update.yml` runs `tools/update_links.py`, which:

- finds every live GitHub Pages site you own: each repo with Pages turned on, plus each folder in a repo that has its own `index.html`
- adds new sites under **New sites**, using the site's own title and description
- drops sites that were deleted or turned off, and skips redirect pages
- keeps a site if it's only down for a moment
- rebuilds `index.html` and `sites-found.json` and commits them only if something changed

Run it by hand from the Actions tab ("Update Greenerhealthlinktree" → Run workflow).

## Changing the page

Edit `tools/sites.json`, not `index.html` (it's regenerated):

- `overrides` sets a site's title, description, icon, section, order or click name, or hides it (`"hide": true`). Keys are the repo name, or `repo/folder` for a site inside a repo.
- `extra` adds links that aren't sites, like the World Cup bracket PDF.
- `sections` sets the order of the headings.

## Click counting

Clicks on each link are counted by the shared counter at https://greenerhealthwny-crypto.github.io/Worldcup/counter.js (GoatCounter, no cookies). It's off until a GoatCounter code is set there.
