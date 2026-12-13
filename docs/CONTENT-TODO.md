# Content to confirm before launch

Everything below is a placeholder on the live pages until the client sends the real value. Search the code for `TODO(client)` and `placeholder: true` to find each one.

## Company details (`src/content/company.ts`)

| Item | On the site now | Needed |
|---|---|---|
| Working hours | Sunday to Thursday, 8:00–17:00 | Confirm the real hours |
| Reply time on the contact page | "within one working day" | Confirm a time the team can keep |
| WhatsApp number | +966 59 668 0981 | Confirm which line answers WhatsApp |
| National Address certificate | Address taken from the profile | The certificate in the profile expired on 2026-10-13: confirm the address is still current |

## Projects (`src/content/projects.ts`)

- **Years** are placeholders (2024–2026), marked with an asterisk and the note "Placeholder value, to be replaced with confirmed data". Send the start and completion year for each project.
- **Al Zulfi, Sultan Food, Nawah Center:** scope lines come from the profile. Send the contract value range (if publishable), the duration and a client reference if the client allows it.
- **Photos:** the profile photos are low resolution (some only 720 px wide). Send the originals where they exist.
- **Cover images:** the cover (hero) image of each service and project, the Domo page photo and the About photo are generated illustrations (`public/images/site/hero-*.jpg`), not photos of the actual projects. The real project photos are in each gallery. Replace a cover with a real photo whenever a good one is available.

## About page

- **GM message:** the photo next to it is a generated site image standing in for a portrait. Send a portrait of the General Manager (or confirm that none is wanted).

## Quality & credentials page

The credential slots are intentionally empty ("added soon"). Send scans or numbers for:

- Contractor classification (MOMRAH / Etimad), with grade and field
- ISO 9001 / 14001 / 45001, if held
- Saudi Council of Engineers / chamber membership
- Approvals or vendor registrations with SEC, NWC, MODON or others

**Authority logos are not shown anywhere yet.** They will only go up next to a document that proves the relationship (a contract, a registration or an approval), so that the site never implies an endorsement it cannot show.

## Contact form (deployment)

Set these in the Vercel project (Settings → Environment Variables) before going live:

| Variable | Value |
|---|---|
| `RESEND_API_KEY` | API key from resend.com (the energy-arrow.com domain must be verified there) |
| `CONTACT_FROM` | e.g. `Energy Arrow Website <website@energy-arrow.com>` |
| `CONTACT_TO` | `info@energy-arrow.com` (default if unset) |

Without `RESEND_API_KEY` the enquiry is not sent: the server logs an error and the visitor sees the failure message with the email address to use instead.

**Recommended once deployed:** a Vercel Firewall rate-limit rule on POST requests to the contact page (for example 5 per minute per IP), on top of the form's honeypot and minimum fill time.
