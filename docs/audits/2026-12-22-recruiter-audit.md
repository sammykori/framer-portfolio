# Recruiter audit: 22 December 2026

- **Agent:** `recruiter-reviewer` instructions (`.claude/agents/recruiter-reviewer.md`), run on Sonnet. The new
  agent type wasn't loaded yet, so this run used a general-purpose agent following those instructions.
- **Method:** static code review only; the rendered pages were not viewed.
- **Verification:** these findings were spot-checked against the source: #1, #3, #4, #5, #6, #7, #8 and #9. All held.
  The others have not been checked yet.
- **Update (same day):** positioning changed to senior full stack / product engineer, with AI governance as an interest. Read the findings with that in mind.
- **Status key:** ☐ open · ◐ in progress · ☑ done · ✕ won't fix

## First impression

Sammy Kori's site opens on a large scroll animation ("SIMPLICITY is the ... A full stack developer and
responsible AI advocate"). That reads as a creative developer who is interested in AI, not clearly a senior
fullstack engineer or an AI governance manager. The 300vh horizontal scroll hides the role and the location,
and the only contact route is a `mailto:` placeholder at the very bottom. The CV (not in the main nav) says
"Frontend Engineer" and has no governance content, while the portfolio claims "AI Governance Lead" work. A
recruiter would ask whether this is one person or two, and would struggle to get in touch.

## Findings

