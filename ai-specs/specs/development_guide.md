# Development Guide — miguelamejias.github.io

This guide describes how to run, edit, and deploy Miguel Ángel Mejía's portfolio website locally and on GitHub Pages.

## 1. Architecture Overview

The project uses a **Zero-Build Static Architecture**:
- Pure HTML5 pages in the root directory (`index.html`, `cv.html`, `projects.html`, `blog.html`, `post.html`, `contact.html`).
- Tailwind CSS loaded via CDN with unified theme tokens ("The Master Blueprint").
- Shared navigation and footer injected via `components.js`.
- Client-Side Rendered (CSR) Markdown blog powered by `posts/index.json` and `post.html`.

## 2. Running Locally

Because `blog.html` and `post.html` use `fetch()` to load `posts/index.json` and `.md` files, you must serve the directory over HTTP rather than opening HTML files directly via `file://`.

### Option A: Python HTTP Server (Recommended)
```bash
python -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

### Option B: Node.js `npx serve`
```bash
npx serve . -l 8000
```

## 3. Adding a New Blog Post

1. Create a new `.md` file inside `posts/` (e.g., `posts/my-new-article.md`).
2. Add the required YAML Frontmatter at the top of the file:
   ```markdown
   ---
   title: "Your Article Title"
   description: "Executive summary of the article."
   cover_image: "assets/images/blog/cover.jpg"
   date: "2026-04-15"
   category: "STRATEGY"
   ref_id: "090"
   featured: false
   ---
   ```
3. Add the corresponding entry to `posts/index.json`.

## 4. Deployment

The repository is hosted on **GitHub Pages** from the `main` branch:
```bash
git add .
git commit -m "feat: description of changes"
git push origin main
```
Changes go live automatically at `https://miguelamejias.github.io`.
