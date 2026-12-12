#!/usr/bin/env python3
"""Submit all sitemap URLs to IndexNow (Bing / Seznam / Naver / Yandex).

Run ONCE AFTER the Hostinger deploy is live — the key file
https://gaurikrit.com/<KEY>.txt must return 200 first, or the submission
is rejected. Bing (which powers ChatGPT/Copilot search surfaces) then
crawls the submitted URLs within minutes instead of weeks.

Reads the key from public/<hex>.txt and the URL list from
https://gaurikrit.com/sitemap.xml (so always run it against the LIVE
site). Usage:  python3 scripts/indexnow_submit.py
"""
import json, re, sys, urllib.request

SITEMAP = 'https://gaurikrit.com/sitemap.xml'
KEY_LOCATION = 'https://gaurikrit.com/{key}.txt'
ENDPOINT = 'https://api.indexnow.org/indexnow'

def main():
    import glob, os
    keys = [os.path.basename(p)[:-4] for p in
            glob.glob(os.path.join(os.path.dirname(__file__), '..', 'public', '*.txt'))
            if len(os.path.basename(p)) == 36 and all(c in '0123456789abcdef' for c in os.path.basename(p)[:-4])]
    if len(keys) != 1:
        sys.exit(f'expected exactly one IndexNow key file in public/, found: {keys}')
    key = keys[0]

    xml = urllib.request.urlopen(SITEMAP, timeout=30).read().decode()
    urls = re.findall(r'<loc>([^<]+)</loc>', xml)
    if not urls:
        sys.exit('no <loc> URLs found — is the live sitemap reachable?')

    host = re.sub(r'^https?://', '', urls[0].rstrip('/')).split('/')[0]
    payload = {
        'host': host,
        'key': key,
        'keyLocation': KEY_LOCATION.format(key=key),
        'urlList': urls,
    }
    req = urllib.request.Request(
        ENDPOINT,
        data=json.dumps(payload).encode(),
        headers={'Content-Type': 'application/json; charset=utf-8'},
        method='POST')
    with urllib.request.urlopen(req, timeout=30) as resp:
        print('HTTP', resp.status, '(200/202 = accepted)')
    print(f'submitted {len(urls)} URLs with key {key[:8]}…')

if __name__ == '__main__':
    main()
