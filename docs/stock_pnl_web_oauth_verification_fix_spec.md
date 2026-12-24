# Stock-Pnl-Web — Google OAuth Verification Remediation Specification

## 1. Objective

Resolve all four Google OAuth brand verification failures for `CTJ425/stock-pnl-web` (`https://stockpnl.ctj425.com/`). After these codebase updates and manual domain verification complete, the application must comply with [Manage OAuth App Branding](https://support.google.com/cloud/answer/15549049?hl=en) and [Verification requirements](https://support.google.com/cloud/answer/13464321?hl=en).

## 2. Failure Summary and Ownership

| ID | Google Verification Error | Target | Owner |
| :--- | :--- | :--- | :--- |
| **FIX-01** | Homepage URL `https://stockpnl.ctj425.com/` is not registered to the developer | Google Search Console + DNS (`ctj425.com`) | **Manual (User)** |
| **FIX-02** | Privacy policy at `https://stockpnl.ctj425.com/privacy` has insufficient content | Frontend route `/privacy` | **AI Coding Agent** |
| **FIX-03** | Homepage `https://stockpnl.ctj425.com/` requires login to view | Frontend root route `/` | **AI Coding Agent** |
| **FIX-04** | OAuth app name `Stock-Pnl-Web` does not match the name displayed on the homepage | `index.html`, homepage header/hero, `/privacy` | **AI Coding Agent** |

## 3. Codebase Requirements (AI Coding Agent Scope)

### REQ-01: Make the Homepage Publicly Accessible Without Login (Resolves FIX-03)

Per [Manage OAuth App Branding](https://support.google.com/cloud/answer/15549049?hl=en), the homepage must describe the application's functionality to unauthenticated visitors and cannot be only a login page.

1. **Unauthenticated Root View (`/`)**:
   - Do not redirect unauthenticated visitors from `/` to `/login` or block the page behind an auth-only wall.
   - When no active Supabase session exists, render a public landing page at `/` that includes:
     - **Brand Header**: Visible app icon (`favicon.svg` / `BrandMark`) and exact app name `Stock-Pnl-Web`.
     - **Hero Section**: Clear explanation of what `Stock-Pnl-Web` does (Taiwan stock P&L tracking, realized and unrealized gain/loss calculation, holdings overview, and AI-assisted stock analysis).
     - **Feature Summary**: 3 to 4 concise feature cards describing core capabilities visible without signing in.
     - **Primary Call-to-Action**: A Google Sign-In button that follows Google branding guidelines ([Verification requirements](https://support.google.com/cloud/answer/13464321?hl=en)) to enter the authenticated dashboard.
     - **Public Footer**: Direct, visible `<a href="/privacy">` link to `https://stockpnl.ctj425.com/privacy` and contact email `zrchen0425@gmail.com`.
2. **Authenticated Root View (`/`)**:
   - When an active Supabase session exists, render the existing main portfolio dashboard as normal.
   - Keep a visible footer or navigation link to `/privacy` accessible in both authenticated and unauthenticated states.
3. **Static HTML Metadata (`index.html`)**:
   - Set `<title>` to `Stock-Pnl-Web — 台股損益追蹤與分析` (starting with the exact app name `Stock-Pnl-Web`).
   - Add a descriptive `<meta name="description" ...>` tag summarizing the app so crawlers inspecting raw HTML see accurate app metadata.

### REQ-02: Align Visible App Name Across All Public Pages (Resolves FIX-04)

Per [Manage OAuth App Branding](https://support.google.com/cloud/answer/15549049?hl=en), the homepage must accurately represent and identify the exact application name configured on the OAuth consent screen.

1. **Standardize Name String**:
   - Display the exact string **`Stock-Pnl-Web`** (matching the OAuth Consent Screen configuration) in all four locations:
     - `index.html` `<title>`
     - Public homepage navbar / brand logo text
     - Public homepage main `<h1>` heading (may include a secondary Traditional Chinese subtitle, such as `台股損益追蹤與 AI 分析看板`)
     - Privacy policy page title and body (`/privacy`)
2. **Alternative Decision Point**:
   - If the user prefers a different display name, update both the Google Cloud Console Branding page and all four locations above to the exact same string.

### REQ-03: Build a Compliant Public Privacy Policy Page at `/privacy` (Resolves FIX-02)

Per [Manage OAuth App Branding](https://support.google.com/cloud/answer/15549049?hl=en), the privacy policy must be hosted within the homepage domain, linked from the homepage, and clearly disclose how the app accesses, uses, stores, and shares Google user data.

1. **Routing and Public Access**:
   - Serve the page at exact URL `https://stockpnl.ctj425.com/privacy`.
   - Ensure `/privacy` loads without authentication (`HTTP 200`).
   - Verify SPA fallback routing on Cloudflare Pages (e.g., `public/_redirects` or router configuration) so direct navigation or hard refresh to `/privacy` does not return `404`.
2. **Required Content Sections**:
   - Write clear Traditional Chinese content with clear English section headings (or a concise English summary) so Google reviewers can verify compliance unambiguously.
   - Include all sections below:
     1. **Application Identity & Scope**: State that this Privacy Policy applies to `Stock-Pnl-Web` (`https://stockpnl.ctj425.com/`).
     2. **Data Collected**:
        - **Google Account Information (via Google OAuth / Supabase Auth)**: Email address, display name, profile picture URL, and Google user identifier (`openid`, `email`, `profile`).
        - **User-Entered Financial Records**: Taiwan stock trade logs, holdings, cost basis, and watchlist entries entered by the user inside the app.
     3. **How Data Is Used**:
        - Authenticate users and maintain login sessions.
        - Associate and isolate portfolio and P&L records per user account.
        - Provide portfolio P&L calculations and AI-assisted stock analysis requested by the user.
     4. **Data Storage, Security, and Third-Party Services**:
        - Data is stored in Supabase with per-user access controls (Row Level Security) so users access only their own records.
        - `Stock-Pnl-Web` does not sell, rent, or share Google user data with third parties for advertising or marketing.
        - Data is processed only by infrastructure providers required to operate the service (such as Supabase for authentication/database hosting and Cloudflare Pages for web hosting).
     5. **Google API Services User Data Policy (Limited Use Disclosure)**:
        - Explicitly state that `Stock-Pnl-Web`'s use of information received from Google APIs adheres to the Google API Services User Data Policy, including the Limited Use requirements ([Verification requirements](https://support.google.com/cloud/answer/13464321?hl=en)).
     6. **Data Retention and Deletion**:
        - Explain that account data and portfolio records are retained while the account is active.
        - State how users can revoke Google OAuth access from their Google Account permissions page and request complete deletion of their account and stored records by emailing `zrchen0425@gmail.com`.
     7. **Contact Information and Effective Date**:
        - Display developer contact email `zrchen0425@gmail.com` and the last-updated date (`2026-11-27`).
        - Include a direct link back to the homepage (`https://stockpnl.ctj425.com/`).

### REQ-04: Codebase Discovery Constraints for the Agent

- Inspect the existing router setup (`src/App.tsx`, `src/main.tsx`, or React Router / custom routing) and auth guard components before editing.
- Preserve existing authenticated dashboard features, Supabase auth flows, and visual design tokens (`#ffffff`, `#16191d`, `#c42f2b`, or existing theme variables).
- Do not hardcode secrets, API keys, or environment variables into the landing page or privacy policy page.

## 4. Manual Infrastructure Actions (User Scope — Resolves FIX-01)

The AI coding agent cannot complete domain ownership verification in Google Search Console. Perform these steps manually:

1. **Verify Domain Ownership in Google Search Console**:
   - Sign in to Google Search Console using **`zrchen0425@gmail.com`** (the same Google account that is a Project Owner or Project Editor on the GCP OAuth project, per [Unverified apps](https://support.google.com/cloud/answer/7454865?hl=en)).
   - Add a **Domain property** for `ctj425.com` (recommended, as it covers `stockpnl.ctj425.com` and other subdomains).
   - Add the provided `TXT` record to the DNS zone for `ctj425.com` (for example, in Cloudflare DNS) and complete verification.
2. **Deploy Codebase Updates**:
   - Deploy the AI agent's changes (REQ-01 through REQ-03) to `https://stockpnl.ctj425.com/`.
3. **Wait 24 Hours and Resubmit**:
   - Wait **24 hours** after Search Console domain verification succeeds so Google's OAuth systems update ownership status.
   - Open Google Cloud Console → **Google Auth Platform** → **Verification Center**, confirm the homepage URL (`https://stockpnl.ctj425.com/`), privacy policy URL (`https://stockpnl.ctj425.com/privacy`), and app name (`Stock-Pnl-Web`) match, and resubmit for verification.

## 5. Acceptance Criteria

The AI coding agent must verify all items below before finishing:

1. **Public Homepage Check**:
   - Open `/` in an unauthenticated browser session (no Supabase token).
   - Confirm the page renders product overview content and does not redirect to a login-only gate.
   - Confirm the exact string `Stock-Pnl-Web` appears visibly in the header, hero `<h1>`, and `<title>`.
   - Confirm a clickable link to `/privacy` is visible on `/`.
2. **Public Privacy Policy Check**:
   - Open `/privacy` directly in an unauthenticated browser session and hard-refresh the page.
   - Confirm `HTTP 200` and no login wall.
   - Confirm all 7 required privacy policy sections (including Limited Use disclosure and `zrchen0425@gmail.com`) render cleanly.
3. **Authenticated Flow Regression Check**:
   - Confirm existing Google Sign-In flow and authenticated dashboard functionality remain unbroken.
4. **Build Verification**:
   - Run the project build (`npm run build`) and confirm zero TypeScript or Vite bundling errors.
