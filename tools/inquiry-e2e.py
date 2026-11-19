"""앱·웹 창업 개발문의(/board/inquiry/) — 로그인 뒤 운영자 화면까지 눌러 보는 검사 (2026-11-19).

실행: cd ~/techdecode && npm run build && npm run board:inquiry-e2e
에뮬레이터(auth·firestore)에 **운영자 UID 와 같은 계정**을 만들어 로그인한다. 운영 DB 는 건드리지 않는다
(board.js 는 localhost + ?emu=1 일 때만 에뮬레이터에 붙는다).
  ① 익명으로 폼을 내면 완료 상자가 뜨고 문의가 저장된다
  ② 비로그인·일반 사용자에겐 받은 문의 목록이 안 보이고, 데이터도 안 온다
  ③ 운영자로 로그인하면 목록·연락처가 보이고, 상태 변경·삭제가 실제로 된다
"""
import json, subprocess, sys, tempfile, threading, time, urllib.request
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import websocket

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
PORT, DBG = 4404, 9338
ADMIN_UID = "wj7sXdNgssea8DqOSYK23XgX0Pq1"
AUTH = "http://127.0.0.1:9099/identitytoolkit.googleapis.com/v1"
FS = "http://127.0.0.1:8085/v1/projects/menewsoft-board/databases/(default)/documents"

def post(url, body, owner=True):
    h = {"Content-Type": "application/json"}
    if owner: h["Authorization"] = "Bearer owner"
    return json.loads(urllib.request.urlopen(urllib.request.Request(url, json.dumps(body).encode(), h, method="POST")).read())

def fs_list():
    r = json.loads(urllib.request.urlopen(urllib.request.Request(FS + "/inquiries", headers={"Authorization": "Bearer owner"})).read())
    return r.get("documents", [])

# 계정: 운영자(UID 고정) · 일반 사용자
post(f"{AUTH}/projects/menewsoft-board/accounts", {"localId": ADMIN_UID, "email": "admin@example.com", "password": "test1234"})
post(f"{AUTH}/projects/menewsoft-board/accounts", {"localId": "user1", "email": "user1@example.com", "password": "test1234"})

class H(SimpleHTTPRequestHandler):
    def __init__(s, *a, **k): super().__init__(*a, directory=str(DIST), **k)
    def log_message(s, *a): pass
threading.Thread(target=ThreadingHTTPServer(("127.0.0.1", PORT), H).serve_forever, daemon=True).start()

