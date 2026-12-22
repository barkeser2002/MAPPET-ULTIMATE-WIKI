# Örnek: Sohbet yarışması

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](sohbet-yarismasi.md) · [sonraki](sohbet-yarismasi-3.md)

## Kod

```javascript
// SOHBET YARIŞMASI - Karışık harf, hesap ya da hızlı yazma sorusu; sohbete ilk doğru cevabı yazan kazanır.
// Kurulum: sohbet -> player_chat tetikleyicisi, main -> yetkilinin tuşu (hemen soru sorar).
// İsteğe bağlı tuşlar: otomatik (belirli aralıkla sorar, yeniden basınca durur), puanlar, iptal.

var YETKILILER = ["yetkili1"];               // küçük harfle
var SURE = 30;                               // bir soruya tanınan süre (saniye)
var ARALIK_DK = 10;                          // otomatik açıkken iki soru arası (dakika)
var ODUL = { esya: "minecraft:emerald", adet: 1 };   // adet 0: yalnızca puan
var KELIME = ["KAZMA", "ELMAS", "KÖPRÜ", "ÖRÜMCEK", "KIZILTAŞ", "SANDIK", "MEŞALE", "BALIKÇI", "DEĞİRMEN", "PUSULA"];
var CUMLE = ["Gece olmadan eve dön", "Elmas on birinci katta", "Lavın yanında dikkatli yürü", "Kapıyı arkandan kapat"];

function yetkiliMi(p) { return p && p.isPlayer() && YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0; }

function sec(d) { return d[Math.floor(Math.random() * d.length)]; }

/* ---- Soru türleri: her biri { soru, cevap } döner. Yeni tür eklemek için listeye bir fonksiyon koy. ---- */

function karisikHarf()
{
    var kelime = sec(KELIME), harf = kelime.split(""), karisik = kelime;

    while (karisik === kelime)               // rastgele aynı sıra çıkarsa yeniden karıştır
    {
        for (var i = harf.length - 1; i > 0; i--)
        {
            var k = Math.floor(Math.random() * (i + 1)), t = harf[i];

            harf[i] = harf[k];
            harf[k] = t;
        }

        karisik = harf.join("");
    }

    return { soru: "Harfleri sırala: §b" + harf.join(" "), cevap: kelime };
}
```
