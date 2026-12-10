// Vercel serverless function: proxy a Yahoo Finance (oro, S&P 500, Alphabet)
// GET /api/quotes -> { gold, spx, googl } con precio, cierre previo, serie intradía y si está "en vivo"

const SYMBOLS = {
  gold: 'GC=F',   // Futuros de oro COMEX (cotizan casi 24h, dom-vie)
  spx: '^GSPC',   // Índice S&P 500
  googl: 'GOOGL', // Alphabet clase A (NASDAQ)
};

async function getQuote(symbol) {
  const url =
    'https://query1.finance.yahoo.com/v8/finance/chart/' +
    encodeURIComponent(symbol) +
    '?interval=5m&range=1d&includePrePost=false';

  const r = await fetch(url, {
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; mercados-live/1.0)' },
  });
  if (!r.ok) throw new Error('Yahoo ' + r.status);

  const j = await r.json();
  const res = j && j.chart && j.chart.result && j.chart.result[0];
  if (!res) throw new Error('Sin datos');

  const m = res.meta || {};
  const q = (res.indicators && res.indicators.quote && res.indicators.quote[0]) || {};
  const series = (q.close || []).filter((v) => v != null);
  const nowSec = Date.now() / 1000;

  return {
    price: m.regularMarketPrice,
    prevClose: m.chartPreviousClose != null ? m.chartPreviousClose : m.previousClose,
    time: m.regularMarketTime,
    // "en vivo" si el último precio tiene menos de 3 minutos
    live: m.regularMarketTime ? nowSec - m.regularMarketTime < 180 : false,
    series,
  };
}

module.exports = async (req, res) => {
  const out = {};
  await Promise.all(
    Object.entries(SYMBOLS).map(async ([key, sym]) => {
      try {
        out[key] = await getQuote(sym);
      } catch (e) {
        out[key] = null;
      }
    })
  );
  res.setHeader('Cache-Control', 's-maxage=4, stale-while-revalidate=10');
  res.status(200).json(out);
};
