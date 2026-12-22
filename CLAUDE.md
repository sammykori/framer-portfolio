# Sammy Kori — portfolio & blog

Personal site for Sammy Kori. Its job is to convince **UK recruiters and hiring managers** to interview Sammy
for **Senior Full Stack Engineer / Product Engineer** roles (London, UK). **AI governance is a genuine interest,
not the job target**: it shows up as a differentiator (blog, a portfolio section, how AI features get shipped),
never as the headline. Every UI or content change should be judged against that.

Facts about Sammy's experience come from the PDF CV, mirrored in `src/data/experience.ts`. Don't add claims
that aren't there.

## Stack

- Next.js 16 (App Router, React 19, React Compiler on), TypeScript strict
- Tailwind CSS v4 (config lives in `src/app/globals.css`), shadcn/ui (new-york), lucide icons
- `motion` for animation; shared variants/easing in `src/motion/`
- Blog: Markdown files + gray-matter, rendered with react-markdown + remark-gfm
- Resend for the contact/comment form; zod for validation
- Jest + Testing Library (`tests/`), ESLint, Prettier, husky + lint-staged pre-commit

## Commands

Package manager is **pnpm** (migration from npm is in progress: CI still uses `npm ci` and both
lockfiles exist; don't add new npm-only steps).

- `pnpm dev`: local server on :3000
- `pnpm build`: production build; run it before calling UI work done
- `pnpm lint` / `pnpm exec prettier . --check`: same checks CI runs on PRs
- `pnpm test`: Jest

## Layout

- `src/app/(main)/page.tsx`: home (scroll-driven animated hero)
- `src/app/portfolio/`: projects; `fullstack/[slug]` and `governance/[slug]` detail pages
- `src/app/cv/`, `src/components/cv/`: CV page
- `src/app/blog/`, `src/lib/blog.ts`: blog listing/post pages and the Markdown loader
- `src/data/`: all site content as data (`experience.ts`, `portfolio.json`, `blog.ts` post types).
  Change content here, not in components.
- `content/blog/*.md`: blog posts; file name = URL slug. Format is documented in `content/blog/README.md`.

## Code conventions

- Prettier: 4-space indent, no semicolons, ES5 trailing commas. Use the `@/` import alias.
- Reuse existing motion variants from `@/motion` before writing new ones.
- Use `next/link` and `next/image` (not `next/dist/...` paths).
- Keep components small and colocated by feature under `src/components/<feature>/`.

## Writing voice (site copy and blog)

- **Warm and story-led**, first person, UK English spelling (organisation, prioritise).
- Concrete over buzzwords: say what was built, for whom, and what changed. Numbers when they're real.
- Never invent achievements, metrics, employers or quotes. If something's missing, leave a `TODO(sammy):` and ask.

## Blog posts

- Frontmatter must match `content/blog/README.md`; `type` must be one of the values in `src/data/blog.ts`
  or the build fails.
- AI-news posts: UK framing first (UK government, ICO, DSIT, AI Security Institute), then EU AI Act and global.
  Every factual claim links to its primary source. Summarise and link; don't copy articles.
- Any AI-assisted post ends with a short disclosure line saying it was drafted with AI and reviewed by Sammy.

## Agent workflow rules

- Never commit directly to `main`. Work on a branch and open a PR; Sammy reviews and merges.
- Never publish (merge, deploy, push to `main`) agent-written content without Sammy's approval.
- Don't touch `.env*` files or secrets.
