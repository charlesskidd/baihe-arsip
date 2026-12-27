#!/usr/bin/env python3
"""Bangun data/filter-index.json.gz untuk halaman Pencari Novel Berfilter (Koleksi Baihe).

Sumber:
  - data/search-index.json.gz  (daftar novel unik lintas 123 rak + letak rak; dibuat oleh
    scripts/build_search_index.py — jalankan skrip itu dulu bila isi rak berubah)
  - pages/<id>.js              (genre, tropes, status, jumlah suka, tanggal ditambahkan)
  - data/synopses.json.gz      (sinopsis panjang; dipakai untuk mendeteksi tag Kiamat/ABO)

Setiap novel mendapat: pages, chapters, likes, fav, status, genre, tropes (tag Indonesia
yang sudah dinormalkan & digabung sinonimnya), shelves, url, title, orig, author, synId, newest.

Pemakaian:  python3 scripts/build_filter_index.py
"""
import json, gzip, os, re, sys, collections, subprocess

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAGES = os.path.join(ROOT, 'pages')
OUT = os.path.join(ROOT, 'data', 'filter-index.json.gz')
SEARCH = os.path.join(ROOT, 'data', 'search-index.json.gz')
TERBARU = '39b4fe9b-489a-4a27-98ec-994d287346e5'

MONTHS = {'jan': 1, 'feb': 2, 'mar': 3, 'apr': 4, 'mei': 5, 'jun': 6, 'jul': 7, 'agu': 8, 'sep': 9, 'okt': 10, 'nov': 11, 'des': 12}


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


def num(s):
    return int(re.sub(r'[^\d]', '', s) or 0)


# ---------------------------------------------------------------- tag canonicalisation
JUNK = {'pilihan 52shuku', 'beragam genre', 'catatan', 'ada ulasan singkat', 'campuran', 'tokoh utama', 'romansa'}

# canonical -> daftar alias (huruf kecil). Alias dicocokkan persis setelah huruf kecil.
GROUPS = {
    'Kiamat': ['kiamat', 'dunia kiamat', 'dunia pasca-kiamat', 'dunia pascakehancuran', 'zombie', 'zombi', 'tanah tandus', 'mayat hidup & ras lain'],
    'ABO': ['abo', 'dunia abo', 'omega', 'omegaverse', 'abo antarbintang', 'alpha dan omega', 'marsekal omega', 'omega posesif', 'alpha', 'feromon'],
    'Dunia Hiburan': ['dunia hiburan', 'modern / entertainment', 'entertainment / idola', 'entertainment', 'aktris', 'aktris & film', 'selebriti', 'selebritas', 'idola', 'showbiz', 'sutradara', 'aktor terbaik', 'acara varietas'],
    'Terlahir Kembali': ['terlahir kembali', 'reinkarnasi', 'kelahiran kembali', 'terlahir kembali dua kali', 'kehidupan kedua', 'villainess / reincarnation'],
    'Transmigrasi': ['transmigrasi', 'dunia lain & transmigrasi', 'transmigrasi / quick wear', 'isekai', 'villainess / isekai', 'dunia lain'],
    'Masuk ke Novel': ['masuk novel', 'masuk ke novel', 'masuk ke dunia novel', 'masuk ke dunia buku', 'transmigrasi ke dalam buku', 'transmigrasi & masuk novel'],
    'Sistem': ['sistem', 'sistem & jelajah dunia'],
    'Romantis Manis': ['romantis manis', 'romansa manis', 'manis'],
    'Kultivasi / Xianxia': ['kultivasi', 'xianxia', 'kultivasi & xianxia', 'xianxia (kultivasi)', 'xianxia / kultivasi', 'kultivasi & fantasi', 'fantasi & kultivasi', 'fantasi / kultivasi', 'historical / xianxia'],
    'Kuno / Kerajaan': ['sejarah', 'kerajaan', 'istana', 'istana & kerajaan', 'sejarah & istana', 'historical / istana', 'gl sejarah', 'istana & bangsawan', 'kuno', 'yuri zaman kuno', 'zaman kuno', 'sejarah kuno', 'putri & bangsawan', 'fantasi kuno', 'historical', 'intrik kerajaan', 'intrik istana', 'politik istana', 'romansa kuno'],
    'Modern': ['modern', 'gl modern', 'romansa modern', 'yuri modern', 'perkotaan', 'kehidupan kota', 'romansa kota', 'kota', 'kehidupan kota'],
    'Cepat Lewat': ['quick wear', 'lintas dunia cepat', 'quick transmigration'],
    'Sekolah / Kampus': ['sekolah', 'kampus', 'kampus & sekolah', 'kampus & masa muda', 'romansa kampus', 'kehidupan sekolah', 'masa sekolah', 'akademi', 'kampus'],
    'Misteri / Detektif': ['misteri', 'detektif', 'misteri & detektif', 'kriminal', 'investigasi kriminal', 'misteri / detektif', 'misteri kota', 'penyelidikan', 'kasus', 'forensik', 'misteri / supranatural', 'misteri & supranatural'],
    'Aliran Tak Terbatas': ['infinite flow', 'infinite flow / survival', 'dunia tanpa akhir', 'dunia tanpa batas'],
    'Fantasi': ['fantasi', 'fantasi timur', 'fantasi barat', 'fantasi epik', 'fantasi & sihir', 'fantasi sihir', 'dunia sihir', 'fantasy / action'],
    'Sci-Fi / Antarbintang': ['sci-fi', 'antarbintang', 'antariksa', 'fiksi ilmiah', 'interstellar / militer', 'misteri / sci-fi', 'mecha', 'siberpunk', 'cyberpunk'],
    'Horor & Supranatural': ['horor & supranatural', 'horor', 'supranatural', 'supernatural', 'hantu', 'hantu & dunia arwah', 'metafisika', 'kisah aneh perkotaan'],
    'Siluman & Iblis': ['siluman & iblis', 'dunia iblis & siluman', 'siluman', 'iblis', 'siluman rubah'],
    'CEO / Dunia Kerja': ['ceo', 'ceo & dunia kerja', 'dunia kerja', 'ceo konglomerat', 'ceo keluarga kaya', 'ceo dominan', 'ceo / kantor', 'kantor', 'ceo, pernikahan & keluarga'],
    'Pernikahan': ['pernikahan', 'pernikahan & cinta', 'pernikahan kilat'],
    'Pernikahan Kontrak': ['pernikahan kontrak', 'kontrak cinta', 'fake dating / contract', 'pernikahan kontrak / manis', 'pernikahan perjanjian'],
    'Musuh Jadi Cinta': ['musuh jadi cinta', 'musuh yang jadi kekasih', 'enemies to lovers'],
    'Teman Masa Kecil': ['teman masa kecil'],
    'Cinta Sejati': ['cinta sejati'],
    'Pasangan Serasi': ['pasangan serasi'],
    'Saling Dominan': ['saling dominan'],
    'Sama-Sama Tangguh': ['sama-sama tangguh', 'dua tokoh sama-sama kuat'],
    'Pasangan Lebih Muda': ['pasangan lebih muda'],
    'Kehidupan Sehari-hari': ['kehidupan sehari-hari', 'slice of life', 'santai', 'slice of life / healing', 'modern / slice of life', 'slice of life / romansa'],
    'Lintas Waktu': ['lintas waktu', 'perjalanan waktu', 'lompatan waktu'],
    'Balas Dendam': ['balas dendam', 'balas dendam ke penjahat'],
    'Bercocok Tanam': ['bercocok tanam', 'bertani', 'bertani & membangun hidup'],
    'Wuxia / Persilatan': ['wuxia & persilatan', 'dunia persilatan', 'silat', 'dendam dunia persilatan'],
    'Keluarga Kaya': ['keluarga kaya', 'keluarga konglomerat', 'elit industri'],
    'Guru & Murid': ['guru & murid', 'guru dan murid'],
    'Punya Anak': ['punya anak'],
    'Menyamar Jadi Pria': ['menyamar jadi pria', 'menyamar jadi laki-laki', 'menyamar sebagai pria'],
    'Cinta Diam-Diam': ['cinta diam-diam', 'cinta terpendam'],
    'Amnesia': ['amnesia', 'kehilangan ingatan'],
    'Ruang Penyimpanan': ['ruang penyimpanan', 'ruang penyimpanan ajaib'],
    'Siaran Langsung': ['siaran langsung'],
    'Gim': ['gim online', 'gim holografik', 'permainan', 'otome game', 'esports', 'gim realitas virtual'],
    'Fanfiksi': [],
}
ALIAS = {}
for canon, al in GROUPS.items():
    ALIAS[canon.lower()] = canon
    for a in al:
        ALIAS[a] = canon

