# Örnek: Dinamik fiyatlı hal

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](dinamik-fiyat-2.md)

Çiftçi ve balıkçıların ürün sattığı bir hal kurar. `!hal` güncel fiyatları listeler, `!hal sat` elindeki ürünün tamamını satar. Bir ürün çok satıldıkça fiyatı düşer, satış durunca saatler içinde tabana döner.

## Kurulum

1. `dinamik-fiyat` adlı bir script aç, aşağıdaki kodu yapıştır.
2. `player_chat` tetikleyicisine script bloğu ekle: script `dinamik-fiyat`, fonksiyon `main`.

Denemek için eline bir yığın buğday al ve `!hal sat` yaz. Birkaç yığın sattıktan sonra `!hal` listesinde fiyatın düştüğünü görürsün.

## Kod

İndir: [dinamik-fiyat.js](../../raw/ornekler/sunucu-rp/dinamik-fiyat.js)

```javascript
// dinamik-fiyat.js: çok satılan ürünün fiyatı düşer, zamanla toparlanır
// Tetikleyici: player_chat -> main   Komutlar: !hal, !hal sat

var PARA = "rp_para";
var EN_DUSUK = 0.3;                // fiyat tabanın yüzde 30'unun altına inmez
var YARI_OMUR_MS = 3600000;        // satılan miktarın etkisi saatte bir yarıya iner

// esneklik: kaç adet satılınca fiyat belirgin düşer
var URUNLER = {
    "minecraft:wheat":  { ad: "Buğday",  taban: 12, esneklik: 640 },
    "minecraft:carrot": { ad: "Havuç",   taban: 9,  esneklik: 640 },
    "minecraft:potato": { ad: "Patates", taban: 9,  esneklik: 640 },
    "minecraft:fish":   { ad: "Balık",   taban: 25, esneklik: 200 }
};

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var m = String(c.getValue("message") || "").trim().toLowerCase();

    if (m === "!hal") { c.cancel(); liste(c, p); }
    else if (m === "!hal sat") { c.cancel(); sat(c, p); }
}
```
