# photo-portfolio

A clean, lightweight, free-to-host portfolio landing page for photographers who host their galleries on Adobe Lightroom (or similar cloud services) and want a simple, self-branded front door for their work.

## How It Works

Instead of paying for website builders, this template uses **GitHub Pages** to host a fast landing page for free. Visitors browse your album cover thumbnails on your site (or custom domain) and click through directly to your shared Adobe Lightroom album pages.

## Recommended Image Sizes

To keep your site fast to load and sharp on modern screens while protecting your print-resolution originals:

- **Banner Image (`images/banner.jpg`):** JPEG, `2200px` wide (renders sharply up to the `1100px` desktop layout width on Retina/HiDPI displays).
- **Gallery Cover Thumbnails (`images/`):** JPEG, sized to fit within an `800 × 800px` box.
- **Adobe Lightroom Album Images:** JPEG, max `2048px` wide (sharp for full-screen viewing without giving away print-resolution files).

## Quick Setup Guide (No Coding Experience Needed)

> [!IMPORTANT]
> Copying this template includes the author's original photographs, artist statement, and personal details as a live example. These are **not** covered by the MIT License—you must delete and replace them with your own content before publishing your site.

### 1. Make Your Own Copy (Use This Template)

1. Create a free account at [GitHub](https://github.com) if you don't already have one.
2. At the top of this repository page, click the green **Use this template** button and select **Create a new repository**.
3. Give your new repository a name (for example, `my-photo-portfolio`), keep it set to **Public** (required for free GitHub Pages hosting), and click **Create repository**.

*(Using **Use this template** gives you a clean, independent copy of the site without linking back to this repository's history.)*

### 2. Replace With Your Own Photos & Text

You can edit files directly on GitHub (open any file and click the **pencil icon**) or on your computer using [GitHub Desktop](https://desktop.github.com):

- **Delete the `CNAME` File:** Delete the [CNAME](CNAME) file in the root folder—it stores the author's custom domain (`www.imagesabout.com`) and will cause a GitHub Pages conflict if left in your copy. (If you connect your own domain in Step 4, GitHub will create a new `CNAME` file for you automatically.)
- **Replace the Banner & Thumbnails (`images/`):** Open the `images/` folder, delete all existing photos, `banner.jpg`, and `images/COPYRIGHT`, then upload your own `banner.jpg` (`2200px` wide) and cover thumbnails (`800 × 800px`).
- **Update Your Name, Bio & Copyright ([index.html](index.html)):** Replace the page `<title>`, author name, portfolio title, banner image filename and `alt` text, artist statement, and the copyright notice in the `<footer>` with your own details.
- **Update Your Galleries ([gallery.json](gallery.json)):** Replace the sample entries with your own albums—updating each project's `title`, `thumbnail` path (matching the exact filenames in `images/`), and Adobe Lightroom share `url`.
- **Adjust Styling — Optional ([style.css](style.css)):** Edit colors, fonts, or spacing to match your personal brand.

#### Example `gallery.json` Format

```json
[
  {
    "title": "Project One Title",
    "thumbnail": "images/project-one-thumb.jpg",
    "url": "https://lightroom.adobe.com/shares/your-gallery-link-1"
  },
  {
    "title": "Project Two Title",
    "thumbnail": "images/project-two-thumb.jpg",
    "url": "https://lightroom.adobe.com/shares/your-gallery-link-2"
  }
]
```

> [!TIP]
> Make sure every gallery block except the very last one ends with a comma (`,`), and that each `thumbnail` filename matches the exact spelling and capitalization of the file you uploaded to `images/`. A missing or extra comma is the most common reason a JSON file stops loading.

### 3. Publish Your Site for Free (GitHub Pages)

1. In your new repository, click **Settings** (top menu) → **Pages** (left sidebar).
2. Under **Branch**, select `main`, leave the folder set to `/ (root)`, and click **Save**.
3. Wait 1–2 minutes and refresh the page—GitHub will display your live website link at the top of the screen.

### 4. Connect a Custom Domain (Optional)

1. On the same **Settings → Pages** screen, enter your domain (e.g. `www.yourdomain.com`) in the **Custom domain** box and click **Save**.
2. Log in to your domain registrar (such as 123 Reg, GoDaddy, or Namecheap) and update your DNS settings to point to GitHub Pages (see [GitHub's custom domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site) for the exact DNS records).
3. Once your domain connects, return to **Settings → Pages** and check **Enforce HTTPS**.

## License & Copyright

This repository uses a split licensing model: the **website code and structural template** are open-source under the MIT License, while **all artistic content, photography, and personal information** remain strictly copyrighted with all rights reserved.

### Website Code & Structure — MIT License

The source code and structural template are open-source and licensed under the [MIT License](LICENSE). This license applies **only** to:

- [index.html](index.html) — HTML layout and structural markup only
- [style.css](style.css) — CSS styling
- [script.js](script.js) — JavaScript gallery loader
- [gallery.json](gallery.json) — JSON data structure/schema only

You are welcome to copy, adapt, and use this code and structure to build your own self-branded portfolio website.

### Artistic Content & Personal Information — All Rights Reserved

All artistic content, media, and personal information in this repository and on the linked gallery pages are **© 2026 Brian Etherington. All Rights Reserved.** and are **explicitly excluded** from the MIT License. This includes:

- All photographs, the header banner (`images/banner.jpg`), and gallery cover thumbnails in the `images/` directory (see [images/COPYRIGHT](images/COPYRIGHT)).
- All photographs and media hosted on the linked Adobe Lightroom shared gallery pages.
- All written artistic content, including the artist statement, album titles, and project descriptions.
- All personal information, branding, credentials, and links (including `Brian Etherington ARPS`, `Images About`, `www.imagesabout.com`, and personal Adobe Lightroom URLs) contained in [index.html](index.html), [gallery.json](gallery.json), [CNAME](CNAME), or any other files in this repository.

You may **not** copy, download, reproduce, redistribute, publish, train AI/ML models on, or otherwise use any photographs, written content, branding, or personal information without explicit prior written permission. Using **Use this template** or forking this repository grants rights to the code and template structure only—you must remove and replace all copyrighted content and personal information with your own before publishing.