# Judul tampilan untuk tag lain: pakai bentuk yang paling sering muncul, dengan huruf awal kapital.
def titlecase(s):
    s = s.strip()
    return s[:1].upper() + s[1:] if s else s


def canon_tag(raw, display_forms):
    k = re.sub(r'\s+', ' ', (raw or '').strip()).lower()
    if not k or k in JUNK:
        return None
    if k in ALIAS:
        return ALIAS[k]
    if k.startswith('fanfiksi'):
        return 'Fanfiksi'
    return display_forms.get(k) or titlecase(raw)


KIAMAT_TITLE = re.compile(r'末世|kiamat|apocalyp', re.I)
KIAMAT_SYN = re.compile(r'\bkiamat\b', re.I)
ABO_TITLE = re.compile(r'\babo\b|omegaverse', re.I)
ABO_SYN = re.compile(r'\bABO\b|\bomega\b|\balpha\b', re.I)
NOT_ABO = re.compile(r'bukan abo', re.I)


def main():
    subprocess.run([sys.executable, os.path.join(ROOT, 'scripts', 'build_search_index.py')], check=True, stdout=subprocess.DEVNULL)
    subprocess.run(['node', os.path.join(ROOT, 'scripts', 'extract_shelf_books.mjs')], check=True, stdout=subprocess.DEVNULL)
    S = json.loads(gzip.open(SEARCH).read().decode('utf-8'))
    P = json.load(open('/tmp/baihe_shelf_books.json', encoding='utf-8'))
    SYN = json.loads(gzip.open(os.path.join(ROOT, 'data', 'synopses.json.gz')).read().decode('utf-8'))['byId']
    shelves = S['shelves']
    books = S['books']

    slug_owner = {}
    id_owner = {}
    for i, b in enumerate(books):
        for s in [b.get('s')] + list(b.get('s2') or []):
            if s:
                slug_owner.setdefault(s, i)
        id_owner.setdefault(b['id'], i)
    title_owner = {}
    for i, b in enumerate(books):
        title_owner.setdefault((b['t'].strip().lower(), b['a'].strip().lower()), i)

    members = collections.defaultdict(list)  # book idx -> [(shelf idx, pos, card)]
    unmatched = 0
    shelf_ids = [s[0] for s in shelves]
    for si, (cid, label, kind) in enumerate(shelves):
        rec = P.get(cid + '.js') or {}
        idt = rec.get('idtitle') or {}
        links = rec.get('links') or {}
        for pos, c in enumerate(rec.get('books') or []):
            owner = None
            urls = [x.get('url') for x in (links.get(c['id']) or []) if x.get('url')]
            if c.get('url'):
                urls.append(c['url'])
            for u in urls:
                s = slug_of(u)
                if s and s in slug_owner:
                    owner = slug_owner[s]
                    break
            if owner is None and c['id'] in id_owner:
                owner = id_owner[c['id']]
            if owner is None:
                for t in (idt.get(c['id']), c.get('title')):
                    k = ((t or '').strip().lower(), (c.get('author') or '').strip().lower())
                    if k in title_owner:
                        owner = title_owner[k]
                        break
            if owner is None:
                unmatched += 1
                continue
            members[owner].append((si, pos, c))

    # bentuk tampilan tag lain: bentuk paling sering
    forms = collections.defaultdict(collections.Counter)
    for f, rec in P.items():
        for c in rec.get('books') or []:
            for t in c.get('tropes') or []:
                k = re.sub(r'\s+', ' ', t.strip()).lower()
                forms[k][t.strip()] += 1
    display_forms = {}
    for k, cnt in forms.items():
        best = cnt.most_common(1)[0][0]
        display_forms[k] = titlecase(best)

    # urutan terbaru
    terbaru_si = shelf_ids.index(TERBARU)
    tb = (P.get(TERBARU + '.js') or {}).get('books') or []
    terbaru_pos = {}
    for pos, c in enumerate(tb):
        terbaru_pos[c['id']] = pos

    authors = []
    aidx = {}
    genres = []
    gidx = {}
    tags = []
    tidx = {}
    statuses = ['Tamat', 'Berlanjut', 'Dihentikan']

    def intern(lst, idx, v):
        if v not in idx:
            idx[v] = len(lst)
            lst.append(v)
        return idx[v]

    rows = []
    tag_counter = collections.Counter()
    stat = collections.Counter()
    inferred = collections.Counter()
    for i, b in enumerate(books):
        ms = members.get(i, [])
        raw_tags = []
        raw_genres = []
        likes = 0
        status = ''
        added = 0
        tpos = None
        chapters = 0
        infos = [b.get('info') or '']
        for si, pos, c in ms:
            raw_tags.extend(c.get('tropes') or [])
            if c.get('genre'):
                raw_genres.append(c['genre'])
            inf = c.get('info') or ''
            infos.append(inf)
            m = re.search(r'([\d.,]+)\s*suka', inf)
            if m:
                likes = max(likes, num(m.group(1)))
            st = (c.get('status') or '').strip()
            if st and not status:
                status = st
            m = re.search(r'Ditambahkan ke 52shuku:\s*(\d{1,2})\s*(\w{3})\w*\s*(\d{4})', inf)
            if m:
                mo = MONTHS.get(m.group(2).lower()[:3], 0)
                added = max(added, int(m.group(3)) * 10000 + mo * 100 + int(m.group(1)))
            if si == terbaru_si:
                tpos = pos if tpos is None else min(tpos, pos)
        if b.get('g'):
            raw_genres.append(b['g'])
        pages = 0
        for inf in infos:
            m = re.search(r'([\d.,]+)\s*halaman', inf)
            if m:
                pages = num(m.group(1))
                break
        if not pages:
            for inf in infos:
                m = re.search(r'([\d.,]+)\s*(?:chapters|bab)', inf, re.I)
                if m:
                    chapters = num(m.group(1))
                    break
        allinfo = ' '.join(infos).lower()
        if 'dihentikan' in allinfo:
            st_code = 2
        elif status.lower() in ('berjalan', 'berlanjut', 'ongoing') or 'masih berjalan' in allinfo:
            st_code = 1
        else:
            st_code = 0
        stat[statuses[st_code]] += 1

        tagset = []
        for t in raw_tags + raw_genres:
            ct = canon_tag(t, display_forms)
            if ct and ct not in tagset:
                tagset.append(ct)
        syn = SYN.get(b['id']) or S.get('synFallback', {}).get(b['id']) or ''
        title_all = (b.get('t') or '') + ' ' + (b.get('o') or '') + ' ' + ' '.join(b.get('alt') or [])
        if 'Kiamat' not in tagset and (KIAMAT_TITLE.search(title_all) or KIAMAT_SYN.search(syn)):
            tagset.append('Kiamat')
            inferred['Kiamat'] += 1
        if 'ABO' not in tagset and not NOT_ABO.search(' '.join(raw_tags)) and (ABO_TITLE.search(title_all) or ABO_SYN.search(syn)):
            tagset.append('ABO')
            inferred['ABO'] += 1
        if any(NOT_ABO.search(t) for t in raw_tags) and 'ABO' in tagset and not any(t.strip().lower() == 'abo' for t in raw_tags + raw_genres):
            tagset.remove('ABO')
        for t in tagset:
            tag_counter[t] += 1

        # newest: tanggal ditambahkan (YYYYMMDD) lalu posisi di rak terbaru; lainnya 0
        newest = 0
        if added:
            newest = added * 1000 + (999 - (tpos if tpos is not None else 500))
        elif tpos is not None:
            newest = 20261200 * 1000 + (999 - tpos)

        a = intern(authors, aidx, (b.get('a') or '').strip())
        g = intern(genres, gidx, (b.get('g') or '').strip())
        url = b.get('u') or ''
        if not url and b.get('x'):
            url = b['x'][0]
        sh = [[s[0], s[1]] for s in b.get('sh') or []]
        rows.append({
            't': b['t'], 'o': b.get('o') or '', 'a': a, 'g': g, 'p': pages, 'c': chapters,
            'l': likes, 'f': b.get('fav') or 0, 'st': st_code, 'tg': tagset, 'sh': sh,
            'u': url, 'sid': b['id'], 'n': newest, 'alt': b.get('alt') or [],
        })

    # buang tag yang hanya muncul sekali? tidak — semua tag tetap bisa dicari lewat "Lihat semua tag".
    tag_order = [t for t, _ in tag_counter.most_common()]
    for t in tag_order:
        intern(tags, tidx, t)
    out_rows = []
    for r in rows:
        row = [r['t'], r['o'], r['a'], r['g'], r['p'], r['l'], r['f'], r['st'],
               sorted(tidx[t] for t in r['tg']), r['sh'], r['u'], r['sid'], r['n']]
        extra = {}
        if r['c']:
            extra['c'] = r['c']
        if r['alt']:
            extra['alt'] = r['alt'][:3]
        row.append(extra)
        out_rows.append(row)
    data = {
        'v': 1,
        'tags': tags,
        'tagCounts': [tag_counter[t] for t in tags],
        'authors': authors,
        'genres': genres,
        'statuses': statuses,
        'shelves': [[s[0], s[1], s[2]] for s in shelves],
        'books': out_rows,
        'fields': ['title', 'orig', 'author', 'genre', 'pages', 'likes', 'fav', 'status', 'tags', 'shelves', 'url', 'synId', 'newest', 'extra'],
    }
    # Tag kurasi: Menyamar Jadi Laki-Laki (tokoh perempuan yang menyamar sebagai laki-laki).
    # Daftar URL disimpan di scripts/menyamar-jadi-laki-laki-urls.json agar tag tidak hilang saat indeks dibangun ulang.
    disguise_path = os.path.join(ROOT, 'scripts', 'menyamar-jadi-laki-laki-urls.json')
    if os.path.exists(disguise_path):
        disguise_urls = set(json.load(open(disguise_path, encoding='utf-8')))
        disguise_name = 'Menyamar Jadi Laki-Laki'
        if disguise_name not in tidx:
            intern(tags, tidx, disguise_name)
            data['tagCounts'].append(0)
        did = tidx[disguise_name]
        added = 0
        for row in data['books']:
            if row[10] in disguise_urls and did not in row[8]:
                row[8] = sorted(row[8] + [did])
                added += 1
        data['tagCounts'][did] = sum(1 for row in data['books'] if did in row[8])
        data['tags'] = tags

    # Tag kurasi: Tokoh Utama Seme / Top (tokoh utama adalah seme / gong / top, yaitu 主攻).
    # Daftar URL disimpan di scripts/tokoh-utama-seme-top-urls.json agar tag tidak hilang saat indeks dibangun ulang.
    seme_path = os.path.join(ROOT, 'scripts', 'tokoh-utama-seme-top-urls.json')
    if os.path.exists(seme_path):
        seme_urls = set(json.load(open(seme_path, encoding='utf-8')))
        seme_name = 'Tokoh Utama Seme / Top'
        if seme_name not in tidx:
            intern(tags, tidx, seme_name)
            data['tagCounts'].append(0)
        sid = tidx[seme_name]
        for row in data['books']:
            if row[10] in seme_urls and sid not in row[8]:
                row[8] = sorted(row[8] + [sid])
        data['tagCounts'][sid] = sum(1 for row in data['books'] if sid in row[8])
        data['tags'] = tags

    raw = json.dumps(data, ensure_ascii=False, separators=(',', ':')).encode('utf-8')
    with gzip.open(OUT, 'wb', compresslevel=9) as f:
        f.write(raw)
    rep = {
        'file': OUT, 'bytes': os.path.getsize(OUT), 'raw_bytes': len(raw),
        'novels': len(out_rows), 'shelves': len(shelves), 'tags': len(tags),
        'authors': len(authors), 'genres': len(genres), 'unmatched_cards': unmatched,
        'status': dict(stat), 'inferred_from_title_or_synopsis': dict(inferred),
        'with_pages': sum(1 for r in rows if r['p']), 'with_chapters_only': sum(1 for r in rows if not r['p'] and r['c']),
        'with_likes': sum(1 for r in rows if r['l']), 'favorites': sum(1 for r in rows if r['f']),
        'newest_marked': sum(1 for r in rows if r['n']),
    }
    print(json.dumps(rep, ensure_ascii=False))
    print('top tags:', ', '.join('%s (%d)' % (t, tag_counter[t]) for t in tag_order[:60]))

    def has(r, t):
        return t in r['tg']
    combo = [r for r in rows if r['p'] > 200 and has(r, 'Kiamat') and has(r, 'ABO')]
    combo_ge = [r for r in rows if r['p'] >= 200 and has(r, 'Kiamat') and has(r, 'ABO')]
    print('pages>200 & Kiamat & ABO:', len(combo), '| pages>=200:', len(combo_ge))
    print('Kiamat total', tag_counter['Kiamat'], 'ABO total', tag_counter['ABO'], 'Kiamat&ABO', sum(1 for r in rows if has(r, 'Kiamat') and has(r, 'ABO')))
    for r in sorted(combo, key=lambda r: -r['p'])[:10]:
        print('  ', r['p'], r['t'], '|', authors[r['a']], '|', ', '.join(r['tg'][:8]))


if __name__ == '__main__':
    main()
