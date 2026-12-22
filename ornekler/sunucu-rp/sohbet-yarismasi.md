# Örnek: Sohbet yarışması

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](sohbet-yarismasi-2.md)

15 dakikada bir sohbete bir soru düşer: ya `SORULAR` listesinden ya da rastgele bir çarpma. 45 saniye içinde doğru cevabı ilk yazan oyuncu 200 TL kazanır. Kimse bilemezse cevap yazılır.

## Kurulum

1. Mappet panelinde `sohbet-yarismasi` adlı bir script aç, aşağıdaki kodu yapıştır.
2. Ayarlardaki `server_tick` tetikleyicisine script bloğu ekle: script `sohbet-yarismasi`, fonksiyon `main`, `Frequency` 20.
3. `player_chat` tetikleyicisine aynı scripti `cevap` fonksiyonuyla ekle. [Sohbet kanalları](sohbet-kanallari.md) kuruluysa bu blok ondan önce gelmeli, yoksa cevaplar buraya ulaşmaz.

Denemek için `ARA_DK` değerini 1, `EN_AZ_OYUNCU` değerini 1 yap ve bir dakika bekle.

## Kod

İndir: [sohbet-yarismasi.js](../../raw/ornekler/sunucu-rp/sohbet-yarismasi.js)

```javascript
// sohbet-yarismasi.js: aralıklarla soru ya da hesap işlemi sorar, ilk doğru yazan kazanır
// Tetikleyiciler: server_tick (Frequency 20) -> main, player_chat -> cevap

var PARA = "rp_para";
var ARA_DK = 15, SURE_SN = 45, EN_AZ_OYUNCU = 2;
var ODUL = 200;

var SORULAR = [
    { soru: "Türkiye'nin başkenti neresi?", cevap: ["ankara"] },
    { soru: "Hangi blok yalnız elmas kazmayla kırılır?", cevap: ["obsidyen", "obsidian"] },
    { soru: "Bir yığında kaç ender incisi olur?", cevap: ["16"] }
];

function duyur(c, yazi)
{
    var hepsi = c.getServer().getAllPlayers();

    for (var i = 0; i < hepsi.size(); i++) hepsi.get(i).send(yazi);
}

// Açık soru bellekte JSON olarak durur: sunucu kapanırsa silinir
function acikSoru()
{
    var ham = mappet.get("yarisma.soru");

    return ham ? JSON.parse(String(ham)) : null;
}
```
