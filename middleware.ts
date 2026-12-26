/**
 * Vercel Routing Middleware (Edge) — site geneli erişim filtresi.
 *
 * Her HTML isteği önce buradan geçer. Amaç:
 *  1. Yalnızca izin verilen ülkelerden (TR, DZ) gelen ziyaretçilere sayfa sunmak.
 *  2. Arama motoru ve sosyal medya botlarını (Google, Bing, Yandex, WhatsApp vb.) ülkeden bağımsız geçirmek.
 *  3. SEO/scraper botlarını (Ahrefs, Semrush, MJ12 vb.) ve saldırı araçlarını engellemek.
 *  4. WordPress/PHP tarama isteklerini (wp-login, .env, xmlrpc) hızlıca reddetmek.
 *  5. SALDIRI MODU (FIGHT_MODE=1): tarayıcı olmayan istemcilere JavaScript doğrulaması uygulamak.
 *
 * Ayarlar Vercel ortam değişkenleriyle yapılır (Project → Settings → Environment Variables):
 *   SECURITY_MODE     = "on" (varsayılan) | "off"  → filtreyi tamamen kapatır (acil durum)
 *   ALLOWED_COUNTRIES = "TR,DZ" (varsayılan)       → ISO 3166-1 alpha-2 kodları, virgülle
 *   FIGHT_MODE        = "0" (varsayılan) | "1"     → JS doğrulaması (üretimde açık tutulur)
 *   FIGHT_MODE_SECRET = rastgele uzun metin        → doğrulama çerezi imzası
 *   BEHIND_CLOUDFLARE = "0" (varsayılan) | "1"     → Cloudflare proxy'si otomatik tespit edilir; 1 yalnızca zorlar
 *   BLOCKED_IPS       = "1.2.3.4,5.6.7.8"          → elle engellenecek IP'ler (isteğe bağlı)
 */

export const config = {
  matcher: ['/((?!_astro/|images/|videos/|icons/|rehber/kapak/|favicon\\.ico|favicon\\.svg|og-image\\.png|manifest\\.webmanifest|robots\\.txt|llms\\.txt|sitemap|sw\\.js|\\.well-known/).*)'],
};

/** Kopya site bildirimi: aynı kopya alan adı bu sunucu örneğinde saatte en fazla bir kez tabloya yazılır. */
const KOPYA_SEEN = new Map<string, number>();

/* ----------------------------------------------------------------------------- yardımcılar */

/** Kalıcı IP engel listesi. Yeni site — boş başlıyor; saldırı görülürse BLOCKED_IPS env ya da buraya eklenir. */
const BLOCKED_IPS_STATIC: readonly string[] = [];

type Env = Record<string, string | undefined>;
const env: Env = ((globalThis as unknown as { process?: { env?: Env } }).process?.env ?? {}) as Env;

function envList(name: string, fallback: string[]): string[] {
  const raw = env[name];
  if (!raw) return fallback;
  return raw
    .split(',')
    .map((s) => s.trim().toUpperCase())
    .filter(Boolean);
}

const SECURITY_ON = (env.SECURITY_MODE ?? 'on').toLowerCase() !== 'off';
const FIGHT_MODE = env.FIGHT_MODE === '1';
const BEHIND_CLOUDFLARE_ENV = env.BEHIND_CLOUDFLARE === '1';
/** Reklam tıklaması IP kaydı (Google Apps Script web uygulaması). Tanımlı değilse kayıt yapılmaz. */
const IPLOG_URL = env.IPLOG_URL;
const IPLOG_TOKEN = env.IPLOG_TOKEN;
const IPLOG_SITE = env.IPLOG_SITE ?? 'site';

/** Cloudflare'in yayınladığı çıkış aralıkları (https://www.cloudflare.com/ips). Yalnızca bu IP'lerden gelen
 *  isteklerde cf-ipcountry / cf-connecting-ip başlıklarına güvenilir; böylece başlık sahteciliği engellenir. */
