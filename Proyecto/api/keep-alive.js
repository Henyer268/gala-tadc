module.exports = async (req, res) => {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;

  if (!url || !key) {
    return res.status(500).json({ ok: false, error: "faltan variables" });
  }

  try {
    const r = await fetch(`${url}/rest/v1/gala_config?select=clave&limit=1`, {
      headers: { apikey: key },
    });
    return res.status(r.ok ? 200 : 502).json({ ok: r.ok, status: r.status });
  } catch (e) {
    return res.status(502).json({ ok: false, error: String(e) });
  }
};
