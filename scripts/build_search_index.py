
#!/usr/bin/env python3
"""Bangun data/search-index.json.gz untuk pencarian lintas rak Koleksi Baihe.

Membaca semua rak (Rak 1-117, Rak Favorit 01-05, Baihe Terbaru Update) langsung
dari pages/<id>.js, menggabungkan novel yang sama (URL dasar 52shuku yang sama,
atau judul Mandarin + penulis yang sama), dan mencatat rak tempat setiap novel berada.

Pemakaian:  python3 scripts/build_search_index.py
Jalankan ulang setiap kali isi rak berubah (misalnya setelah auto-sync Baihe Terbaru Update).
"""
import json, gzip, os, re, sys, collections, subprocess

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAGES = os.path.join(ROOT, 'pages')
HUB = '1345b7ad-55fb-47af-8b72-28fe1fe61d56'
OUT = os.path.join(ROOT, 'data', 'search-index.json.gz')

FAV = [
    ('e6add9d7-9a91-4859-bd17-c4d7f5d2f798', 'Rak Favorit 01'),
    ('5cda8125-c301-4b4a-a182-087f080b750f', 'Rak Favorit 02'),
    ('6c82593f-e511-4e58-80a1-8df0de8ab36c', 'Rak Favorit 03'),
    ('0bcba68c-5686-4f63-ae2f-156334691ee9', 'Rak Favorit 04'),
    ('8903aaff-3b76-4eef-b993-561d7e8441de', 'Rak Favorit 05'),
]
TERBARU = ('39b4fe9b-489a-4a27-98ec-994d287346e5', 'Baihe Terbaru Update')


def grab(s, name):
    m = re.search(r'(?:const|var|let)\s+' + name + r'\s*(?::[^=]*)?= ', s)
    if not m:
        return None
    i = m.end()
    if i >= len(s) or s[i] not in '[{':
        return None
    op = s[i]
    cl = ']' if op == '[' else '}'
    depth = 0
    ins = False
    esc = False
    q = ''
    for j in range(i, len(s)):
        c = s[j]
        if ins:
            if esc:
                esc = False
            elif c == '\\':
                esc = True
            elif c == q:
                ins = False
            continue
        if c in '"\'\u0060':
            ins = True
            q = c
            continue
        if c == op:
            depth += 1
        elif c == cl:
            depth -= 1
            if depth == 0:
                txt = s[i:j + 1]
                try:
                    return json.loads(txt)
                except Exception:
                    p = subprocess.run(['node', '-e', 'let x=(' + txt + ');process.stdout.write(JSON.stringify(x))'], capture_output=True, text=True)
                    return json.loads(p.stdout)
    return None


def slug_of(u):
    if not u or '52shuku' not in u:
        return ''
    s = u.strip().split('#')[0].split('?')[0]
    s = re.sub(r'^[a-zA-Z][a-zA-Z0-9+.-]*://', '', s)
    s = re.sub(r'^(?:www\.|m\.)', '', s, flags=re.I)
    k = s.lower().find('52shuku.net/')
    if k < 0:
        return ''
    s = s[k + len('52shuku.net/'):].strip('/')
    s = re.sub(r'\.html?$', '', s, flags=re.I)
    s = re.sub(r'_\d+$', '', s)
    return s


def zh_title(orig):
    o = (orig or '').split(' · ')[0]
    return re.sub(r'[\s【】\[\]（）()]', '', o).lower()


def author_key(a):
    a = (a or '').strip()
    m = re.search(r'\(([^()]*)\)\s*$', a)
    if m and re.search(r'[\u3400-\u9fff]', m.group(1)):
        return m.group(1).strip()
    return re.sub(r'\s+', ' ', a).lower()


CACHE = '/tmp/baihe_shelf_books.json'

def load_pages():
    subprocess.run(['node', os.path.join(ROOT, 'scripts', 'extract_shelf_books.mjs')], check=True)
    return json.load(open(CACHE, encoding='utf-8'))

def shelf_list(pages):
    sec = pages[HUB + '.js']['sections']
    out = []
    for n, it in enumerate(sec[0][1], 1):
        cid = it[1].rsplit('/', 1)[1].rsplit('.', 1)[0]
        name = it[0]
        label = name if re.match(r'Rak \d+', name) else 'Rak %d · %s' % (n, name)
        out.append((cid, label, 'rak', n))
    for cid, label in FAV:
        out.append((cid, label, 'fav', 0))
    out.append((TERBARU[0], TERBARU[1], 'baru', 0))
    return out


