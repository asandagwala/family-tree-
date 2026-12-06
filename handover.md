# Handover: Imvelaphi · Family Tree

**Read this first.** It explains what this project is, how it works, how it is
put online, and what has been done so far. Whoever picks the project up next
(another agent, or you on another device) should update it whenever they
change something: add a line to [Work log](#work-log), and fix any section that
is no longer true.

_Last updated: 7 December 2026_

---

## 1. What the app is

Imvelaphi ("where we come from") is a private family archive website. A family
keeps its family tree, profiles with photos, a photo album of gatherings, a
birthday list, and can ask an assistant questions about its own records. Many
families can use the same site; each one only sees its own tree, and relatives
join a family by typing its **family code**.

- **Live site:** https://www.imvelaphi.site (the old address
  https://imvelaphi-family-tree.vercel.app still works too)
- **Code:** https://github.com/asandagwala/family-tree- (branch `main`)

## 2. How it works, in plain words

The project has two halves that run in different places.

| Half                   | What it does                                                                                    | Where it lives in the code                                        | Where it runs |
| ---------------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- | ------------- |
| **Website** (frontend) | The pages people see and click                                                                  | `app/` (pages), `components/` (pieces of pages), `lib/` (helpers) | **Vercel**    |
| **Backend**            | Stores the data, checks who may see what, signs people in, sends emails, talks to the assistant | `convex/`                                                         | **Convex**    |

How a page gets its data: a page asks the backend for something (for example
"the people in my family's tree"). The backend checks that the person is signed
in and belongs to that family, then sends the data back. Convex keeps the page
up to date by itself when the data changes.

### The main tools

| Tool                                 | What we use it for                                              |
| ------------------------------------ | --------------------------------------------------------------- |
| **Next.js** (React)                  | Builds the website's pages                                      |
| **Tailwind CSS**                     | The styling (the class names like `text-sm bg-cream`)           |
| **Convex**                           | Database, file storage for photos, and backend functions        |
| **Convex Auth** (`@convex-dev/auth`) | Signing in with Google or email + password                      |
| **Resend**                           | Sends the "confirm your email" and "reset your password" emails |
| **Google Gemini**                    | The "Ask the family" assistant                                  |
| **Vercel**                           | Hosts the website                                               |
| **Cloudflare**                       | Runs the DNS for the domain `imvelaphi.site`                    |
| **pnpm**                             | Installs the code libraries (like npm, but faster)              |

### Where to read more

The `docs/` folder explains everything in detail:

- [docs/architecture.md](docs/architecture.md): how the pieces fit together
- [docs/backend.md](docs/backend.md): the data and every backend function
- [docs/frontend.md](docs/frontend.md): every page and component
- [docs/security.md](docs/security.md): privacy and protection against abuse
- [docs/operations.md](docs/operations.md): settings, deploying, everyday commands, fixing problems

## 3. Running it on your computer

```bash
pnpm install
npx convex dev      # terminal 1: runs the development backend
pnpm dev            # terminal 2: then open http://localhost:3000
```

You need to be logged in to Convex (`npx convex login`) with the account that
owns the `family-tree` project. The file `.env.local` (not in git) tells the
tools which Convex project to use; `npx convex dev` creates it. If it is
missing, `npx convex deploy` fails with "No CONVEX_DEPLOYMENT set".

There are two separate backends with separate data:

|                 | Backend name           | Used by                          |
| --------------- | ---------------------- | -------------------------------- |
| **Development** | `elegant-pheasant-297` | your computer (`npx convex dev`) |
| **Live**        | `secret-parakeet-330`  | the live site                    |

## 4. Putting changes online

1. Run the checks: `pnpm lint`, `npx tsc --noEmit -p .`, `pnpm build`.
2. If anything in `convex/` changed, deploy the backend **first**:
   `npx convex deploy` (answer yes).
3. Commit and push to `main` on GitHub. Vercel publishes the website by itself
   within a minute or two.

The backend goes first because new pages may need backend functions that the
old backend doesn't have yet.

## 5. Live settings and accounts

Backend settings are set with `npx convex env set NAME "value" --prod` and
listed with `npx convex env list --prod`. The full table is in
[docs/operations.md](docs/operations.md#environment-variables). On the live
backend these are set:

- `AUTH_GOOGLE_CLIENT_ID`, `AUTH_GOOGLE_CLIENT_SECRET`: Google sign-in
- `SITE_URL` = `https://www.imvelaphi.site`: where email links point
- `RESEND_API_KEY`, `RESEND_FROM`: sending emails
- `GEMINI_API_KEY`: the assistant
- `AUTH_GOOGLE_CALLBACK_BASE_URL` = `https://www.imvelaphi.site/oauth/google`: see section 6

Outside the code:

- **Google Cloud** (project "My First Project"): the OAuth client for Google
  sign-in. Its _Authorised redirect URIs_ are the two `….convex.site/oauth/google/callback`
  addresses and `https://www.imvelaphi.site/oauth/google/callback`.
- **Vercel** project `imvelaphi-family-tree`: hosts the site, with the domain
  `imvelaphi.site` (the bare domain redirects to `www.`).
- **Cloudflare**: DNS for `imvelaphi.site`.
- **Convex**: free plan.

## 6. Things that are unusual and worth knowing

### Google sign-in returns through our own domain (a workaround)

Normally Google's "Choose an account" screen would say "to continue to
secret-parakeet-330.convex.site". Convex's proper fix (a custom domain) needs
its paid plan, so we use a free workaround:

1. A small **patch** to the sign-in library
   (`patches/@convex-dev__auth@2.0.0.patch`) adds one optional setting, the
   address Google should send people back to.
2. The backend setting `AUTH_GOOGLE_CALLBACK_BASE_URL` turns it on.
3. A rule in `next.config.ts` passes `www.imvelaphi.site/oauth/google/callback`
   on to the Convex backend, which finishes the sign-in.

Now Google shows "to continue to imvelaphi.site". **To undo it instantly** if
Google sign-in ever breaks:

```bash
npx convex env remove AUTH_GOOGLE_CALLBACK_BASE_URL --prod
```

**Before updating `@convex-dev/auth`**, read
[docs/operations.md](docs/operations.md) ("Google sign-in through the site's
own address"): the patch only fits version 2.0.0 and must be redone.

### Deleting an account keeps an empty record

"Delete my account" removes the person's name, email, password link and family,
and signs them out everywhere. An empty record stays because the sign-in
library can't unlink a Google account; signing in with that Google account
again simply starts a fresh, empty account. The family tree data they added
stays with the family.

### Line endings on Windows

Git on this computer converts line endings, so `git status` can show many
files as changed when nothing really changed. `git diff --ignore-cr-at-eol --stat`
shows the real changes. Don't run Prettier over the whole project unless you
mean to reformat everything.

## 7. Unfinished and next steps

- [ ] **Google brand verification**, so Google shows "Imvelaphi Family Tree"
      and the logo instead of the domain: verify `imvelaphi.site` in Google
      Search Console (a TXT record in Cloudflare), remove the `convex.site`
      entries from _Authorized domains_ on the Branding page (keep them as
      redirect URIs), then submit in the Verification centre. Privacy policy
      link: https://www.imvelaphi.site/privacy
- [ ] A family whose last member deletes their account keeps its tree data
      with nobody able to reach it. Decide whether to delete it automatically.
- [ ] `public/imvelaphi-logo-120.png` (a 120×120 logo made for Google's
      Branding page) is on the owner's computer only, not committed.
- [ ] Optional: Convex offers an update (1.50.0 → 1.51.1).

## 8. Working rules for anyone continuing

- Update this file whenever you change something.
- Commit regularly, in small commits with clear messages.
- Don't add yourself (an AI agent) as co-author or contributor unless asked.
- Comment the code and keep `docs/` current.
- Keep the code simple enough for a beginner to read and explain.

These rules are also in `AGENTS.md`.

---

## Work log

Newest first.

### 7 December 2026

- Explained the database for beginners in `docs/backend.md` ("How the
  tables connect"): a diagram GitHub draws from Mermaid, and the four
  ideas behind it (familyId, relationships as rows, photos in file storage,
  indexes). Added the same explanation to the learning notes.

### 6 December 2026

- Wrote **learning notes** for the owner (a Claude doc, not in the repo):
  https://claude.ai/artifact/HoGRdBbwh9kMBNNUznnN7E. They explain the app,
  how it grew, why Convex and the other tools, the design, privacy, and a
  glossary.
- New **site icon** (favicon): the logo tree on a cream tile, replacing the
  default Next.js icon. Files: `app/icon.svg` (the drawing), plus
  `app/favicon.ico` and `app/apple-icon.png`, which are pictures of it made
  with Edge (headless screenshot) and Python's Pillow.
- Updated the live address in `README.md` and `docs/operations.md`.
- Made the website forwarding rule in `next.config.ts` simpler and better
  commented.
- Added this `handover.md` and the working rules in `AGENTS.md`, and pointed to it from `README.md`.
- Switched on the Google sign-in workaround on the live backend
  (`AUTH_GOOGLE_CALLBACK_BASE_URL`), after adding the new redirect URI in
  Google Cloud. Tested: Google now shows "to continue to imvelaphi.site".
- Built the Google sign-in workaround (library patch, forwarding rule, docs)
  and tested it on the development backend before deploying it.
- Added **Delete my account** (sidebar; overview page on phones; the
  family-code screen). Backend function: `deleteAccount` in `convex/users.ts`.
- Added the **privacy policy** page at `/privacy`, readable without signing
  in, linked from the sign-in screen.
- Moved the site to the custom domain **imvelaphi.site** (done by the owner
  in Vercel and Cloudflare) and set `SITE_URL` to `https://www.imvelaphi.site`.
- Linked this computer's copy to the Convex project (created `.env.local`) and
  deployed the backend to the live site.

### 18–21 November 2026 (before this handover file existed)

Summarised from the git history:

- **18–19 Nov:** started the Next.js + Convex app; people, relationships,
  photos, the family tree, profiles, the family album, birthdays, the Gemini
  assistant, the sample family, and the look and feel (colours, photographs,
  beadwork and umbhaco details).
- **19–20 Nov:** sign-in (first passkeys, then Google or email + password),
  family codes so many families can use the site, and exploring the sample
  family without signing in.
- **21 Nov:** protection against abuse (rate limits, input checks, security
  headers), tidied the code into feature folders, wrote the `docs/` folder,
  and accessibility work (keyboard access to the tree, labels, contrast,
  reduced motion).
