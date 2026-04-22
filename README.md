# cafe stoplight

Placeholder website for comic artist.

## Development

Open `index.html` in a browser.

## Background Images

Put images in `backgrounds/`. The site randomly selects one on each page load.

## Gallery

Put artwork in `images/`. Update `script.js` to list your filenames:

```javascript
const images = [
  'artwork1.jpg',
  'artwork2.jpg',
  // ...
];
```

## RSS + Patreon Automation

### How it works

1. **Create posts** - Drop markdown files in `posts/`
2. **Generate RSS** - Run `node generate-rss.js`
3. **Deploy** - Upload to your host (Neocities, etc)
4. **Zapier** - Connect RSS feed to Patreon

### Adding a post

Create `posts/2025-01-15-my-post.md`:

```markdown
---
title: My New Post
image: images/post1.jpg
---
Your content here...
```

### Generate RSS

```bash
node generate-rss.js
```

This creates `rss.xml` in the site root.

### Zapier setup

1. Create Zap: **RSS by Zapier** (New Item in Feed) → **Patreon** (Create Post)
2. Feed URL: `your-site.com/rss.xml`
3. Test, then turn on