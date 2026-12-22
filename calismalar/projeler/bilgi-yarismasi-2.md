# Proje P5: Sohbette bilgi yarışması

[← Projeler](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](bilgi-yarismasi.md) · [sonraki](bilgi-yarismasi-3.md)

## Adım 1: sorular ve durum

```javascript
var SORULAR = [
    { s: "Elmas cevherini kırmak için en az hangi kazma gerekir?", c: ["demir", "demir kazma"] },
    { s: "Kaç obsidyenle en küçük Nether kapısı yapılır?", c: ["10", "on"] },
    { s: "Creeper hangi hayvandan kaçar?", c: ["kedi", "oselo", "ocelot"] },
    { s: "Bir gün kaç dakika sürer?", c: ["20", "yirmi"] },
    { s: "Fırında cam yapmak için ne eritilir?", c: ["kum", "sand"] },
    { s: "Ender ejderhası ölünce ne bırakır?", c: ["yumurta", "ejderha yumurtası"] }
];

var SORU_SAYISI = 5, SURE_TICK = 400, ARA_TICK = 80;

function durum() { return mappet.get("yarisma"); }

function karistir(dizi)
{
    var t = dizi.slice();

    for (var i = t.length - 1; i > 0; i--)
    {
        var j = Math.floor(Math.random() * (i + 1)), g = t[i];

        t[i] = t[j];
        t[j] = g;
    }

    return t;
}
```

Her sorunun birden çok kabul edilen cevabı var. Oyuncu "20" da yazar "yirmi" de; bunu düşünmeyen yarışma ilk turda tartışma çıkarır.
