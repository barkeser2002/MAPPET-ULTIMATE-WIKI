# Örnek: Oyuncu istatistikleri

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](oyuncu-istatistik.md) · [sonraki](oyuncu-istatistik-3.md)

## Kod (devam)

```javascript
// Kayıtta eksik alan olsa da her zaman bütün alanları dolu nesne döndürür
function oku(p)
{
    var v = {}, d = {};

    try { v = yukselt(JSON.parse(String(p.getStates().getString(KAYIT)) || "{}")); }
    catch (e) { mappet.getLogger().error("istatistik okunamadi: " + p.getName()); }

    for (var k in BOS) d[k] = typeof v[k] === "number" ? v[k] : BOS[k];

    return d;
}

// Eski sürüm kaydı yeni biçime çevir
function yukselt(v)
{
    if (v.surum === undefined && v.kirilan !== undefined) v.kirma = v.kirilan;     // sürüm 1'de alanın adı farklıydı

    v.surum = SURUM;

    return v;
}

// Bellekteki sayaç: her blokta JSON yazmamak için
function say(p, alan)
{
    var a = "istat." + p.getUniqueId(), s = mappet.get(a) || {};

    s[alan] = (s[alan] || 0) + 1;
    mappet.set(a, s);
}

function kaydet(p)
{
    var a = "istat." + p.getUniqueId(), s = mappet.get(a);

    if (!s) return;

    var d = oku(p);

    for (var k in s) d[k] += s[k];

    p.getStates().setString(KAYIT, JSON.stringify(d));
    mappet.set(a, null);
}

function kirma(c)
{
    var p = c.getSubject();

    if (p && p.isPlayer()) say(p, "kirma");
}

function olum(c)
{
    var p = c.getSubject(), katil = c.getObject();                 // düşme, boğulma ve /kill'de katil null

    if (p && p.isPlayer()) say(p, "olum");
    if (katil && katil.isPlayer() && !katil.isSame(p)) say(katil, "oyuncuOldurme");
}

function oldurme(c)
{
    var katil = c.getObject();

    if (katil && katil.isPlayer()) say(katil, "oldurme");
}
```
