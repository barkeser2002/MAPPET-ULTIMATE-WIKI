# codemanskilltree.js — satinAl() (satır 1919)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function satinAl(c, p, v) {
    var n = BYID[v.sec];
    if (!n || v.acik[n.id]) return false;
    if (!gerekTamam(n, v)) {
        var g = [];
        for (var i = 0; i < n.ata.length; i++) if (!v.acik[n.ata[i]]) g.push(BYID[n.ata[i]].ad);
        mesaj(p, "Once uyandir: " + g.join(", "), { t: "hata", b: "KAPI ACILMADI" });
        ses(p, "minecraft:block.note.bass", 0.6);
        return false;
    }
    if (v.puan < n.mal) {
        mesaj(p, "Gereken " + n.mal + " puan, sende " + v.puan + " var.", { t: "hata", b: "KANIN YETMIYOR" });
        ses(p, "minecraft:block.note.bass", 0.6);
        return false;
    }
    v.puan -= n.mal;
    v.liste.push(n.id);
    v.acik[n.id] = true;
    veriYaz(c, p, v);
    stYaz(p, ST.sec, n.id);
    if (n.tur === "apex") ses(p, "minecraft:ui.toast.challenge_complete", 0.8);
    else ses(p, "minecraft:entity.player.levelup", n.tur === "ult" ? 0.6 : 0.8);
    var zirve = n.tur === "apex" || (n.tur === "skill" && n.tier === 9);
    if (zirve) zirveSinema(p, n.tur === "apex" ? TEMA.altin : dugumRenk(n));
    else parlama(p, dugumRenk(n));
    mesaj(p, n.ad + " bedenine isledi. Kalan puan: " + v.puan,
        { t: "ok", b: n.tur === "apex" ? "ZIRVEYE ULASTIN" : "MUHUR UYANDI", n: n.id });
    return true;
}
```
