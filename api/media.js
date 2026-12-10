// Vercel Serverless Function: streams Instagram media bytes through the
// site's own domain so videos/photos play and download inside the site
// (Instagram's CDN blocks or resets direct browser fetches from some
// networks, and its URLs are not fetchable cross-origin for download).
// GET /api/media?url=<instagram/fbcdn media URL>[&dl=1]
//   dl=1 adds Content-Disposition: attachment so the browser saves the file.
const ALLOWED_HOSTS = /(^|\.)(fbcdn\.net|cdninstagram\.com|instagram\.com)$/i;

module.exports = async (req, res) => {
  try {
    const url = (req.query && req.query.url) || '';
    let u;
    try {
      u = new URL(url);
    } catch (e) {
      res.status(400).json({ ok: false, error: 'Provide a valid media URL (?url=...).' });
      return;
    }
    if (u.protocol !== 'https:' || !ALLOWED_HOSTS.test(u.hostname)) {
      res.status(400).json({ ok: false, error: 'Only Instagram media URLs are allowed.' });
      return;
    }
    const upstream = await fetch(u.toString(), {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36' },
    });
    if (!upstream.ok || !upstream.body) {
      res.status(upstream.status || 502).json({ ok: false, error: 'Media fetch failed with status ' + upstream.status + '.' });
      return;
    }
    const type = upstream.headers.get('content-type') || 'application/octet-stream';
    res.setHeader('Content-Type', type);
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.setHeader('Access-Control-Allow-Origin', '*');
    if (req.query && req.query.dl === '1') {
      const ext = type.includes('video') ? 'mp4' : type.includes('png') ? 'png' : type.includes('webp') ? 'webp' : 'jpg';
      res.setHeader('Content-Disposition', 'attachment; filename="instagram-media.' + ext + '"');
    }
    const reader = upstream.body.getReader();
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      res.write(Buffer.from(value));
    }
    res.end();
  } catch (e) {
    if (!res.headersSent) {
      res.status(502).json({ ok: false, error: 'Media proxy failed: ' + (e && e.message ? e.message : 'unknown') });
    } else {
      res.end();
    }
  }
};
