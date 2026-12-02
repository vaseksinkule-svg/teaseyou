#!/usr/bin/env python3
"""Náhled pro sdílení og-image.jpg (1200 × 630 px) s potvorami na sáčcích.

    python3 tools/og_obrazek.py [vlevo-id] [vpravo-id]
    výchozí: still_evening a morning_window (id hotových směsí ze script.js)

Sáčky skládá přímo web (pouchHtml + perspektiva), takže obrázek vypadá stejně
jako stránka. Skript si na chvíli pustí vlastní server a config.js podvrhne,
na databázi nesahá. Potřebuje Playwright (Chromium).
Po změně zvyš ?v= u og:image v index.html, ať sítě načtou nový obrázek.
"""
import functools
import http.server
import sys
import threading
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
STUB = "window.TEASEYOU_CONFIG = { SUPABASE_URL: 'https://YOUR_PROJECT.supabase.co', SUPABASE_ANON_KEY: 'YOUR_ANON_KEY' };"

CSS = """
body.og { width: 1200px; height: 630px; overflow: hidden; margin: 0; background: #3a5f3c; color: #f5f1e9; position: relative; }
.og-logo { position: absolute; left: 72px; top: 60px; font: 700 32px/1 var(--display); letter-spacing: -.035em; }
.og-logo .amp { color: #e9a07a; }
.og h1 { position: absolute; left: 72px; top: 176px; width: 480px; margin: 0; font: 700 58px/1.04 var(--display); letter-spacing: -.04em; color: #f5f1e9; }
.og p { position: absolute; left: 72px; top: 330px; width: 500px; margin: 0; font: 400 25px/1.42 var(--sans); color: #e7e2d6; }
.og-tag { position: absolute; left: 72px; bottom: 58px; font: 600 22px/1 var(--sans); color: #e9c98f; }
.og-pouch { position: absolute; bottom: 30px; }
.og-l { right: 330px; bottom: 44px; }
.og-r { right: 48px; }
.og-l .pouch { --w: 250px; }
.og-r .pouch { --w: 300px; }
"""

HTML = """
<div class="og-logo"><span class="wm">Wisp <span class="amp">&amp;</span> Moss</span></div>
<h1>Namixuj si svoji směs.</h1>
<p>Vyber až pět surovin a&nbsp;poměr, jaký chceš. Směs namícháme až po objednání.</p>
<div class="og-tag">Každá hotová směs má svou potvoru</div>
<div class="og-pouch og-l" id="og-l"></div>
<div class="og-pouch og-r" id="og-r"></div>
"""


def main():
    vlevo = sys.argv[1] if len(sys.argv) > 1 else 'still_evening'
    vpravo = sys.argv[2] if len(sys.argv) > 2 else 'morning_window'
    class Tichy(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a):
            pass
    handler = functools.partial(Tichy, directory=str(ROOT))
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    try:
        with sync_playwright() as p:
            br = p.chromium.launch()
            ctx = br.new_context(service_workers='block', viewport={'width': 1200, 'height': 630}, device_scale_factor=1, locale='cs-CZ')
            pg = ctx.new_page()
            pg.route('**/config.js', lambda r: r.fulfill(body=STUB, content_type='application/javascript'))
            pg.goto(f'http://127.0.0.1:{srv.server_port}/', wait_until='networkidle')
            pg.evaluate("""([css, html, ids]) => {
                document.querySelectorAll('body > *').forEach(el => { if (el.tagName !== 'SCRIPT') el.remove(); });
                const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
                document.body.className = 'og';
                document.body.insertAdjacentHTML('beforeend', html);
                const ws = sortedWeights();
                const weight = ws.includes(100) ? '100 g' : (ws[0] ? ws[0] + ' g' : '');
                [['og-l', ids[0]], ['og-r', ids[1]]].forEach(([box, id]) => {
                    const b = catalogBlends.find(x => x.id === id);
                    if (!b) throw new Error('Neznámá směs: ' + id);
                    document.getElementById(box).innerHTML = pouchHtml({ name: b.name, codes: b.ingredients, parts: b.parts,
                        size: 'pouch--hero', weight, band: momentOf(b), render: pouchRenderFor(b) });
                });
            }""", [CSS, HTML, [vlevo, vpravo]])
            pg.wait_for_load_state('networkidle')
            pg.evaluate('document.fonts.ready')
            pg.wait_for_timeout(600)
            pg.screenshot(path=str(ROOT / 'og-image.jpg'), type='jpeg', quality=88)
            br.close()
    finally:
        srv.shutdown()
    print(ROOT / 'og-image.jpg')


if __name__ == '__main__':
    main()
