# 开发期工具：按 Commons 文件名下载 ≤1920 宽缩略图，并输出 CREDITS 记录（用 curl，避开本机 Python 证书问题）
# 用法：python3 scripts/fetch_commons.py out_name.jpg "File title.jpg" [out_name2 title2 ...]
import json, re, subprocess, sys, urllib.parse, html

UA = "jiangsu-scroll-research/0.1 (educational interactive narrative)"
ALLOWED = ("CC0", "Public domain", "CC BY", "CC BY-SA", "PD")

def curl_json(url):
    import time
    for i in range(6):
        out = subprocess.run(["curl", "-s", "-A", UA, url], capture_output=True, text=True).stdout
        if out.strip().startswith("{"):
            return json.loads(out)
        time.sleep(5 * (i + 1))
    raise RuntimeError("Commons API 无有效响应: " + url)

def strip(s):
    return html.unescape(re.sub(r"<[^>]+>", "", s or "")).strip()

args = sys.argv[1:]
records = []
for i in range(0, len(args), 2):
    out_name, title = args[i], args[i + 1]
    params = {"action": "query", "titles": "File:" + title, "prop": "imageinfo", "iiprop": "url|extmetadata", "iiurlwidth": 1920, "format": "json"}
    d = curl_json("https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params))
    page = list(d["query"]["pages"].values())[0]
    ii = page["imageinfo"][0]
    m = ii["extmetadata"]
    lic = m.get("LicenseShortName", {}).get("value", "")
    artist = strip(m.get("Artist", {}).get("value", ""))
    ok = any(lic.startswith(a) for a in ALLOWED)
    thumb = ii.get("thumburl") or ii["url"]
    print(f"{out_name} <- {title} | {lic} | {artist} | ok={ok}")
    if not ok:
        print("  !! 许可不在白名单，跳过"); continue
    subprocess.run(["curl", "-s", "-L", "-A", UA, "-o", f"public/covers/{out_name}", thumb], check=True)
    records.append({"file": out_name, "title": title, "artist": artist, "license": lic, "page": ii["descriptionurl"]})
import os
LOG = "scripts/_credits_log.json"
old = json.load(open(LOG)) if os.path.exists(LOG) else []
byfile = {r["file"]: r for r in old}
for r in records: byfile[r["file"]] = r
json.dump(list(byfile.values()), open(LOG, "w"), ensure_ascii=False, indent=1)
