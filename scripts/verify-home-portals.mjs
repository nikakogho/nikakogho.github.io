import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { glob } from 'glob';
import { createServer } from 'vite';

const vite = await createServer({
  appType: 'custom',
  configFile: false,
  optimizeDeps: { noDiscovery: true },
  server: { hmr: false, middlewareMode: true },
});

try {
  const { profileLinks, cvUrl } = await vite.ssrLoadModule('/src/data/profileLinks.ts');
  const { normalizeNoteName } = await vite.ssrLoadModule('/src/utils/markdownHelper.tsx');
  const { getAllBlogPosts } = await vite.ssrLoadModule('/src/utils/blogHelper.tsx');

  const nexusFiles = await glob('Nexus/**/*.md', { nodir: true });
  const nexusPaths = new Set(nexusFiles.map((file) => {
    const relativePath = file.replace(/^Nexus[\\/]/, '').replace(/\.md$/i, '');
    return normalizeNoteName(relativePath.replace(/\\/g, '/'));
  }));
  const blogSlugs = new Set(getAllBlogPosts().map((post) => post.slug));

  assert.deepEqual(
    profileLinks.map((profile) => profile.id),
    ['github', 'linkedin', 'email', 'youtube', 'x', 'lesswrong'],
    'Homepage profile links should remain complete and intentionally ordered',
  );
  assert.equal(new Set(profileLinks.map((profile) => profile.href)).size, profileLinks.length, 'Profile URLs should be unique');
  for (const profile of profileLinks) {
    const expectedProtocol = profile.id === 'email' ? /^mailto:/ : /^https:\/\//;
    assert.match(profile.href, expectedProtocol, `${profile.label} has an invalid destination`);
  }
  assert.match(cvUrl, /^https:\/\/drive\.google\.com\//, 'CV should use the configured Google Drive URL');

  // Verify every internal /nexus/notes/... and /blog/... link in HomePage, Interests, and AboutStudies resolves.
  for (const file of ['src/pages/HomePage.tsx', 'src/pages/Interests.tsx', 'src/pages/AboutStudies.tsx']) {
    const source = readFileSync(file, 'utf8');
    for (const match of source.matchAll(/['"]\/nexus\/notes\/([^'"#]+)(?:#[^'"]*)?['"]/g)) {
      const target = match[1];
      assert.ok(nexusPaths.has(target), `Broken Nexus link in ${file}: /nexus/notes/${target}`);
    }
    for (const match of source.matchAll(/['"]\/blog\/([^'"#]+)['"]/g)) {
      const slug = match[1];
      assert.ok(blogSlugs.has(slug), `Broken Blog link in ${file}: /blog/${slug}`);
    }
  }

  const homeSource = readFileSync('src/pages/HomePage.tsx', 'utf8');
  assert.doesNotMatch(homeSource, /AmbienceToggle|landingVariants|landing-backdrops|landing-weather/, 'Homepage should stay editorial rather than scene-driven');
  assert.match(homeSource, /AI alignment research/, 'Homepage should mention AI alignment research');
  assert.match(homeSource, /LASR Labs/, 'Homepage should mention LASR Labs affiliation');

  const appSource = readFileSync('src/App.tsx', 'utf8');
  assert.doesNotMatch(appSource, /SecretPage|\/secrets\//, 'Private /secrets route should not be exposed in production App.tsx');

  console.log('Homepage & internal-link verification passed.');
} finally {
  await vite.close();
}