def main():
    SYN = json.load(gzip.open(os.path.join(ROOT, 'data', 'synopses.json.gz')))['byId']
    pages = load_pages()
    shelves = shelf_list(pages)
    cards = []
    for si, (cid, label, kind, n) in enumerate(shelves):
        recp = pages.get(cid + '.js') or {}
        books = recp.get('books') or []
        links = recp.get('links') or {}
        idt = recp.get('idtitle') or {}
        if not books:
            print('PERINGATAN: rak kosong', cid, label, file=sys.stderr)
        for pos, b in enumerate(books):
            urls = []
            for x in links.get(b['id']) or []:
                if x.get('url') and x['url'] not in urls:
                    urls.append(x['url'])
            if b.get('url') and b['url'] not in urls:
                urls.append(b['url'])
            cards.append(dict(si=si, cid=cid, kind=kind, pos=pos, b=b, urls=urls, idt=idt.get(b['id'])))

    par = list(range(len(cards)))

    def find(x):
        while par[x] != x:
            par[x] = par[par[x]]
            x = par[x]
        return x

    def union(a, b):
        ra, rb = find(a), find(b)
        if ra != rb:
            par[rb] = ra

    owner = {}
    for i, c in enumerate(cards):
        for u in c['urls']:
            s = slug_of(u)
            if not s:
                continue
            if s in owner:
                union(owner[s], i)
            else:
                owner[s] = i
    byta = {}
    for i, c in enumerate(cards):
        z = zh_title(c['b'].get('orig'))
        if not z or not re.search(r'[\u3400-\u9fff]', z):
            continue
        k = (z, author_key(c['b'].get('author')))
        if k in byta:
            union(byta[k], i)
        else:
            byta[k] = i
    bytitle = {}
    for i, c in enumerate(cards):
        if any(slug_of(u) for u in c['urls']):
            continue
        z = zh_title(c['b'].get('orig'))
        if z and re.search(r'[\u3400-\u9fff]', z):
            continue
        k = ((c['idt'] or c['b'].get('title') or '').strip().lower(), author_key(c['b'].get('author')))
        if k in bytitle:
            union(bytitle[k], i)
        else:
            bytitle[k] = i

    groups = collections.defaultdict(list)
    for i in range(len(cards)):
        groups[find(i)].append(i)

    kind_rank = {'rak': 0, 'baru': 1, 'fav': 2}
    out_shelves = [[cid, label, kind] for cid, label, kind, n in shelves]
    books_out = []
    fallback_syn = {}
    for g, idxs in groups.items():
        ms = [cards[i] for i in idxs]
        ms.sort(key=lambda c: (kind_rank[c['kind']], c['si'], c['pos']))
        p = ms[0]
        b = p['b']
        title = (p['idt'] or b.get('title') or '').strip()
        orig = (b.get('orig') or '').strip()
        if not re.search(r'[\u3400-\u9fff]', orig):
            for m in ms:
                if re.search(r'[\u3400-\u9fff]', m['b'].get('orig') or ''):
                    orig = m['b']['orig'].strip()
                    break
        alts = []
        for m in ms:
            for t in (m['idt'], m['b'].get('title')):
                t = (t or '').strip()
                if t and t != title and t not in alts:
                    alts.append(t)
        slugs = []
        canon = ''
        extra = []
        for m in ms:
            for u in m['urls']:
                s = slug_of(u)
                if s and s not in slugs:
                    slugs.append(s)
                    if not canon:
                        canon = 'https://www.52shuku.net/' + s + '.html'
                elif not s and u not in extra:
                    extra.append(u)
        author = (b.get('author') or '').strip()
        info = ''
        for m in ms:
            inf = m['b'].get('info') or ''
            if 'halaman' in inf or 'suka' in inf:
                info = inf
                break
        if not info:
            info = b.get('info') or ''
        info = re.sub(r'\s*·\s*Favorit #\d+', '', info)
        info = re.sub(r'\s*·\s*Ditambahkan ke 52shuku:[^·]*', '', info).strip(' ·')
        fav = 0
        sh = []
        seen = set()
        order = {'fav': 0, 'rak': 1, 'baru': 2}
        for m in sorted(ms, key=lambda c: (order[c['kind']], c['si'], c['pos'])):
            if m['si'] in seen:
                continue
            seen.add(m['si'])
            badge = ''
            if m['kind'] == 'fav':
                mm = re.search(r'Favorit #(\d+)', m['b'].get('info') or '')
                if mm:
                    badge = 'Favorit #' + mm.group(1)
                    r = int(mm.group(1))
                    fav = r if not fav else min(fav, r)
                else:
                    fav = fav or 1
            sh.append([m['si'], badge])
        syn_id = None
        best_len = -1
        for m in ms:
            sid = m['b']['id']
            if sid in SYN and len(SYN[sid]) > best_len:
                syn_id = sid
                best_len = len(SYN[sid])
        rec = {'id': syn_id or p['b']['id'], 't': title, 'o': orig, 'a': author,
               'g': (b.get('genre') or '').strip(), 'info': info, 'sh': sh}
        if slugs:
            rec['u'] = canon
            rec['s'] = slugs[0]
            if len(slugs) > 1:
                rec['s2'] = slugs[1:]
        if extra:
            rec['x'] = extra
        if alts:
            rec['alt'] = alts
        if fav:
            rec['fav'] = fav
        if syn_id is None:
            best = max(ms, key=lambda m: len(m['b'].get('synopsis') or ''))
            fallback_syn[rec['id']] = best['b'].get('synopsis') or ''
        books_out.append(rec)

    books_out.sort(key=lambda r: (0 if r.get('fav') else 1, r.get('fav') or 0, r['t']))
    data = {'v': 1, 'shelves': out_shelves, 'books': books_out, 'synFallback': fallback_syn}
    raw = json.dumps(data, ensure_ascii=False, separators=(',', ':')).encode('utf-8')
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with gzip.open(OUT, 'wb', compresslevel=9) as f:
        f.write(raw)
    kinds = collections.Counter(s[2] for s in out_shelves)
    print(json.dumps({
        'file': OUT, 'bytes': os.path.getsize(OUT), 'raw_bytes': len(raw),
        'unique_novels': len(books_out), 'cards': len(cards),
        'shelves': len(out_shelves), 'shelf_kinds': dict(kinds),
        'favorites': sum(1 for r in books_out if r.get('fav')),
        'syn_fallback': len(fallback_syn),
    }, ensure_ascii=False))
    for r in books_out:
        if r.get('s') == 'gl/h1tT' or 'gl/h1tT' in r.get('s2', []):
            print(json.dumps(r, ensure_ascii=False))
            print([out_shelves[s[0]][1] for s in r['sh']])

if __name__ == '__main__':
    main()
