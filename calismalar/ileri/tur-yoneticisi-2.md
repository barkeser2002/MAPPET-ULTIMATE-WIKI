# Çalışma İ9: Tur yöneticisi (durum makinesi)

[← İleri](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](tur-yoneticisi.md) · [sonraki](tur-yoneticisi-3.md)

## Çözüm

```javascript
var ARENA = { x: 100, y: 65, z: 100 }, EN_AZ = 2;
var SURE = { sayim: 10, oyun: 180, bitis: 5 };

function tur()
{
    var t = mappet.get("tur_durum");

    if (!t) { t = { asama: "bekle", kalan: 0, oyuncular: [], saat: 0 }; mappet.set("tur_durum", t); }

    return t;
}

function katil(c)
{
    var p = c.getSubject(), t = tur();

    if (!p || !p.isPlayer()) return;
    if (t.asama !== "bekle" && t.asama !== "sayim") { p.send("§cTur sürüyor, bitince katıl."); return; }

    var ad = String(p.getName());

    if (t.oyuncular.indexOf(ad) === -1) t.oyuncular.push(ad);

    p.send("§aKatıldın. Oyuncu: §f" + t.oyuncular.length);

    if (Date.now() - t.saat > 3000) { t.saat = Date.now(); saat(c); }
}

function saat(c)
{
    var t = tur();

    t.saat = Date.now();
    t.oyuncular = t.oyuncular.filter(function (ad) { return c.getServer().isOnline(ad); });

    if (t.kalan > 0) t.kalan--;

    ASAMA[t.asama](c, t);

    if (t.asama === "bekle" && t.oyuncular.length === 0) { t.saat = 0; return; }

    c.scheduleScript(19, function (e) { saat(e); });      // içeriden 19 + 1 = 20 tick
}
```
