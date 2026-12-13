# Ames Auto Rentals campaign portfolio (MKT 3620)

Final group website: website audit, display ads, campaign landing page, and email marketing for Ames Auto Rentals. Plain HTML, CSS, and a little JavaScript. No build step.

## Publish on GitHub Pages
1. Create a repository and upload **everything in this folder** (keep the folder structure and the hidden `.nojekyll` file).
2. Repository **Settings > Pages > Build and deployment**: Source = "Deploy from a branch", Branch = `main`, folder = `/ (root)`.
3. Wait a minute, then open `https://<username>.github.io/<repository>/`. Submit that URL in Canvas.

`index.html` is the home page, and every link is relative, so the site works at any repository name.

## Before you submit (checklist)
- [ ] **Add headshots.** Save one photo per person in `assets/img/team/` as `zach-schwering.jpg`, `andrew-haugen.jpg`, `luv-saini.jpg`, `kaden-tomkins.jpg`, `gus-burns.jpg` (4:5 portrait, at least 800 px wide). Until then the page shows initials.
- [ ] **Apply your Canvas feedback.** The revision log (`revisions.html`) lists the changes made from the source files; add anything your graders asked for.
- [ ] Confirm the team roles on the home page (`index.html`, the `TEAM` list is plain HTML in the Our team section).
- [ ] Confirm the street address in the sample email footer (`email.html`, "2500 Lincoln Way").
- [ ] Pages carry `noindex, nofollow` because this is a class mockup. Remove that `<meta name="robots">` line if you want search engines to list the site.

## Pages
| File | Purpose |
|---|---|
| `index.html` | Team introduction and 250 to 400 word executive summary |
| `audit.html`, `audit-ui-ux.html`, `audit-seo.html`, `audit-performance.html` | Website audit (overview plus three categories) |
| `ads.html` | Four display ads, audience, hook, copy, financial estimates |
| `campaign-landing.html` | Landing page for the ads (has its own look, matching the ads) |
| `email.html` | Sign-up, touchpoints, subject lines, sample email, conversion strategy |
| `revisions.html` | Revision log |
| `404.html` | Not-found page |

Shared files live in `assets/css`, `assets/js`, and `assets/img`. The original audit PDF, workbook, and screenshot appendix are in `assets/downloads`.
