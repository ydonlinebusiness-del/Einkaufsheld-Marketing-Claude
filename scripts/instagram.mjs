const BASE = 'https://graph.instagram.com/v21.0';

async function igPost(path, body) {
  const res = await fetch(`${BASE}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (data.error) throw new Error(`Instagram API error: ${JSON.stringify(data.error)}`);
  return data;
}

export async function createCarouselPost({ userId, token, imageUrls, caption }) {
  console.log(`Creating carousel containers for ${imageUrls.length} images...`);

  const itemIds = [];
  for (const [i, url] of imageUrls.entries()) {
    const item = await igPost(`/${userId}/media`, {
      image_url: url,
      is_carousel_item: true,
      access_token: token,
    });
    itemIds.push(item.id);
    console.log(`  ✓ Container ${i + 1}/${imageUrls.length}: ${item.id}`);
    if (i < imageUrls.length - 1) await sleep(1500);
  }

  console.log('Creating carousel post...');
  const carousel = await igPost(`/${userId}/media`, {
    media_type: 'CAROUSEL',
    children: itemIds.join(','),
    caption,
    access_token: token,
  });

  await sleep(2000);
  console.log('Publishing...');
  const published = await igPost(`/${userId}/media_publish`, {
    creation_id: carousel.id,
    access_token: token,
  });

  return published;
}

export async function createReelPost({ userId, token, imageUrls, caption }) {
  // For a photo slideshow reel, post as carousel in 9:16 format
  // Instagram treats 9:16 carousels as reel-format in feed
  return createCarouselPost({ userId, token, imageUrls, caption });
}

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }
