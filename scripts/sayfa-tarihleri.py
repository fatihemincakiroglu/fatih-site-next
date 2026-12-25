"""Sitemap'teki statik sayfalar için gerçek son içerik güncelleme tarihlerini git geçmişinden çıkarır.
Çıktı: lib/sayfa-tarihleri.json  ({"/seo-uzmani": "2026-12-18", ...})

- Blog yazıları ve rehberler bu dosyada yok: onların tarihi lib/blog-meta.js'teki `guncelleme` alanından gelir.
- 40'tan fazla dosyayı aynı anda değiştiren toplu commit'ler (stil/hız/erişilebilirlik düzenlemeleri)
  içerik güncellemesi sayılmaz; sayfanın tarihi bir önceki gerçek değişiklik olur.
- Yeni bir içerik güncellemesinden sonra yeniden çalıştırın:  python3 scripts/sayfa-tarihleri.py
  (Tam geçmiş gerekir: git fetch --unshallow)
"""
import json, os, re, subprocess

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(KOK)
TOPLU = 40

def git(*a):
    return subprocess.run(['git', *a], capture_output=True, text=True).stdout

_boyut = {}
def commit_boyutu(h):
    if h not in _boyut:
        _boyut[h] = len([l for l in git('show', '--name-only', '--format=', h).splitlines() if l.strip()])
    return _boyut[h]

# Görünümü değiştirmeyen toplu teknik commit'ler (mesaj öneki) hiç sayılmaz
TEKNIK = ('Hiz:', 'Erisilebilirlik:', 'EN icerik adresleri')

def tarih(*yollar):
    en_yeni = None
    for y in yollar:
        kayitlar = [s.split(' ', 2) for s in git('log', '--format=%H %cs %s', '--', y).splitlines()]
        kayitlar = [k for k in kayitlar if len(k) == 3 and not k[2].startswith(TEKNIK)]
        secilen = next((k for k in kayitlar if commit_boyutu(k[0]) <= TOPLU), kayitlar[0] if kayitlar else None)
        if secilen and (not en_yeni or secilen[1] > en_yeni): en_yeni = secilen[1]
    return en_yeni

sitemap = open('pages/sitemap.xml.js').read()
tr_urls = re.findall(r"\{ url: '(/[^']*)'", sitemap.split('const EN_PAGES')[0])
araclar = dict(re.findall(r"\['([a-z0-9-]+)', '([a-z0-9-]+)'\]", open('next.config.mjs').read().split('const ARACLAR = [')[1].split(']\n')[0] + ']'))

sonuc = {}
for u in tr_urls:
    s = u.strip('/') or 'index'
    adaylar = []
    if os.path.exists(f'lib/sektorler/{s}.json'): adaylar = [f'lib/sektorler/{s}.json', 'components/SektorSayfasi.js']
    elif s in araclar: adaylar = [f'pages/araclar/{s}.js']
    elif os.path.exists(f'pages/{s}.js'): adaylar = [f'pages/{s}.js']
    elif os.path.exists(f'pages/{s}/index.js'): adaylar = [f'pages/{s}/index.js']
    d = tarih(*adaylar) if adaylar else None
    if d: sonuc[u] = d
    else: print('tarih bulunamadı:', u, adaylar)

konum = tarih('lib/geo-konum/ilceler-icerik.json', 'lib/geo-konum/ilceler.js', 'lib/seo-konum/ilceler.json', 'lib/seo-konum/index.js', 'pages/[konum].js')
sonuc['__konum__'] = konum
json.dump(dict(sorted(sonuc.items())), open('lib/sayfa-tarihleri.json', 'w'), indent=1, ensure_ascii=False)
print(len(sonuc), 'sayfa; en eski', min(sonuc.values()), 'en yeni', max(sonuc.values()))
