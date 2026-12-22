"""Yerel site: önce kökte python3 tools/site/uret.py --aramasiz, sonra bu. http://localhost:8130/bootcamp/panel-ve-ilk-calistirma.html"""
import http.server,os
K=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')
class S(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory=K+'/_site',**k)
    def translate_path(s,p):
        if '/bootcamp/anlatim/' in p: return K+p.split('?')[0]
        return super().translate_path(p)
    def log_message(s,*a): pass
    def end_headers(s): s.send_header('Cache-Control','no-store'); super().end_headers()
http.server.ThreadingHTTPServer(('',8130),S).serve_forever()