const CLOUDFLARE_IPV4: Array<[number, number]> = [
  '173.245.48.0/20',
  '103.21.244.0/22',
  '103.22.200.0/22',
  '103.31.4.0/22',
  '141.101.64.0/18',
  '108.162.192.0/18',
  '190.93.240.0/20',
  '188.114.96.0/20',
  '197.234.240.0/22',
  '198.41.128.0/17',
  '162.158.0.0/15',
  '104.16.0.0/13',
  '104.24.0.0/14',
  '172.64.0.0/13',
  '131.0.72.0/22',
].map((cidr) => {
  const [ip, bits] = cidr.split('/');
  const mask = bits === '0' ? 0 : (~0 << (32 - Number(bits))) >>> 0;
  return [(ipv4ToInt(ip) & mask) >>> 0, mask] as [number, number];
});
const CLOUDFLARE_IPV6: Array<[string, number, number]> = [
  ['2400', 0xcb00, 0xcb00],
  ['2606', 0x4700, 0x4700],
  ['2803', 0xf800, 0xf800],
  ['2405', 0xb500, 0xb500],
  ['2405', 0x8100, 0x8100],
  ['2a06', 0x98c0, 0x98c7],
  ['2c0f', 0xf248, 0xf248],
];

function ipv4ToInt(ip: string): number {
  const p = ip.split('.').map(Number);
  if (p.length !== 4 || p.some((n) => Number.isNaN(n) || n < 0 || n > 255)) return -1;
  return ((p[0] << 24) | (p[1] << 16) | (p[2] << 8) | p[3]) >>> 0;
}

function isCloudflareIp(ip: string): boolean {
  if (!ip) return false;
  if (ip.includes(':')) {
    const [h1 = '', h2 = ''] = ip.toLowerCase().split(':');
    const n2 = parseInt(h2 || '0', 16);
    return CLOUDFLARE_IPV6.some(([a, lo, hi]) => h1 === a && n2 >= lo && n2 <= hi);
  }
  const n = ipv4ToInt(ip);
  if (n < 0) return false;
  return CLOUDFLARE_IPV4.some(([net, mask]) => (n & mask) >>> 0 === net);
}

function viaCloudflare(req: Request): boolean {
  if (BEHIND_CLOUDFLARE_ENV) return true;
  if (!req.headers.get('cf-ray')) return false;
  const peer = req.headers.get('x-real-ip') ?? req.headers.get('x-forwarded-for')?.split(',').pop()?.trim() ?? '';
  return isCloudflareIp(peer);
}
const ALLOWED_COUNTRIES = new Set(envList('ALLOWED_COUNTRIES', ['TR', 'DZ']));
const BLOCKED_IPS = new Set([...BLOCKED_IPS_STATIC, ...envList('BLOCKED_IPS', [])].map((s) => s.toLowerCase()));
const FIGHT_SECRET = env.FIGHT_MODE_SECRET ?? 'mr-volt-varsayilan-anahtar';

/** Ülkeden bağımsız geçmesine izin verilen "iyi" botlar (User-Agent parçaları, küçük harf). */
const GOOD_BOTS = [
  // Yapay zeka arama / asistan botları — sitenin ChatGPT, Claude, Perplexity önerilerinde çıkabilmesi için açık
  'gptbot',
  'oai-searchbot',
  'chatgpt-user',
  'claudebot',
  'claude-searchbot',
  'claude-user',
  'perplexitybot',
  'perplexity-user',
  'googlebot',
  'google-inspectiontool',
  'adsbot-google',
  'mediapartners-google',
  'apis-google',
  'feedfetcher-google',
  'google-read-aloud',
  'google-site-verification',
  'googleother',
  'google favicon', // arama sonucundaki logo bu araçla alınır; engellenirse dünya simgesi çıkar
  'googleproducer',
  'storebot-google',
  'google-extended',
  'chrome-lighthouse',
  'google page speed',
  'lighthouse',
  'bingbot',
  'adidxbot',
  'bingpreview',
  'msnbot',
  'yandexbot',
  'yandeximages',
  'yandexmobilebot',
  'duckduckbot',
  'duckduckgo',
  'applebot',
  'baiduspider',
  'seznambot',
  'qwantify',
  'whatsapp',
  'facebookexternalhit',
  'facebookcatalog',
  'twitterbot',
  'linkedinbot',
  'telegrambot',
  'pinterestbot',
  'slackbot',
  'discordbot',
  'skypeuripreview',
  'uptimerobot',
  'vercel',
];

