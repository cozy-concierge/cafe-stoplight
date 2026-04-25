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

### Timeline

**Phase 1: Site Setup (5 min)**
1. Deploy site to host (Neocities, Netlify, etc)
2. Test `rss.xml` loads at `your-site.com/rss.xml`

**Phase 2: Patreon Account (10 min)**
1. Wait for client to set up Patreon account
2. Get creator dashboard access

**Phase 3: Zapier Setup (10 min)**
1. Create free Zapier account
2. Create new Zap
3. Trigger: **RSS by Zapier** → "New Item in Feed"
4. Action: **Patreon** → "Create Post"
5. Test the connection
6. Turn Zap on

**Phase 4: Testing (5 min)**
1. Add a test post to `posts/`
2. Run `node generate-rss.js`
3. Deploy site
4. Verify Patreon receives post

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