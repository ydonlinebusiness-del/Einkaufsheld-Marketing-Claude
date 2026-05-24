const BASE = 'https://open.tiktokapis.com/v2';

async function ttPost(path, body, token) {
  const res = await fetch(`${BASE}${path}`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json; charset=UTF-8',
    },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (data.error?.code && data.error.code !== 'ok') {
    throw new Error(`TikTok API error [${data.error.code}]: ${data.error.message}`);
  }
  return data;
}

async function ttGet(path, token) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Authorization': `Bearer ${token}` },
  });
  return res.json();
}

// Photo slideshow post — up to 35 images pulled from public URLs
export async function createPhotoPost({ token, imageUrls, caption }) {
  if (imageUrls.length > 35) throw new Error(`TikTok max 35 images, got ${imageUrls.length}`);

  console.log(`Creating TikTok photo post with ${imageUrls.length} images...`);

  const result = await ttPost('/post/publish/content/init/', {
    post_info: {
      title: caption.slice(0, 2200),
      privacy_level: 'PUBLIC_TO_EVERYONE',
      disable_duet: false,
      disable_comment: false,
      disable_stitch: false,
    },
    source_info: {
      source: 'PULL_FROM_URL',
      photo_images: imageUrls,
      photo_cover_index: 0,
      media_type: 'PHOTO',
    },
  }, token);

  const publishId = result.data?.publish_id;
  if (!publishId) throw new Error(`No publish_id in TikTok response: ${JSON.stringify(result)}`);
  console.log(`  Publish ID: ${publishId}`);

  // Poll until done (max ~60s)
  for (let i = 0; i < 12; i++) {
    await sleep(5000);
    const status = await ttGet(
      `/post/publish/status/fetch/?fields=status,fail_reason&publish_id=${publishId}`,
      token,
    );
    const s = status.data?.status;
    console.log(`  Status: ${s}`);
    if (s === 'PUBLISH_COMPLETE') return { publish_id: publishId };
    if (s === 'FAILED') throw new Error(`TikTok post failed: ${status.data?.fail_reason}`);
  }

  throw new Error('TikTok post timed out after 60s');
}

// Convenience alias (reels would need video — photos only for now)
export { createPhotoPost as createReelPost };

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }
