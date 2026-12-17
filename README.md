# SkillScenario

Static SkillScenario marketing site and cybersecurity-awareness training MVP, built with HTML, CSS, and browser JavaScript for GitHub Pages.

## Publish on GitHub Pages

In the repository settings, enable **Pages** and deploy from the `main` branch, repository root. No build step, backend, database, or runtime dependency is required.

## Connect Stripe Checkout

1. Create a one-time $299 Stripe Payment Link for the cybersecurity starter package.
2. Set its post-payment redirect URL to `https://skillscenario.github.io/success.html` (or the final custom-domain URL).
3. In `site-config.js`, set `stripePaymentLink` to the Payment Link URL.
4. Publish the change and complete a Stripe test-mode checkout before sharing the purchase button.

The Payment Link is public by design. Do not put Stripe secret keys in this repository. Stripe processes payment and can redirect to the static success page, but this site cannot verify a payment, issue a unique license, or prevent an unpaid visitor from opening that page. The downloadable company license is a customer-generated record; retain the Stripe receipt as proof of purchase. For stronger license enforcement or payment verification, a trusted backend would be required.

## Training behavior and limits

- The 30 scenario package is grouped into six learning paths (8, 5, 5, 4, 4, and 4 scenarios).
- Scenario answers, completion, points, and assessment results are saved in the current browser's `localStorage`; they are not sent to SkillScenario.
- The final assessment contains 15 questions. Passing requires 12 correct answers (80%).
- Certificates can be downloaded as HTML or printed/saved as PDF.
- Each employee uses the same public training page independently. There is no company dashboard, cross-device sync, learner roster, or central results reporting in this backend-free MVP.
- The training page also includes three interactive simulations: investigating a fictional email inbox, responding to an impersonating IT technician, and inspecting a look-alike website. Their scores and progress are stored separately in `localStorage` under `skillscenario-immersive-demos-v1`; they do not change the original 30-scenario completion count.
- Simulated sites use fictional `.example` addresses. The website exercise accepts only the displayed demo credentials, clears them on submit, and never sends or stores them.

The training is educational and does not replace company-specific policies, legal advice, or a formal security program.