/** Engellenecek scraper, SEO aracı ve saldırı istemcileri (User-Agent parçaları, küçük harf). */
const BAD_BOTS = [
  'ahrefsbot',
  'ahrefssiteaudit',
  'semrushbot',
  'siteauditbot',
  'mj12bot',
  'dotbot',
  'blexbot',
  'dataforseobot',
  'serpstatbot',
  'seokicks',
  'seznam-screenshot',
  'megaindex',
  'linkdexbot',
  'spbot',
  'rogerbot',
  'sistrix',
  'barkrowler',
  'petalbot',
  'bytespider',
  'ccbot',
  'omgili',
  'zoominfobot',
  'screaming frog',
  'netcraft',
  'masscan',
  'zgrab',
  'nikto',
  'sqlmap',
  'nmap',
  'wpscan',
  'python-requests',
  'python-urllib',
  'go-http-client',
  'java/',
  'libwww-perl',
  'httpclient',
  'okhttp',
  'scrapy',
  'httrack',
  'wget',
  'curl/',
  // Site kopyalama programları, başsız tarayıcılar ve otomasyon istemcileri.
  'sitesucker',
  'webcopier',
  'webcopy',
  'cyotek',
  'teleport',
  'offline explorer',
  'offlineexplorer',
  'webzip',
  'website-downloader',
  'websitedownloader',
  'webreaper',
  'webstripper',
  'backstreet browser',
  'pavuk',
  'grab-site',
  'wpull',
  'heritrix',
  'getleft',
  'blackwidow',
  'webwhacker',
  'node-fetch',
  'axios/',
  'undici',
  'aiohttp',
  'httpx',
  'headlesschrome',
  'phantomjs',
  'puppeteer',
  'playwright',
  'selenium',
  'webdriver',
  'colly',
  'postmanruntime',
  'insomnia',
  'powershell',
  'winhttp',
  'scrapingbee',
  'zenrows',
  'apify',
  'crawl4ai',
  'firecrawl',
  'diffbot',
  'urllib',
];

/** WordPress / PHP tarayıcılarının denediği yollar — sitede böyle bir şey yok. */
const PROBE_PATHS = [
  '/wp-admin',
  '/wp-login',
  '/wp-content',
  '/wp-includes',
  '/wp-json',
  '/xmlrpc.php',
  '/.env',
  '/.git',
  '/.htaccess',
  '/.htpasswd',
  '/.aws',
  '/.ssh',
  '/.vscode',
  '/.idea',
  '/phpmyadmin',
  '/phpinfo',
  '/cgi-bin',
  '/vendor/',
  '/administrator',
  '/config.php',
  '/wp-config',
  '/backup',
  '/shell',
  '/admin.php',
];

function deny(status: number, text: string): Response {
  return new Response(text, {
    status,
    headers: {
      'content-type': 'text/plain; charset=utf-8',
      'cache-control': 'no-store',
      'x-robots-tag': 'noindex',
    },
  });
}

function getCountry(req: Request, cf: boolean): string | undefined {
  if (cf) {
    const c = req.headers.get('cf-ipcountry');
    if (c && c !== 'XX' && c !== 'T1') return c.toUpperCase();
  }
  const v = req.headers.get('x-vercel-ip-country');
  return v ? v.toUpperCase() : undefined;
}

function getIp(req: Request, cf: boolean): string {
  return (
    (cf ? req.headers.get('cf-connecting-ip') : null) ??
    req.headers.get('x-real-ip') ??
    req.headers.get('x-forwarded-for')?.split(',')[0].trim() ??
    ''
  ).toLowerCase();
}

