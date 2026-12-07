#!/usr/bin/env python3
"""IndexNow 로 새·바뀐 주소를 검색엔진에 바로 알린다(빙·네이버·얀덱스·Seznam 이 같은 신호를 공유).
구글은 IndexNow 를 쓰지 않는다 → 구글은 사이트맵(서치콘솔)으로.

키 파일: public/<키>.txt (내용 = 키). 배포된 뒤에 돌려야 검색엔진이 키 파일을 확인할 수 있다.

  python3 tools/indexnow.py                 # 사이트맵의 블로그 주소 전부(5개 언어)
  python3 tools/indexnow.py --all           # 사이트맵 전체
  python3 tools/indexnow.py URL [URL ...]   # 지정한 주소만
"""
import json, re, sys, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
HOST = "menewsoft.com"
KEY = next(p.stem for p in (ROOT / "public").glob("*.txt") if re.fullmatch(r"[0-9a-f]{32}", p.stem))

def sitemap_urls():
    urls = []
    for f in sorted((ROOT / "dist").glob("sitemap-*.xml")):
        if f.name == "sitemap-index.xml": continue
        urls += re.findall(r"<loc>([^<]+)</loc>", f.read_text())
    return urls

args = sys.argv[1:]
if args and args[0] != "--all":
    urls = args
else:
    urls = sitemap_urls()
    if not args: urls = [u for u in urls if "/blog/" in u]
body = json.dumps({"host": HOST, "key": KEY, "keyLocation": f"https://{HOST}/{KEY}.txt", "urlList": urls[:10000]}).encode()
for ep in ["https://api.indexnow.org/indexnow", "https://searchadvisor.naver.com/indexnow"]:
    try:
        r = urllib.request.urlopen(urllib.request.Request(ep, data=body, headers={"Content-Type": "application/json; charset=utf-8"}), timeout=30)
        print(ep, r.status, len(urls), "URL")
    except urllib.error.HTTPError as e:
        print(ep, e.code, e.read()[:200])
