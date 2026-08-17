///<reference types="@cloudflare/workers-types" />

export async function onRequest(context: {
  request: Request;
  env: { VITE_SANITY_PROJECT_ID: string; VITE_SANITY_DATASET: string };
}) {
  const url = new URL(context.request.url);

  // 1. Extract the raw reference token from the path
  const rawRef = url.pathname.replace(/^\/images\//, "");

  if (!rawRef) {
    return new Response("Missing asset reference identifier.", { status: 400 });
  }

  // 2. Convert Sanity reference ID into a clean asset filename
  const cleanFilename = rawRef
    .replace(/^image-/, "")
    .replace(/-([^-]*)$/, ".$1");

  // 3. Get query parameters for image optimization
  const width = url.searchParams.get('w') || '';
  const height = url.searchParams.get('h') || '';
  const quality = url.searchParams.get('q') || '';
  const auto = url.searchParams.get('auto') || 'format';

  // 4. Build the Sanity CDN URL with query parameters
  let sanityUrl = `https://cdn.sanity.io/images/${context.env.VITE_SANITY_PROJECT_ID}/${context.env.VITE_SANITY_DATASET}/${cleanFilename}`;

  const params = new URLSearchParams();
  if (width) params.set('w', width);
  if (height) params.set('h', height);
  if (quality) params.set('q', quality);
  if (auto) params.set('auto', auto);

  if (params.toString()) {
    sanityUrl += `?${params.toString()}`;
  }

  try {
    // 5. Fetch the data block and cache it on Cloudflare Edge forever
    const response = await fetch(sanityUrl, {
      cf: {
        cacheEverything: true,
        cacheTtl: 31536000, // 1 year cache rule
      },
    });

    if (!response.ok) {
      return new Response("Asset missing from Sanity data hub.", { status: response.status });
    }

    // 6. Pipe the streaming blocks directly back to the browser
    return new Response(response.body, {
      status: response.status,
      headers: {
        "Content-Type": response.headers.get("Content-Type") || "image/jpeg",
        "Cache-Control": "public, max-age=31536000, immutable",
        "CDN-Cache-Control": "public, max-age=31536000, immutable",
        "Content-Disposition": "inline",
      },
    });
  } catch (error) {
    return new Response("Internal Gateway Error processing proxy parameters.", { status: 500 });
  }
}