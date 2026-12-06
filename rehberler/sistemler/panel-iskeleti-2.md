# Rehber: Panel iskeleti: durum, çizim, işleyici

[← Büyük sistemler](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](panel-iskeleti.md) · [sonraki](panel-iskeleti-3.md)

```javascript
function handler(c)
{
    try { handlerIc(c); }
    catch (e)
    {
        try { c.getSubject().send("§c[Panel] " + e); } catch (e2) {}
        mappet.getLogger().error("[Panel] " + e);
    }
}

function handlerIc(c)
{
    var p = c.getSubject();

    if (!p) return;

    var uc = p.getUIContext();

    if (!uc) return;

    var st = durumAl(p);

    if (uc.isClosed()) { kapanis(p, st); return; }

    metinleriOku(st, uc);                        // metin kutularını duruma kopyalar

    var veri = veriYukle(c, p);                  // kalıcı veri
    var ctx = { kat: {} };                       // kirli katmanlar buraya işaretlenir
    var eylem = girdiyiCoz(p, st, uc);           // tıklama ya da düğme: eylem metni

    if (eylem) eylemUygula(c, p, st, veri, eylem, ctx);

    var bos = true;

    for (var k in ctx.kat) if (ctx.kat.hasOwnProperty(k)) bos = false;

    if (!bos) ciz(p, st, ctx.kat, uc, veri);

    durumYaz(p, st);
}
```

Sıra her zaman aynıdır: durumu yükle, girdiyi eyleme çevir, eylemi uygula, yalnızca işaretlenen katmanları çiz, durumu kaydet. İşleyici içinde yapılan değişiklikler oyuncuya kendiliğinden gider; `sendToPlayer` yalnızca zamanlanmış işlevlerde gerekir.

`girdiyiCoz` tıklamayı ya da basılan düğmeyi eylem metnine çevirir, bkz. [bölge tablosu](bolge-tablosu.md). `metinleriOku` için bkz. [bildirim ve taslak](bildirim-ve-taslak.md).

Dış sarmalayıcı (`try/catch`) şarttır. Dört bin satırlık scriptte bir yerde mutlaka hata çıkar; sarmalayıcı olmazsa menü sessizce donar ve oyuncu ne olduğunu anlamaz. Hata hem oyuncuya hem loga yazılır.

Kirli katman işaretleme küçük bir yardımcıyla okunur hale gelir:
