# doom.js — tusRapor() (satır 1651)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Raporu oyuncuya (yoksa sunucu loguna) yazar. tablo = true: butun tuslari listeler.
function tusRapor(c, rapor, tablo)
{
    var p = null;

    try { p = c.getSubject(); if (p && !p.isPlayer()) p = null; } catch (err) { p = null; }

    var satir = [];
    var i;

    function yaz(m)
    {
        satir.push(m);
    }

    if (rapor.eklendi.length) yaz("\u00a7a" + rapor.eklendi.length + " tus kuruldu.");
    if (rapor.tasindi.length) yaz("\u00a7e" + rapor.tasindi.length + " tus yeni yerine tasindi.");

    for (i = 0; i < rapor.yedek.length; i++)
    {
        var y = rapor.yedek[i];

        yaz("\u00a7e" + fnAdi(y.fn) + ": \u00a7f" + tusEtiket(y.istek) + " \u00a77dolu" + (y.kimde ? " (" + y.kimde + ")" : "") +
            ", yerine \u00a7f" + tusEtiket(y.kod));
    }

    for (i = 0; i < rapor.atanamadi.length; i++) yaz("\u00a7c" + fnAdi(rapor.atanamadi[i]) + ": bos tus kalmadi (CFG.tusYedek'e tus ekle)");
    for (i = 0; i < rapor.silindi.length; i++) yaz("\u00a77" + fnAdi(rapor.silindi[i]) + " tusu kaldirildi");

    if (tablo)
    {
        var parca = [];

        for (var fn in CFG.tuslar)
        {
            if (rapor.plan.hasOwnProperty(fn)) parca.push("\u00a7f" + tusEtiket(rapor.plan[fn]) + " \u00a77" + fnAdi(fn));
        }

        yaz("\u00a77Tuslar: " + (parca.length ? parca.join("\u00a78, ") : "\u00a7cyok"));
    }

    if (!satir.length) return;

    for (i = 0; i < satir.length; i++)
    {
        if (p) p.send(CFG.onek + satir[i]);
        else print("[DOOM] " + satir[i].replace(/\u00a7./g, ""));
    }
}
```