async function challengeToken(): Promise<string> {
  const day = new Date().toISOString().slice(0, 10);
  const data = new TextEncoder().encode(`${FIGHT_SECRET}|${day}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .slice(0, 16)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function hasCookie(req: Request, name: string, value: string): boolean {
  const cookie = req.headers.get('cookie') ?? '';
  return cookie.split(';').some((part) => {
    const [k, v] = part.trim().split('=');
    return k === name && v === value;
  });
}

/** Tarayıcıda çalışan küçük bir JS doğrulaması: çerezi yazar ve sayfayı yeniler. Basit botlar geçemez. */
function challengePage(token: string): Response {
  const html = `<!doctype html>
<html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>Güvenlik kontrolü · Mr Volt</title>
<style>body{font-family:system-ui,sans-serif;background:#0B1026;color:#e7e9f7;display:grid;place-items:center;min-height:100vh;margin:0;text-align:center;padding:1rem}
.box{max-width:420px}.spin{width:40px;height:40px;border:4px solid #2b3266;border-top-color:#FFD23F;border-radius:50%;margin:0 auto 1rem;animation:s 1s linear infinite}@keyframes s{to{transform:rotate(360deg)}}
noscript p{color:#fca5a5}</style></head>
<body><div class="box"><div class="spin"></div><h1 style="font-size:1.2rem">Güvenlik kontrolü yapılıyor</h1>
<p>Mr Volt web sitesi birkaç saniye içinde açılacak.</p>
<noscript><p>Bu kontrol için tarayıcınızda JavaScript açık olmalıdır.</p></noscript></div>
<script>(function(){var d=new Date();d.setTime(d.getTime()+12*60*60*1000);
document.cookie="mv_chk=${token}; expires="+d.toUTCString()+"; path=/; SameSite=Lax; Secure";
var ok=document.cookie.indexOf("mv_chk=")!==-1;
setTimeout(function(){
  if(ok){location.reload();return;}
  var u=new URL(location.href);u.searchParams.set("__chk","1");location.replace(u.toString());
},350);})();</script></body></html>`;
  return new Response(html, {
    status: 503,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'no-store',
      'retry-after': '2',
      'x-robots-tag': 'noindex',
    },
  });
}

/* ----------------------------------------------------------------------------- ana akış */

/** Arama butonu sayacı satırı (AramaSayaci bileşeni). IP bilerek boş: reklam IP hariç tutma sayımını etkilemez. */
function aramaSatiri(q: URLSearchParams): string | null {
  const dugme = q.get('a');
  if (dugme !== 'tel' && dugme !== 'wa') return null;
  const yol = (v: string | null) => (v ?? '').replace(/[^\w/-]/g, '').slice(0, 120) || '/';
  const kaynak = (q.get('k') ?? '').replace(/[^a-z-]/g, '').slice(0, 12) || 'dogrudan';
  return `buton:${dugme} kaynak:${kaynak} ${yol(q.get('p'))} giris:${yol(q.get('g'))}`;
}

export default async function middleware(req: Request, ctx?: { waitUntil?: (p: Promise<unknown>) => void }): Promise<Response | undefined> {
  if (!SECURITY_ON) return undefined;

  const url = new URL(req.url);
  const path = url.pathname.toLowerCase();
  const ua = (req.headers.get('user-agent') ?? '').toLowerCase();
  const cf = viaCloudflare(req);
  const ip = getIp(req, cf);

  if (req.method !== 'GET' && req.method !== 'HEAD' && req.method !== 'OPTIONS') {
    return deny(405, 'Method not allowed');
  }

  if (ip && BLOCKED_IPS.has(ip)) {
    return deny(403, 'Erişim engellendi.');
  }

  if (PROBE_PATHS.some((p) => path.startsWith(p)) || path.endsWith('.php') || path.endsWith('.asp') || path.endsWith('.aspx')) {
    return deny(404, 'Not found');
  }

  //    İyi-bot kontrolünden önce: PageSpeed/Lighthouse da bu adresi çağırır, 404 alırsa konsol hatası sayar.
  if (path === '/api/ip') {
    const apiCountry = getCountry(req, cf);
    const names: Record<string, string> = { TR: 'Türkiye', DZ: 'Cezayir' };
    const body = JSON.stringify({ ip: ip || null, country: apiCountry ?? null, countryName: apiCountry ? (names[apiCountry] ?? apiCountry) : null });
    return new Response(body, {
      status: 200,
      headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store, private', 'x-robots-tag': 'noindex' },
    });
  }
  // 6a) /api/kopya — site başka bir alan adında (kopya) açılınca sayfadaki iz buraya haber verir; IP kayıt tablosuna
  //     "KOPYA-UYARI" satırı yazılır. IP bilerek boş bırakılır: reklam IP hariç tutma sayımını etkilemez.
  if (path === '/api/kopya') {
    const kh = (url.searchParams.get('h') ?? '').toLowerCase().slice(0, 100);
    const kp = (url.searchParams.get('p') ?? '').replace(/[^\w/.-]/g, '').slice(0, 120);
    const now = Date.now();
    if (/^[a-z0-9.-]{1,100}$/.test(kh) && !kh.endsWith('mrvolt.com.tr') && IPLOG_URL && IPLOG_TOKEN && ctx?.waitUntil
        && (KOPYA_SEEN.get(kh) ?? 0) < now - 3600_000 && KOPYA_SEEN.size < 200) {
      KOPYA_SEEN.set(kh, now);
      const payload = JSON.stringify({ t: IPLOG_TOKEN, s: IPLOG_SITE, ip: '', g: 'KOPYA-UYARI', p: `KOPYA SITE: ${kh}${kp}`, c: getCountry(req, cf) ?? '', ua: ua.slice(0, 200) });
      ctx.waitUntil(fetch(IPLOG_URL, { method: 'POST', headers: { 'content-type': 'application/json' }, body: payload }).catch(() => undefined));
    }
    return new Response(null, { status: 204, headers: { 'cache-control': 'no-store, private', 'x-robots-tag': 'noindex', 'access-control-allow-origin': '*' } });
  }


  // 6c) /api/vz — reklam ziyaretinin süre/kaydırma/düğme bilgisi (AdVisitBeacon). Tablodaki "sayfa" sütununa ~ ile yazılır;
  //     gclid aynı kaldığı için Google Ads komut dosyasının IP sayımını değiştirmez.
  if (path === '/api/vz') {
    const q = url.searchParams;
    const visitClick = q.get('g') ?? '';
    if (/^[\w-]{10,120}$/.test(visitClick) && IPLOG_URL && IPLOG_TOKEN && ctx?.waitUntil) {
      const seconds = Math.min(Math.max(parseInt(q.get('s') ?? '', 10) || 0, 0), 3600);
      const scroll = Math.min(Math.max(parseInt(q.get('k') ?? '', 10) || 0, 0), 100);
      const action = q.get('a') === 'tel' || q.get('a') === 'wa' ? q.get('a') : 'yok';
      const page = (q.get('p') ?? '').replace(/[^\w/-]/g, '').slice(0, 120);
      const visit = `~${seconds}sn kaydirma%${scroll} buton:${action} ${page}`;
      const payload = JSON.stringify({ t: IPLOG_TOKEN, s: IPLOG_SITE, ip, g: visitClick, p: visit, c: getCountry(req, cf) ?? '', ua: ua.slice(0, 200) });
      ctx.waitUntil(fetch(IPLOG_URL, { method: 'POST', headers: { 'content-type': 'application/json' }, body: payload }).catch(() => undefined));
    }
    return new Response(null, { status: 204, headers: { 'cache-control': 'no-store, private', 'x-robots-tag': 'noindex' } });
  }

  const isGoodBot = GOOD_BOTS.some((b) => ua.includes(b));
  if (isGoodBot) return undefined;

  if (!ua || BAD_BOTS.some((b) => ua.includes(b))) {
    return deny(403, 'Erişim engellendi.');
  }

  const country = getCountry(req, cf);

  // 5b) Reklam tıklaması kaydı: adres gclid/gbraid/wbraid taşıyorsa ziyareti Google E-Tablo'ya yaz (yanıtı bekletmez).
  //     Google Ads komut dosyası bu tablodan, aynı IP'den çok sayıda farklı tıklama gelenleri hariç tutar.
  const adClick = url.searchParams.get('gclid') ?? url.searchParams.get('gbraid') ?? url.searchParams.get('wbraid');
  if (adClick && req.method === 'GET' && IPLOG_URL && IPLOG_TOKEN && ctx?.waitUntil) {
    const payload = JSON.stringify({ t: IPLOG_TOKEN, s: IPLOG_SITE, ip, g: adClick.slice(0, 120), p: path.slice(0, 200), c: country ?? '', ua: ua.slice(0, 200) });
    ctx.waitUntil(fetch(IPLOG_URL, { method: 'POST', headers: { 'content-type': 'application/json' }, body: payload }).catch(() => undefined));
  }
  if (country && !ALLOWED_COUNTRIES.has(country)) {
    return deny(403, 'Bu site yalnızca hizmet verdiğimiz bölgelerden erişime açıktır.');
  }

  // 6d) /api/arama — arama/WhatsApp düğmesine hangi sayfadan basıldığı; tabloya "ARAMA-BUTONU" satırı olarak yazılır.
  if (path === '/api/arama') {
    const satir = aramaSatiri(url.searchParams);
    if (satir && IPLOG_URL && IPLOG_TOKEN && ctx?.waitUntil) {
      const payload = JSON.stringify({ t: IPLOG_TOKEN, s: IPLOG_SITE, ip: '', g: 'ARAMA-BUTONU', p: satir, c: country ?? '', ua: /mobi|android|iphone/.test(ua) ? 'telefon' : 'bilgisayar' });
      ctx.waitUntil(fetch(IPLOG_URL, { method: 'POST', headers: { 'content-type': 'application/json' }, body: payload }).catch(() => undefined));
    }
    return new Response(null, { status: 204, headers: { 'cache-control': 'no-store, private', 'x-robots-tag': 'noindex' } });
  }

  if (FIGHT_MODE && req.method === 'GET') {
    const token = await challengeToken();
    if (!hasCookie(req, 'mv_chk', token) && url.searchParams.get('__chk') !== '1') {
      return challengePage(token);
    }
  }

  return undefined;
}
