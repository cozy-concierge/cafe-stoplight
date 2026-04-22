const fs = require('fs');
const path = require('path');

const POSTS_DIR = path.join(__dirname, 'posts');
const SITE_URL = 'https://your-site.com';

function getPosts() {
  if (!fs.existsSync(POSTS_DIR)) {
    return [];
  }
  
  const files = fs.readdirSync(POSTS_DIR).filter(f => f.endsWith('.md'));
  
  return files.map(filename => {
    const content = fs.readFileSync(path.join(POSTS_DIR, filename), 'utf-8');
    const slug = filename.replace('.md', '');
    
    const titleMatch = content.match(/title:\s*(.+)/);
    const imageMatch = content.match(/^image:\s*(.+)$/m);
    const dateMatch = slug.match(/^(\d{4}-\d{2}-\d{2})/);
    
    const title = titleMatch ? titleMatch[1].trim() : slug;
    const image = imageMatch ? imageMatch[1].trim() : null;
    const hasImage = image && image.length > 0;
    const date = dateMatch ? new Date(dateMatch[1]) : new Date();
    
    const body = content.replace(/^---[\s\S]*?---\n*/, '').trim();
    
    return {
      title,
      slug,
      date: date.toISOString(),
      body,
      image: hasImage ? image : null
    };
  }).sort((a, b) => new Date(b.date) - new Date(a.date));
}

function generateRSS(posts) {
  const items = posts.map(post => {
    const description = post.body + (post.image && post.image.trim() ? `<p><img src="${SITE_URL}/${post.image}" /></p>` : '');
    
    return `    <item>
      <title>${post.title}</title>
      <link>${SITE_URL}/posts/${post.slug}</link>
      <guid>${SITE_URL}/posts/${post.slug}</guid>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <description><![CDATA[${description}]]></description>
    </item>`;
  }).join('\n');

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>cafe stoplight</title>
    <link>${SITE_URL}</link>
    <description>Comic imprint updates</description>
${items}
  </channel>
</rss>`;

  fs.writeFileSync(path.join(__dirname, 'rss.xml'), rss);
  console.log(`Generated rss.xml with ${posts.length} posts`);
}

const posts = getPosts();
generateRSS(posts);