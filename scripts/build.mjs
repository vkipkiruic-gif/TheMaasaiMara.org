import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const dist = path.join(root, 'dist');
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(path.join(dist, 'content'), { recursive: true });

// Copy public src/index.html
fs.copyFileSync(path.join(root, 'src', 'index.html'), path.join(dist, 'index.html'));

// Copy admin/ if present
const adminDir = path.join(root, 'admin');
if (fs.existsSync(adminDir)) {
  fs.cpSync(adminDir, path.join(dist, 'admin'), { recursive: true });
}

// Copy images/uploads if present
const uploadsDir = path.join(root, 'images', 'uploads');
if (fs.existsSync(uploadsDir)) {
  fs.cpSync(uploadsDir, path.join(dist, 'images', 'uploads'), { recursive: true });
}

// Validate & copy content/visual-overrides.json
const overridesPath = path.join(root, 'content', 'visual-overrides.json');
if (fs.existsSync(overridesPath)) {
  const parsed = JSON.parse(fs.readFileSync(overridesPath, 'utf8'));
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Invalid content/visual-overrides.json');
  }
  fs.writeFileSync(path.join(dist, 'content', 'visual-overrides.json'), JSON.stringify(parsed, null, 2));
}

// Build posts manifest from content/posts/*.md
const postsDir = path.join(root, 'content', 'posts');
const posts = [];
if (fs.existsSync(postsDir)) {
  for (const file of fs.readdirSync(postsDir).sort()) {
    if (!file.endsWith('.md')) continue;
    const raw = fs.readFileSync(path.join(postsDir, file), 'utf8');
    const match = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
    const titleMatch = match && match[1].match(/title:\s*(.+)/);
    const dateMatch = match && match[1].match(/date:\s*(.+)/);
    const sectionMatch = match && match[1].match(/section:\s*(.+)/);
    posts.push({
      slug: file.replace(/\.md$/, ''),
      title: titleMatch ? titleMatch[1].trim().replace(/^["']|["']$/g, '') : file,
      date: dateMatch ? dateMatch[1].trim() : '',
      section: sectionMatch ? sectionMatch[1].trim() : 'wonders',
      body: match ? match[2].trim() : raw.trim()
    });
  }
}
fs.writeFileSync(path.join(dist, 'content', 'posts.json'), JSON.stringify(posts, null, 2));
console.log(`Built dist/ with ${posts.length} posts.`);