| # | Status | Priority | Area | Problem | Evidence | Suggested fix | Effort |
|---|---|---|---|---|---|---|---|
| 1 | ☑ | P0 | Contact | The only email link is the placeholder `your.email@example.com`. There is no working contact route anywhere (the CV lists only GitHub, LinkedIn and YouTube). | `src/app/(main)/page.tsx:428`; `src/components/cv/NameLinks.tsx:6-40` | Add a real email, and put a persistent "Contact" or "Download CV" call to action in the nav and hero. | S |
| 2 | ☑ | P0 | Metadata / SEO | The root layout still has the create-next-app title and description. There is no Open Graph or Twitter metadata, no OG image, and no sitemap or robots file. Pasting the link into LinkedIn or Slack gives a poor preview. The blog description is generic. | `src/app/layout.tsx:20-23`; `src/app/(main)/layout.tsx:4-7`; `src/app/blog/layout.tsx:6` | Set `metadataBase`, a title template, a role-led description, and `openGraph` with an image. Add `sitemap.ts` and `robots.ts`. | S |
| 3 | ☐ | P0 | Home / role clarity | Above the fold shows only "SIMPLICITY / I'm Sammy Kori"; the role line appears after scrolling. "Governance", "UK" and "senior" never appear in the headline. "AI advocate" is weaker than "AI governance manager". There are no CTAs. | `src/app/(main)/page.tsx:127-171`, `:207`, `:239-291` | Add a static hero statement with CTAs (Portfolio, CV, Contact). Keep the scroll story below it. | M |
| 4 | ☑ | P0 | Navigation | The desktop nav has no CV link (the mobile menu has one), and there is no contact, GitHub or LinkedIn link. The mobile button has no `aria-label` and no `aria-expanded`, and the mobile menu doesn't close after a link is clicked. | `src/components/sections/NavigationMenu.tsx:9-13`, `:34-45`, `:76-87` | Use one shared links array that includes CV and Contact. Add accessible labels. Close the menu on navigation. | S |
| 5 | ☑ | P1 | CV vs. portfolio consistency | The CV summary says "A Frontend Engineer" and has no governance content. Earthstorm Media (the portfolio's "AI Governance Lead" role) is missing from the CV. The latest CV job ended Jan 2026, which looks like a gap. | `src/components/cv/Summary.tsx:10`; `src/data/experience.ts:5-8`; `src/data/portfolio.json:10-11` | Sammy to reconcile: add the current role, give both strands equal weight in the summary, and add a governance skills block. | M |
| 6 | ☐ | P1 | Portfolio credibility | Three projects link to `https://example.com`. The Liga entry's overview describes "Ledgerly". The governance metrics are unconfirmed. | `src/data/portfolio.json:116`, `:156`, `:173`, `:207` | Remove or replace the placeholder links and fix the name mismatch. Sammy to confirm every figure. | S |
| 7 | ☐ | P1 | Blog staleness | All three posts are dated 2023-08-20 (Re:Connect mentions 2025). The "UK job market" post is about frontend performance. Two cover images are duplicates. The blog intro doesn't sell expertise. | `content/blog/*.md`; `src/app/blog/page.tsx:27-35` | Correct the dates and titles and rewrite the blog header. The weekly digest will fix freshness. | S |
| 8 | ◐ | P1 | Accessibility / motion | There is no `prefers-reduced-motion` handling anywhere. The home page has about 30 scroll transforms and a 300vh hijacked scroll. | `src/app/(main)/page.tsx:17-70`, `:105` | `MotionConfig reducedMotion="user"` plus a static fallback. | M |
| 9 | ☑ | P1 | Home page bugs | The "football" link's `href` is a Tailwind class string. There are multiple `<h1>`s. "Lets Connect" is missing an apostrophe. The alt text is the generic "Hero Image". `Link` is imported from `next/dist/client/link`. | `src/app/(main)/page.tsx:13`, `:207`, `:214`, `:280`, `:399` | Fix each one. | S |
| 10 | ☐ | P1 | Performance / mobile | The home, CV and nav are all `"use client"`, so the static CV ships as a client bundle. The horizontal track layout is probably cramped on small screens (not confirmed visually). | `src/app/cv/page.tsx:1`; `src/app/(main)/page.tsx:110-115`, `:316-322` | Make the CV a server component. Test the home page at 375px. | M |
| 11 | ◐ | P1 | Senior signals | The projects list tools but not decisions or trade-offs. There are no inspectable governance artefacts. Leadership claims don't give team sizes. The self-rated skill percentage bars read as junior. | `src/components/cv/Skills.tsx:15-35`; `src/data/portfolio.json:13-17`; `src/data/experience.ts:9-13` | Replace the bars with years or evidence. Add trade-off notes and a redacted artefact for each governance item. | M |
| 12 | ☐ | P2 | Typos / copy | "developmentof"; inconsistent date formats and casing; "SAMUEL KORI" on the CV vs "SAMMY KORI" on the site. | `src/data/experience.ts:9`, `:19`, `:43`; `src/components/cv/NameLinks.tsx:9` | Proofread and standardise. | S |
| 13 | ☐ | P2 | Location / right to work | The UK is never stated. There is no city or availability line. | `src/app/(main)/page.tsx:342-344` | Add a location and availability line to the hero and CV (Sammy decides what to disclose). | S |
| 14 | ☐ | P2 | Alt text / assets / contrast | Alt text repeats headings. There are unused images (`qodehub.png`, `iipgh.jpeg`) and duplicate covers. `text-orange-600` on `bg-orange-100` is about 3.3:1 contrast for small text. | `src/app/blog/[id]/page.tsx:110`; `src/components/blog/BlogPostCard.tsx:28` | Use `orange-700` or darker for small text, empty alt for decorative images, and delete unused assets. | S |
| 15 | ☐ | P2 | Blog comments | The comment form's server action wasn't reviewed. It needs spam protection and rate limiting before regular posts start. | `src/components/blog/CommentForm.tsx`; `src/app/blog/actions.ts` | Verify it or hide it. Add a honeypot and rate limiting. | M |

## Content Sammy needs to supply

- [ ] A working contact email (optionally a booking link)
- [ ] A downloadable PDF CV, and a current CV entry for Earthstorm Media (title, dates, scope)
- [ ] UK location, work rights and availability, to the extent Sammy is happy to publish them
- [ ] Confirmation of the governance outcomes (14% selection-rate gap, 3 weeks → 5 days, 12 features, 60+ staff) and which client names may be shown
- [ ] Real links for the three `example.com` projects, or a decision to remove them; whether the project is "Ledgerly" or "Liga"
- [ ] Governance credentials, training, talks or publications
- [ ] Team sizes, user numbers and scale for the leadership and fullstack claims
- [ ] Correct dates for the three existing posts, and the intended title for "Navigating the UK Job Market"
- [ ] A headshot or a decision on the hero image, and a 1200×630 social-preview image
