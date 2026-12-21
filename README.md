# Data4Life Rebrand — Case Study

An independent case study demonstrating a rebranded Data4Life website using Next.js and Sanity CMS.

The demo explores how a marketing team can manage website content, update shared product information, preview changes and manage redirects without requiring a developer for everyday content updates.

> This is an independent demonstration for evaluation purposes, not an official Data4Life website. Any invented content is sample content for this exercise.

## 1. Try the Live Demo

You can explore the website and Sanity Studio directly using the links below. No local installation is required.

- **Live Website:** https://data4life-rebrand-demo.vercel.app
- **Sanity Studio:** https://data4life-rebrand-demo.vercel.app/studio
- **GitHub Repository:** https://github.com/anikmalik30/data4life-rebrand-demo

### Pages to Explore

The demonstration includes four pages:

| Page | URL |
|---|---|
| Homepage | `/en` |
| Nova Collect | `/en/solutions/nova-collect` |
| About Us | `/en/about` |
| Careers / Jobs | `/en/careers` |

### Open Sanity Studio

1. Open the Sanity Studio link above.
2. Sign in using the email address invited to the project.
3. Explore the page documents, products, redirects and Site Settings.
4. Open the Nova Collect product document to inspect its centrally managed content.

Studio access is provided separately through Sanity project invitations.

### Try Presentation Tool and Visual Editing

The website is connected to Sanity's Presentation Tool and Visual Editing.

1. Open Sanity Studio.
2. Navigate to **Presentation** in the Studio sidebar.
3. Select a page from the available website routes.
4. Use the preview to see the website alongside the Studio.
5. Select editable content on the preview to locate its corresponding Sanity content.
6. Make a change in the draft content and check how it appears in the preview before publishing.

The preview uses draft content, allowing editors to review changes without immediately publishing them to the live website.

### Try the Product Rebrand

The Nova Collect product is stored as a separate Sanity document and referenced by other content.

1. Open **Products** in Studio.
2. Open the Nova Collect document.
3. Change its name temporarily.
4. Save and publish the change.
5. Check the pages and components that reference the product.

This demonstrates how shared product data can be maintained centrally instead of duplicating the product name across multiple pages.

Please restore the original Nova Collect name after testing.

### Test URL Redirects

The following previous URLs redirect to the updated website structure:

| Previous URL | Destination |
|---|---|
| `/en/our-solutions/d4l-collect/` | `/en/solutions/nova-collect` |
| `/en/about-us/` | `/en/about` |
| `/en/jobs/` | `/en/careers` |

Redirects are managed through documents in Sanity Studio.

## 2. What's Included

### Reusable Page Sections

All four pages are built using reusable Sanity content sections:

- Hero section
- Text and image section
- Statistics section with sources
- Product cards section
- Call-to-action section

Editors can add, remove and rearrange these sections when creating or updating pages.

### Central Brand Settings

A single Site Settings document manages:

- Company name
- Short company description
- Main brand colour
- Logo and alternative text
- Header navigation and CTA
- Footer description and navigation

### Shared Product Content

Product information is maintained in a central Sanity document.

Pages and product cards reference that document, helping keep the product name, description and other shared information consistent.

### Redirect Management

Redirect documents contain the previous URL, destination URL and permanent redirect setting.

The current implementation uses managed redirect records. When a slug changes, the corresponding redirect should also be created or updated.

## 3. Technology Used

- Next.js
- React
- TypeScript
- Tailwind CSS
- Sanity CMS
- Sanity Presentation Tool
- Sanity Visual Editing
- Vercel

## 4. Suggested Launch Workflow

For a real website launch, I would use the following process:

1. Prepare the product rename, updated page content, brand settings and redirects as drafts.
2. Review all changes through the Presentation Tool.
3. Check page content, navigation, metadata and old URL redirects.
4. Coordinate publication of the related content and settings.
5. Verify the live website after publication.

For coordinated publishing across multiple documents, Sanity Content Releases could be considered depending on the project's plan and requirements. Otherwise, a controlled publishing checklist and agreed release window would be suitable.

The demonstration includes draft preview functionality, but does not implement a complete production release-management workflow.

## 5. Running Locally (Optional)

Local setup is only necessary if you want to explore or modify the source code.

### Requirements

- Node.js compatible with the project
- npm
- Access to the Sanity project

### Installation

```bash
git clone https://github.com/anikmalik30/data4life-rebrand-demo
cd data4life-rebrand-demo
npm install
```

Create a `.env.local` file in the project root with the required Sanity configuration:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=YOUR_PROJECT_ID
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=YOUR_API_VERSION
```

Add any additional private credentials required by the preview configuration. Never commit private tokens to GitHub.

Start the development server:

```bash
npm run dev
```

Open:

- Website: `http://localhost:3000/en`
- Sanity Studio: `http://localhost:3000/studio`

### Build Verification

```bash
npx tsc --noEmit
npm run build
```

## 6. What I Would Improve Next

With more time, I would focus on:

- Completing translated content and locale-specific URL handling.
- Automating redirect creation or validation when slugs change.
- Adding automated tests for page rendering and redirects.
- Improving content validation and accessibility.
- Establishing dedicated staging and production environments.
- Adding content auditing to identify any remaining references to the old product name.

---

**Thank you for taking the time to review this case study.**