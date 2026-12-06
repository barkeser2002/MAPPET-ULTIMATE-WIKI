# codemanskilltree.js — resetall() (satır 2069)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function resetall(c) {
    var p = c.getSubject();
    if (oyuncuMu(p) && !yoneticiMi(p)) { mesaj(p, "Tum kan agacini yikacak yetkin yok..."); return; }
    var ss = sunucuStates(c);
    if (!ss) return;
    ss.setNumber(SS_EPOCH, sNum(ss, SS_EPOCH, 0) + 1);
    var liste = null;
    try { liste = c.getServer().getAllPlayers(); } catch (e) {}
    for (var i = 0; liste && i < liste.size(); i++) {
        var op = liste.get(i);
        hazirla(c, op);
        mesaj(op, "Tum fanilerin yetenek agaci sifirlandi.", { t: "hata", b: "KADIM YIKIM" });
        arayuzAciksaYenile(c, op);
    }
    if (oyuncuMu(p)) mesaj(p, "Cevrimdisi oyuncular girdiklerinde sifirlanacak.");
}
```
