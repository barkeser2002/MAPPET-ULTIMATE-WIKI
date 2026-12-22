# ceo_rulet_tek.js — recover() (satır 153)

[← ceo_rulet_tek.js](index.md) · [← Master](../../wiki.md)

```javascript
function recover(c) {
    var p=player(c);if(!p)return;
    var r=load(p);if(!r)return;
    if(r.status==='quarantine'||r.status==='delivering') {p.send('§cOdul teslim kaydi inceleme bekliyor: '+r.id);return;}
    if(r.status==='pending')deliver(c,p,r);
}
```