prof = tempfile.mkdtemp(prefix="inq-e2e-")
proc = subprocess.Popen([CHROME, "--headless=new", f"--remote-debugging-port={DBG}", "--remote-allow-origins=*",
                         "--no-first-run", f"--user-data-dir={prof}", "about:blank"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
checks = []
def ok(name, cond): checks.append((name, bool(cond))); print(("  OK   " if cond else "  FAIL ") + name)
try:
    for _ in range(60):
        try: urllib.request.urlopen(f"http://127.0.0.1:{DBG}/json", timeout=1); break
        except Exception: time.sleep(0.25)
    page = next(t for t in json.loads(urllib.request.urlopen(f"http://127.0.0.1:{DBG}/json").read()) if t["type"] == "page")
    ws = websocket.create_connection(page["webSocketDebuggerUrl"], origin="http://127.0.0.1", suppress_origin=True)
    n = [0]; errors = []
    def send(m, p=None):
        n[0] += 1; ws.send(json.dumps({"id": n[0], "method": m, "params": p or {}}))
        while True:
            r = json.loads(ws.recv())
            if r.get("id") == n[0]: return r
            if r.get("method") == "Runtime.exceptionThrown": errors.append(r["params"]["exceptionDetails"].get("text"))
    def ev(e, wait=0):
        time.sleep(wait)
        return send("Runtime.evaluate", {"expression": e, "returnByValue": True, "awaitPromise": True, "userGesture": True}).get("result", {}).get("result", {}).get("value")
    def typ(i, v): ev(f"document.getElementById('{i}').focus()"); send("Input.insertText", {"text": v})
    send("Runtime.enable"); send("Page.enable"); send("Network.enable"); send("Network.setCacheDisabled", {"cacheDisabled": True})
    send("Page.navigate", {"url": f"http://127.0.0.1:{PORT}/board/inquiry/?emu=1"}); time.sleep(5)

    print("■ 익명 문의")
    ok("에뮬레이터에 붙었다", ev("!!window.__emuOn"))
    ok("비로그인엔 받은 문의 목록이 숨어 있다", ev("document.getElementById('adminBox').hidden"))
    typ("name", "행복분식"); typ("contact", "010-0000-1234"); typ("biz", "분식"); typ("body", "포장 주문 앱이 필요해요")
    ev("document.querySelector('input[name=plat][value=web]').click()")
    ev("document.getElementById('submitBtn').click()"); time.sleep(3)
    ok("완료 상자가 뜬다", ev("!document.getElementById('doneBox').hidden"))
    docs = fs_list()
    ok("문의 1건이 저장됐다", len(docs) == 1)
    f = docs[0]["fields"] if docs else {}
    ok("칸이 제대로 들어갔다(연락처·플랫폼·상태)", f.get("contact", {}).get("stringValue") == "010-0000-1234"
       and [v["stringValue"] for v in f.get("platforms", {}).get("arrayValue", {}).get("values", [])] == ["android", "web"]
       and f.get("status", {}).get("stringValue") == "new")
    ev("document.getElementById('againBtn').click()"); time.sleep(0.5)
    ok("'다른 문의 남기기'로 폼이 다시 열린다", ev("!document.getElementById('inqForm').hidden"))

    print("■ 일반 사용자")
    ev("window.__emuSignIn('user1@example.com','test1234')"); time.sleep(3)
    ok("일반 사용자에겐 목록이 안 보인다", ev("document.getElementById('adminBox').hidden"))
    ok("일반 사용자 화면에 연락처가 없다", not ev("document.body.innerText.includes('010-0000-1234')"))
    ev("document.getElementById('adminLogout').click()"); time.sleep(2)

    print("■ 운영자")
    ev("window.__emuSignIn('admin@example.com','test1234')"); time.sleep(4)
    ok("운영자 로그인 표시", "운영자로 로그인됨" in (ev("document.getElementById('adminAuth').innerText") or ""))
    ok("받은 문의 목록이 보인다", ev("!document.getElementById('adminBox').hidden"))
    ok("문의 1건과 연락처가 보인다", ev("document.querySelectorAll('.bd-inq-item').length") == 1 and ev("document.getElementById('inqList').innerText.includes('010-0000-1234')"))
    ok("건수 표시", "새 문의 1건" in (ev("document.getElementById('inqCount').innerText") or ""))
    ev("(()=>{const s=document.querySelector('select[data-act=status]');s.value='contacted';s.dispatchEvent(new Event('change',{bubbles:true}));return 1})()"); time.sleep(2)
    ok("상태 '연락함'으로 바뀌어 저장된다", fs_list()[0]["fields"]["status"]["stringValue"] == "contacted")
    ev("window.confirm=()=>true; document.querySelector('button[data-act=del]').click()"); time.sleep(3)
    ok("삭제하면 DB 에서 사라진다", len(fs_list()) == 0)
    ok("삭제 뒤 '아직 받은 문의가 없습니다'", "아직 받은 문의가 없습니다" in (ev("document.getElementById('inqList').innerText") or ""))
    ok("잡히지 않은 예외 없음", not errors)
    if errors: print("   ", errors[:3])
finally:
    proc.terminate()
bad = [c for c in checks if not c[1]]
print(f"\n{'⛔' if bad else '✅'} {len(checks) - len(bad)}건 통과 / {len(bad)}건 실패")
sys.exit(1 if bad else 0)
