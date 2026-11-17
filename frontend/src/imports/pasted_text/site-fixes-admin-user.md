Five site-wide fixes, then separate fixes for the Admin portal and the User
portal. Treat these as distinct categories — do not blend them together in
your report.

═══════════════════════════════════════
SITE-WIDE FIXES
═══════════════════════════════════════

1. REPLACE ALL FAKE/DEMO NUMBERS WITH HONEST PLACEHOLDER STATES
   This is a frontend-only prototype with no backend, so no number can be
   genuinely "live." Do not invent new fake numbers to replace the old ones.
   Instead:
   - Every stat (catalog size, reader count, partner count, country count,
     dashboard metrics, admin KPIs) should render as a clearly-designed
     empty/placeholder state — e.g. "—" or "Awaiting live data" styled
     consistently with the editorial design language already established.
   - Add one clear visual pattern for "this will populate once connected to
     a live backend" and use it everywhere a number currently appears.
   - The sample catalog (book/journal listings) can stay as illustrative
     content for browsing/reading flows, since that's needed to demo the
     UI — but any aggregate count derived from it should not be a fabricated
     round number, it should reflect the actual sample dataset size or be
     a placeholder too.
   - Beside the login form, replace the static pull-quote with a rotating
     quote (cycle every 5 seconds, smooth Framer Motion cross-fade) pulled
     from a small array of real catalog excerpts — this is a nice detail,
     implement it, but the quotes themselves must come from actual sample
     catalog content, not invented separately.

2. FOOTER — PUBLIC PAGES ONLY
   Remove the footer entirely from all authenticated/app-shell pages —
   Dashboard, Reader, Account Settings, Subscription, and everything under
   Admin. Footer should only appear on public marketing pages: Home, Browse,
   Content Detail (if accessible pre-login), About, Contact, Help, Privacy,
   Terms, and the 403/404/500 error pages.

3. CAPTCHA — GENERATE AT RUNTIME, FULL CHARACTER SET
   Remove any fixed/hardcoded captcha string from the source. The challenge
   string must be generated fresh each time the captcha step is shown or
   refreshed, using a proper random generator (crypto.getRandomValues, not
   Math.random), drawing from: uppercase A-Z, lowercase a-z, digits 0-9, and
   a small safe symbol set (e.g. @ # % &) — 6-8 characters, rendered with
   your existing distortion/noise/rotation treatment. Confirm in your report
   that no fixed captcha answer exists anywhere in the codebase as a string
   literal, and that a fresh value is generated on both initial load and on
   refresh/retry.

4. LOGO — REPLACE THE WORDMARK TREATMENT
   The plain wordmark still needs more identity. Design an actual logotype,
   not just the word set in the brand serif: consider a custom ligature or
   modified letterform on the "Q" specifically (an extended tail, a cut
   serif, or an integrated small mark within the letter itself — think how
   real publishing houses/mastheads treat their nameplate, e.g. a custom
   drop-cap treatment), rendered as inline SVG/CSS so it stays crisp at all
   sizes. It must work in a single color (for use on dark navy backgrounds)
   and must NOT be an icon-in-a-container of any shape.
   Also: elevate transitions site-wide — smooth Framer Motion page
   transitions between routes (fade + slight vertical offset, ~200-300ms),
   staggered reveal on scroll for card/list content, and a subtle shared-
   element transition when opening a Content Detail page from its
   catalog card.

5. SEPARATE HEADER/FOOTER PER PORTAL
   Admin and User portals currently share the same nav/footer component set.
   Split them: build a distinct AdminShell (sidebar-based, see Admin fixes
   below) and a distinct UserShell (current top-nav pattern is fine for
   User). Do not share nav links between the two — Admin's navigation should
   never show User-facing links like Browse/Subscription-as-a-reader, and
   User's navigation should never show Admin links.

═══════════════════════════════════════
ADMIN PORTAL FIXES
═══════════════════════════════════════

1. Apply the same placeholder-state rule from Site-Wide Fix #1 to every
   admin number/chart/KPI. No fabricated stats anywhere in Admin.

2. (Same as above — covered by #1, don't duplicate the fix.)

3. EXPAND ADMIN FUNCTIONALITY — this is the core gap. Build out:
   - User Management: full CRUD (create, view/search, edit role, suspend/
     delete) with a real table (sort, filter, pagination-ready structure).
   - Content Management: full CRUD on catalog items (add/edit/remove books/
     journals, set access tier, upload cover metadata fields).
   - Subscription Plans: admin can view all plan tiers, see (placeholder)
     subscriber counts per plan, and edit plan details (name, price, tier
     features).
   - Logs: security/access log (already exists) PLUS an admin activity log
     (who changed what, when) — both as real, filterable tables.
   - Keep these as genuinely separate pages/sections, not tabs bolted onto
     one dashboard.

4. REBUILD THE ADMIN SHELL — it currently looks like the User portal with
   extra tables. Build a proper admin information architecture:
   - Persistent left sidebar navigation (Dashboard, Users, Content,
     Subscriptions, Logs, Settings) — not a top navbar.
   - Denser, data-first layout appropriate for an operations tool: tables
     as the primary content type, not cards.
   - A distinct visual register from the User portal — still using the
     same design system (typography, color tokens) but reading clearly as
     "operations software," not "reader-facing product."

5. CURRENCY — convert every price/amount shown anywhere in Admin (and
   Subscription plans site-wide, since users see pricing too) from EUR to
   INR. Use the ₹ symbol and Indian digit grouping (e.g. ₹1,49,900 not
   ₹149,900). Apply consistently across every page that shows a price.

6. SIMPLIFY THE ADMIN FLOW AND FINISH INCOMPLETE PAGES
   Audit every