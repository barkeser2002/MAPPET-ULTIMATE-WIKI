# asdasdasdad.js — uygulaHedeflere() (satır 729)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

```javascript
function uygulaHedeflere(c, p, ef, y, herkes) {
    var st = PS(p);
    var hl = hedefler(c, p, herkes);
    if (hl.length === 0) return herkes ? "§cSenden başka oyuncu yok." : "§cÖnce soldan bir oyuncu seç.";
    if (herkes && herkesOnay(st, "uygula_" + ef.id))
        return "§eBu efekt §lHERKESE §r§e(" + hl.length + " oyuncu) uygulanacak. Onaylamak için " + Math.round(AYAR.onayMs / 1000) + " sn içinde tekrar bas.";
    var ok = 0, son = "";
    for (var i = 0; i < hl.length; i++) {
        var e = uygula(c, p, hl[i], ef, y);
        if (e === "") ok++; else son = e;
    }
    if (ok === 0) return "§c" + son;
    return "§a" + ef.ad + " uygulandı: " + (herkes ? ok + " oyuncu" : hl[0].getName()) + " (" + YOG_AD[y] + ")";
}
```
