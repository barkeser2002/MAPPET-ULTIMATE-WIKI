# NPCPolat.js — SOHBET (satır 1141)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](SOHBET-2.md)

```javascript
var SOHBET = [
    {
        // selam / merhaba
        kaliplar: [ [["selam", "merhaba", "slm", "mrb", "selamlar", "selamun", "sa"]] ],
        cevap: "Selam! Ben Bot."
    },
    {
        // seni kim kurdu / kim yaptı / kim oluşturdu ...
        kaliplar: [
            [["kim", "kimdir", "kimdi"], ["kurdu", "kurdun", "yapti", "yaptin", "olusturdu", "uretti", "yaratti", "yazdi", "hazirladi", "kodladi", "yapan", "kuran", "olusturan", "yaratan", "yazan"]],
            [["sahibin", "sahibi", "yaraticin", "yaraticisi", "yapimcin", "patronun", "komutanin", "baban", "babasi"], ["kim", "kimdir", "kimdi"]]
        ],
        cevap: "Beni Oluşturan Kişi Polat'tır, Ona Çok Minnettarım."
    },
    {
        // kimsin / adın ne
        kaliplar: [
            [["kimsin", "kimsiniz"]],
            [["adin", "ismin", "isim", "adiniz", "ad"], ["ne", "nedir"]]
        ],
        cevap: "Ben Bot! Komutanımın emrindeki bir askerim."
    },
    {
        // nasılsın / naber
        kaliplar: [
            [["nasilsin", "nasilsiniz", "naber", "nbr", "nabersin"]],
            [["ne", "nasil"], ["haber", "gidiyor", "var", "durum"]]
        ],
        cevap: "İyiyim komutanım, emrinizi bekliyorum!"
    },
    {
        // ne yapabilirsin / görevin ne
        kaliplar: [
            [["ne", "neler"], ["yapabilirsin", "yaparsin", "yapiyorsun", "yapiyosun", "yapabiliyorsun"]],
            [["gorevin", "gorev", "vazifen", "vazife", "isin"], ["ne", "nedir"]]
        ],
        cevap: "Seni takip edebilirim, seni koruyabilirim ve emrettiğin kişiye saldırabilirim, komutanım!"
    },
    {
        // teşekkür
```
