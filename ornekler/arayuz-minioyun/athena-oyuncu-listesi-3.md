# Örnek: Athena oyuncu listesi

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](athena-oyuncu-listesi-2.md) · [sonraki](athena-oyuncu-listesi-4.md)

## Kod (devam)

```javascript
// Düğmeler bir kez çizilir; sayfa değişince yalnızca yazıları değişir
function doldur(c, p)
{
    var ui = p.getAthenaUI(), s = oku(p), liste = adlar(c);
    var son = Math.max(0, Math.ceil(liste.length / SATIR) - 1);

    s.sayfa = Math.max(0, Math.min(son, s.sayfa));
    yaz(p, s);

    for (var i = 0; i < SATIR; i++)
    {
        var ad = liste[s.sayfa * SATIR + i] || "";

        ui.text("s_" + i, ad === "" ? "-" : (ad === s.secili ? "> " + ad : ad));
    }

    ui.text("sayfa", (s.sayfa + 1) + " / " + (son + 1));

    var o = s.secili === "" ? null : c.getServer().getPlayer(s.secili);

    ui.text("b_ad", o ? s.secili : "Çevrimdışı");
    ui.text("b_0", o ? "Can: " + Math.ceil(o.getHp()) + " / " + Math.ceil(o.getMaxHp()) : "");
    ui.text("b_1", o ? "Seviye: " + o.getXpLevel() : "");
    ui.text("b_2", o ? "Kip: " + (KIPLER[o.getGameMode()] || "?") : "");
    ui.text("b_3", o ? "Uzaklık: " + uzaklik(p, o) : "");
}

function uzaklik(p, o)
{
    if (o.getDimension() !== p.getDimension()) return "başka boyutta";

    var a = p.getPosition(), b = o.getPosition();
    var dx = a.x - b.x, dy = a.y - b.y, dz = a.z - b.z;

    return Math.round(Math.sqrt(dx * dx + dy * dy + dz * dz)) + " blok";
}
```
