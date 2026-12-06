# Çalışma İ2: Bağışıklık ve süre tablosu

[← İleri](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](bagisiklik-tablosu.md) · [sonraki](bagisiklik-tablosu-3.md)

## Çözüm

```javascript
var SURELER = {
    dondur:   { "*": 100, muhafiz: 40, usta: 0 },
    kor:      { "*": 200, golge: 0 },
    yavaslat: { "*": 300 }
};

var ETKILER = {
    dondur: function (c, hedef, sure)
    {
        var hp = hedef.getPosition(), ad = String(hedef.getName()), bitis = Date.now() + sure * 50;

        hedef.lockPosition(hp.x, hp.y, hp.z);
        hedef.getStates().setNumber("don_bitis", bitis);
        c.scheduleScript(sure, function (e) { coz(e, ad, bitis); });
    },
    kor: function (c, hedef, sure) { hedef.applyPotion(mappet.getPotion("blindness"), sure, 0, false); },
    yavaslat: function (c, hedef, sure) { hedef.applyPotion(mappet.getPotion("slowness"), sure, 2, false); }
};

function etkiSuresi(yetenek, hedef)
{
    var satir = SURELER[yetenek];

    if (!satir) return 0;

    var grup = String(hedef.getStates().getString("grup"));

    return satir.hasOwnProperty(grup) ? satir[grup] : satir["*"];
}
```

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var yetenek = String(c.getValue("yetenek") || "");

    if (!SURELER[yetenek] || !ETKILER[yetenek])
    {
        p.send("§cEşya ayarı eksik ya da yanlış: yetenek = \"" + yetenek + "\"");

        return;
    }

    var hedef = bakilanOyuncu(p);

    if (!hedef) { p.sendActionBar("§7Bir oyuncuya bakmıyorsun."); return; }

    var sure = etkiSuresi(yetenek, hedef);

    if (sure <= 0) { p.sendActionBar("§7" + hedef.getName() + " bundan etkilenmiyor."); return; }

    ETKILER[yetenek](c, hedef, sure);
    p.sendActionBar("§a" + yetenek + ": " + hedef.getName() + " §7(" + (sure / 20) + " sn)");
}
```
