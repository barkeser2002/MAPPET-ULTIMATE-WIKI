# ceo_rulet_tek.js — deliver() (satır 141)

[← ceo_rulet_tek.js](index.md) · [← Master](../../wiki.md)

```javascript
// Before giveItem, persist 'delivering': API exceptions are ambiguous, never retry blindly.
function deliver(c,p,r) {
    if(r.status!=='pending')return;
    var reward=odulEsyasi(ODULLER[r.prize],c);
    r.status='delivering';save(p,r);
    try {p.giveItem(reward,true,true);}
    catch(e){r.status='quarantine';save(p,r);p.send('§cOdul teslim durumu belirsiz. Yetkili kontrolu gerekli: '+r.id);return;}
    r.status='done';save(p,r);
    var o=ODULLER[r.prize];
    p.send(o.ad+' §7» '+o.mesaj);
    sound(p,o.ses,1);
    if(o.ozel==='ceo')p.send('§6CEO posteri senin! Tanisma dugmesi ekranda. Hayir dersen kimse ucmuyor.');
}
```
