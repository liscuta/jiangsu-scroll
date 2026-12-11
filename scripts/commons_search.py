# 开发期工具：搜 Wikimedia Commons 候选图（用 curl，避开本机 Python 证书问题）
import json, subprocess, sys, time, urllib.parse

UA = "jiangsu-scroll-research/0.1 (educational interactive narrative)"

def api(params):
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params)
    out = subprocess.run(["curl", "-s", "-A", UA, url], capture_output=True, text=True).stdout
    return json.loads(out) if out.strip().startswith("{") else {}

def search(q, limit=8):
    d = api({"action": "query", "generator": "search", "gsrsearch": q + " filetype:bitmap", "gsrnamespace": 6, "gsrlimit": limit,
             "prop": "imageinfo", "iiprop": "url|size|extmetadata", "format": "json"})
    print("==", q)
    for p in d.get("query", {}).get("pages", {}).values():
        ii = p["imageinfo"][0]; m = ii["extmetadata"]
        print(" ", p["title"], "|", ii["width"], "x", ii["height"], "|", m.get("LicenseShortName", {}).get("value"))

for q in sys.argv[1:]:
    search(q)
    time.sleep(1.5)
