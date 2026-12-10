// Vercel Serverless Function: proxies an Instagram link to the RapidAPI
// downloader (coder2077 "Auto download all in one") so the API key stays
// server-side and is never shipped to the browser.
// GET /api/ig?url=<instagram.com link>  ->  RapidAPI /fetch JSON verbatim.
module.exports = async (req, res) => {
  try {
    const url = (req.query && req.query.url) || '';
    if (!url || !/^https:\/\/(www\.)?instagram\.com\//i.test(url)) {
      res.status(400).json({ ok: false, error: 'Provide a valid instagram.com link (?url=...).' });
      return;
    }
    const key = process.env.RAPIDAPI_KEY;
    if (!key) {
      res.status(500).json({ ok: false, error: 'Server API key is not configured yet.' });
      return;
    }
    const api =
      'https://instagram-tiktok-youtube-downloader.p.rapidapi.com/fetch?url=' +
      encodeURIComponent(url);
    const r = await fetch(api, {
      headers: {
        'X-RapidAPI-Key': key,
        'X-RapidAPI-Host': 'instagram-tiktok-youtube-downloader.p.rapidapi.com',
      },
    });
    const text = await r.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch (e) {
      data = { ok: false, error: 'Upstream returned a non-JSON response.', raw: text.slice(0, 200) };
    }
    res.status(r.status).json(data);
  } catch (e) {
    res.status(502).json({ ok: false, error: 'Proxy failed: ' + (e && e.message ? e.message : 'unknown') });
  }
};
