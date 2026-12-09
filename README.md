# More & Other website

The files for www.moreandother.com. Vercel publishes this folder automatically every time something changes here, usually within a minute.

## The one setting you may need to change

The contact form and the Other Matters sign-up send to Formspree. The address of the Formspree form is in `site.js`, near the middle, on the line that starts:

    const FORM_ENDPOINT=

Replace `https://formspree.io/f/YOUR_FORM_ID` with the address Formspree gives you, keeping the quote marks. Save (GitHub calls it "Commit changes") and the site updates by itself.

## Other notes

- `vercel.json` holds the redirects from the old page addresses and a few security settings.
- The legal pages are drafts for a solicitor to check.
- When the company number arrives, it goes in the footer and the terms page.
