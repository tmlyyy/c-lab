"""Exercise the production module worker over HTTP with the Pages CSP."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright
import os, sys
from editor_checks import check_editor, check_statements

os.chdir(Path(__file__).resolve().parents[1]/'dist')
policies = {}
for line in Path('_headers').read_text().splitlines():
    if line.startswith('/'):
        route = line
    elif line.strip().startswith('Content-Security-Policy:'):
        policies[route] = line.split(': ',1)[1]

class Handler(SimpleHTTPRequestHandler):
    def end_headers(self):
        if self.path in policies:
            self.send_header('Content-Security-Policy',policies[self.path])
        self.send_header('X-Content-Type-Options','nosniff')
        super().end_headers()

    def log_message(self,*args):
        pass

def run(page,code,exercise='lab_ready'):
    return page.evaluate("""([code,id]) => new Promise((resolve,reject)=>{
      const worker = new Worker('/compiler-worker.mjs',{type:'module'});
      let timer, result;
      function finish(value) { clearTimeout(timer); worker.terminate(); resolve(value); }
      function watch(ms) { clearTimeout(timer); timer=setTimeout(()=>finish({key:'timeout'}),ms); }
      watch(60000);
      worker.onerror=e=>finish({key:'workerError',detail:e.message});
      worker.onmessage=({data:m})=>{
        if(m.type==='phase') watch(22000);
        if(m.type==='caseStart') watch(2400);
        if(m.type==='caseResult') result=m.result;
        if(m.type==='error') finish(m);
        if(m.type==='done') finish(result);
      };
      worker.postMessage({code,id,indexes:[0]});
    })""",[code,exercise])

with ThreadingHTTPServer(('127.0.0.1',0), Handler) as server, sync_playwright() as pw:
    Thread(target=server.serve_forever,daemon=True).start()
    for engine in (pw.chromium, pw.firefox, pw.webkit):
        if len(sys.argv) > 1 and engine.name != sys.argv[1]:
            continue
        browser = engine.launch()
        url = f'http://127.0.0.1:{server.server_port}/'
        for mobile in (False, True):
            check_editor(browser, url, mobile)
        page = browser.new_page()
        errors = []
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.goto(f'http://127.0.0.1:{server.server_port}/')
        norm = page.evaluate("""source => new Promise(resolve => {
          const w = new Worker('/norm-worker.mjs', {type:'module'});
          const timer = setTimeout(() => finish('timeout'), 60000);
          function finish(m) { clearTimeout(timer); w.terminate(); resolve(m); }
          w.onerror = e => finish(e.message);
          w.onmessage = e => finish(e.data);
          w.postMessage({id:1, filename:'lab_ready.c', source});
        })""", Path('../tests/solutions/lab_ready.c').read_text())
        assert isinstance(norm,dict) and norm.get('diagnostics') == [], norm
        assert run(page,' ' * 65537)['key']=='sourceLimit'
        assert run(page,'int main(void){return );}')['key']=='compilationError'
        assert run(page,'#include <stdio.h>\nint main(void){puts("A");}')['key']=='forbiddenCalls'
        assert run(page,'void spare_slots(void){}','spare_slots')['key']=='compilationError'
        assert run(page,'int main(void){for(;;){}}')['key']=='timeout'
        assert run(page,Path('../tests/solutions/lab_ready.c').read_text())['passed']
        check_statements(page)
        assert not errors, errors
        print(engine.name, browser.version, 'passed')
        browser.close()
    server.shutdown()
