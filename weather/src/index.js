export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // API proxy routes
    if (url.pathname.startsWith('/api/')) {
      return handleApi(request);
    }

    // Static file serving via Cloudflare Pages/static assets
    try {
      return env.ASSETS.fetch(request);
    } catch (e) {
      return new Response('Not Found', { status: 404 });
    }
  },
};

async function handleApi(request) {
  const url = new URL(request.url);
  const pathname = url.pathname;
  const params = url.searchParams;

  let apiUrl;

  if (pathname.startsWith('/api/metar')) {
    apiUrl = `https://aviationweather.gov/api/data/metar?${params.toString()}`;
  } else if (pathname.startsWith('/api/taf')) {
    apiUrl = `https://aviationweather.gov/api/data/taf?${params.toString()}`;
  } else if (pathname.startsWith('/api/geo')) {
    apiUrl = `https://geocoding-api.open-meteo.com/v1/search?${params.toString()}`;
  } else if (pathname.startsWith('/api/forecast')) {
    apiUrl = `https://api.open-meteo.com/v1/forecast?${params.toString()}`;
  } else {
    return new Response(JSON.stringify({ error: 'Unknown API endpoint' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
    });
  }

  // Handle CORS preflight
  if (request.method === 'OPTIONS') {
    return new Response(null, {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
      },
    });
  }

  try {
    const res = await fetch(apiUrl);
    const data = await res.json();

    return new Response(JSON.stringify(data), {
      status: res.status,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'max-age=300',
      },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      },
    });
  }
}
