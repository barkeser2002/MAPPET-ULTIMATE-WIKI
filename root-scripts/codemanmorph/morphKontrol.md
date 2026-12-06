# codemanmorph.js — morphKontrol() (satır 382)

[← codemanmorph.js](index.md) · [← Master](../../wiki.md)

```javascript
// player_login (veya elle / baska tetikten): kayitli morph'u geri giydirir.
// - Morph yoksa ya da fred/alex modeli kayitli skini tasimiyorsa (Steve
//   gorunumu) kayitli morph geri giyilir.
// - Baska bir morph (or. phase morph) varsa dokunulmaz.
// - Kayit yoksa ve morph da yoksa zorunlu menu acilir.
// Girisin ilk saniyelerinde istemci hazir olsun diye 40 tick bekler,
// sonradan calistirilirsa hemen uygular.
function morphKontrol(c) {
    var p = oyuncuAl(c);
    if (!p) return;
    var oy = ad(p), yeniGiris = false;
    try { yeniGiris = Number(p.getTicks()) < 60; } catch (eT) {}
    if (!yeniGiris) { morphGeriYukle(c, p); return; }
    var kimlik = Date.now() + Math.random();
    KONTROL[oy] = kimlik;
    c.scheduleScript(CONFIG.girisGecikme, function (ev) {
        if (KONTROL[oy] !== kimlik) return;
        delete KONTROL[oy];
        var pl = null;
        try { pl = ev.getServer().getPlayer(oy); } catch (e) {}
        if (pl) morphGeriYukle(ev, pl);
    });
}
```
