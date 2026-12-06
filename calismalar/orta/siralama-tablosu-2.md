# Çalışma O8: Sunucu sıralama tablosu

[← Orta](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](siralama-tablosu.md) · [sonraki](siralama-tablosu-3.md)

## Çözüm

```javascript
var ANAHTAR = "siralama_v1", EN_COK = 10;

function tabloOku(c)
{
    var ham = String(c.getServer().getStates().getString(ANAHTAR));

    if (!ham) return [];

    try
    {
        var t = JSON.parse(ham);

        return Array.isArray(t) ? t : [];
    }
    catch (e) { return []; }
}

function ekle(c, ad, skor)
{
    var tablo = tabloOku(c), bulundu = false, i;

    for (i = 0; i < tablo.length; i++)
    {
        if (tablo[i].ad !== ad) continue;

        bulundu = true;

        if (skor > tablo[i].skor) { tablo[i].skor = skor; tablo[i].an = Date.now(); }
    }

    if (!bulundu) tablo.push({ ad: ad, skor: skor, an: Date.now() });

    tablo.sort(function (a, b) { return (b.skor - a.skor) || (a.an - b.an); });

    if (tablo.length > EN_COK) tablo.length = EN_COK;

    c.getServer().getStates().setString(ANAHTAR, JSON.stringify(tablo));

    for (i = 0; i < tablo.length; i++) if (tablo[i].ad === ad) return i + 1;

    return 0;
}
```
