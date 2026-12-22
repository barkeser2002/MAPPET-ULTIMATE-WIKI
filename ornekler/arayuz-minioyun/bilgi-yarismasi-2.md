# Örnek: Bilgi yarışması

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](bilgi-yarismasi.md) · [sonraki](bilgi-yarismasi-3.md)

## Kod

```javascript
// BİLGİ YARIŞMASI - Süreli, çoktan seçmeli sorular. Hızlı cevap daha çok puan getirir.
// Kurulum: main fonksiyonunu bir tuşa ya da NPC'ye bağla. Soruları SORU listesine yaz.

// İlk seçenek her zaman doğru cevaptır; ekranda karıştırılır.
var SORU = [
    ["Büyüsüz elmas kazma obsidyeni kaç saniyede kırar?", "Yaklaşık 9", "Yaklaşık 2", "Yaklaşık 30", "Kırılmaz"],
    ["Bir yığında en çok kaç ender incisi durur?", "16", "64", "1", "8"],
    ["Hangi yaratık kedilerden kaçar?", "Creeper", "Zombi", "Örümcek", "İskelet"],
    ["Nether portalı için en az kaç obsidyen gerekir?", "10", "14", "12", "8"],
    ["Hangi blok suyu çeker?", "Sünger", "Kum", "Kil", "Yün"],
    ["Işık seviyesi en fazla kaç olur?", "15", "16", "10", "20"],
    ["Tavuk hangi eşyayla ürer?", "Tohum", "Buğday", "Havuç", "Elma"]
];
var SORU_SAYISI = 5;
var SURE = 12;                               // saniye
var W = 300, H = 168;

function oku(ad)
{
    var ham = mappet.get("bilgi." + ad);

    return ham ? JSON.parse(String(ham)) : null;
}

function yaz(ad, s) { mappet.set("bilgi." + ad, JSON.stringify(s)); }

function yer(b, x, y, w, h) { return b.rx(0.5, x - W / 2).ry(0.5, y - H / 2).wh(w, h); }

function karistir(d)
{
    for (var i = d.length - 1; i > 0; i--)
    {
        var k = Math.floor(Math.random() * (i + 1)), t = d[i];

        d[i] = d[k];
        d[k] = t;
    }

    return d;
}
```
