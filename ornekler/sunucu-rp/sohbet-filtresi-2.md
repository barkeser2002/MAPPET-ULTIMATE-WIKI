# Örnek: Sohbet filtresi

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](sohbet-filtresi.md) · [sonraki](sohbet-filtresi-3.md)

## Kod (devam)

```javascript
var ADRES = /([a-z0-9-]+\.)+(com|net|org|gg|io|xyz|me|tr)\b|\b\d{1,3}(\.\d{1,3}){3}\b/g;
var HARF = { "ç": "c", "ğ": "g", "ı": "i", "ö": "o", "ş": "s", "ü": "u", "â": "a", "î": "i", "û": "u", "0": "o", "1": "i", "3": "e", "4": "a", "5": "s", "7": "t", "@": "a", "$": "s" };

function tekle(s)
{
    return s.replace(/(.)\1+/g, "$1");
}

// "KÖÖÖTÜ" ve "k0tu" aynı yazıma iner. "İ" küçültülünce i ve ayrı bir nokta (\u0307) olur, noktayı at
function sade(s)
{
    return tekle(s.toLowerCase().replace(/\u0307/g, "").replace(/[çğıöşüâîû013457@$]/g, function (h) { return HARF[h]; }));
}

// "selam,kotu" iki kelimedir; "k.o.t.u" ve "k ö t ü" tek kelime sayılır
function kelimeler(m)
{
    var duz = sade(m), sonuc = duz.split(/[^a-z]+/), tek = "";

    sonuc.concat("").forEach(function (s)
    {
        if (s.length === 1) { tek += s; return; }

        // "!b k ö t ü" için "bkotu" yetmez: her harften başlayan hâlini de ekle
        for (; tek.length > 1; tek = tek.slice(1)) sonuc.push(tekle(tek));

        tek = "";
    });

    duz.split(/\s+/).forEach(function (s) { sonuc.push(tekle(s.replace(/[^a-z]/g, ""))); });

    return sonuc;
}

function kotuMu(m)
{
    var hepsi = kelimeler(m);

    return YASAK.some(function (y)
    {
        var kok = sade(y.replace("*", "")), ekli = y.slice(-1) === "*";

        return hepsi.some(function (k) { return ekli ? k.indexOf(kok) === 0 : k === kok; });
    });
}

function adresVar(m)
{
    return (m.toLowerCase().match(ADRES) || []).some(function (a)
    {
        return !IZINLI_ADRES.some(function (z) { return a === z || a.slice(-z.length - 1) === "." + z; });
    });
}
```
