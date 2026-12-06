# codemankasilma.js — geriSayimBaslat() (satır 196)

[← codemankasilma.js](index.md) · [← Master](../../wiki.md)

```javascript
// Menu acikken saniyede bir sayaci gunceller; menu kapaninca durur.
function geriSayimBaslat(c, p) {
    var oyuncu = ad(p), kimlik = Date.now() + Math.random();
    SAYAC[oyuncu] = kimlik;
    var tik = function (ev) {
        if (SAYAC[oyuncu] !== kimlik) return;
        ssAl(ev);
        var pl = null;
        try { pl = ev.getServer().getPlayer(oyuncu); } catch (e) {}
        var uc = null;
        try { uc = pl ? pl.getUIContext() : null; } catch (e2) {}
        if (!uc || uc.isClosed() || !guncelle(uc, pl)) { delete SAYAC[oyuncu]; return; }
        uc.sendToPlayer();
        if (kalanSn(pl) > 0) ev.scheduleScript(20, tik);
        else delete SAYAC[oyuncu];
    };
    c.scheduleScript(20, tik);
}
```
