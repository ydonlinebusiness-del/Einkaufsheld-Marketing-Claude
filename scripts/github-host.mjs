import { Octokit } from '@octokit/rest';
import { readFileSync } from 'fs';

export async function uploadAndGetUrls({ files, githubToken, repo }) {
  const [owner, repoName] = repo.split('/');
  const octokit = new Octokit({ auth: githubToken });
  const tag = `render-${Date.now()}`;

  console.log(`Creating GitHub release ${tag}...`);
  const release = await octokit.repos.createRelease({
    owner, repo: repoName,
    tag_name: tag,
    name: `Temp render ${new Date().toISOString().slice(0, 10)}`,
    draft: false,
    prerelease: true,
    body: 'Temporary release for Instagram posting. Auto-deleted after use.',
  });

  const urls = [];
  for (const file of files) {
    const data = readFileSync(file.filepath);
    const asset = await octokit.repos.uploadReleaseAsset({
      owner, repo: repoName,
      release_id: release.data.id,
      name: file.filename,
      data,
      headers: { 'content-type': 'image/png', 'content-length': data.length },
    });
    urls.push(asset.data.browser_download_url);
    console.log(`  ✓ Hosted: ${file.filename}`);
  }

  // Small delay for CDN propagation
  await new Promise(r => setTimeout(r, 3000));

  return {
    urls,
    releaseId: release.data.id,
    cleanup: async () => {
      await octokit.repos.deleteRelease({ owner, repo: repoName, release_id: release.data.id });
      try {
        await octokit.git.deleteRef({ owner, repo: repoName, ref: `tags/${tag}` });
      } catch (_) {}
      console.log('✓ Cleanup: temp release deleted');
    },
  };
}
