# Proje P1: Hafıza oyunu

[← Projeler](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/7 · [önceki](hafiza-oyunu.md) · [sonraki](hafiza-oyunu-3.md)

## Adım 1: durum ve karıştırma

```javascript
var SEMBOL = ["§cA", "§6B", "§eC", "§aD", "§bE", "§9F", "§dG", "§fH"];
var BEKLE = 16;                                   // eşleşmeyen çift kaç tick açık kalsın

function yeniOyun(jeton)
{
    var kart = [], es = [], i;

    for (i = 0; i < 16; i++) { kart.push(Math.floor(i / 2)); es.push(0); }

    for (i = 15; i > 0; i--)                      // Fisher-Yates karıştırma
    {
        var j = Math.floor(Math.random() * (i + 1)), t = kart[i];

        kart[i] = kart[j];
        kart[j] = t;
    }

    return { kart: kart, es: es, acik: [], hamle: 0, bulunan: 0, jeton: jeton + 1 };
}

function yukle(ad)
{
    var ham = mappet.get("hafiza.s." + ad);

    if (!ham) return null;

    try { return JSON.parse(String(ham)); } catch (e) { return null; }
}

function kaydet(ad, s) { mappet.set("hafiza.s." + ad, JSON.stringify(s)); }
```

Karıştırma sondan başa yürür ve her kartı kendisinden önceki rastgele bir kartla değiştirir. `sort` içine `Math.random` koymak dengeli karıştırmaz; bunu kullan.
