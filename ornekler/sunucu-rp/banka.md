# Örnek: Banka ve günlük faiz

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](banka-2.md)

Oyuncunun cüzdanındaki parayı (`rp_para`) banka hesabına (`rp_banka`) taşıyan bir menü açar. Bankadaki para için her tam gün yüzde 1 faiz eklenir. Menü sohbetten, tetik bloğundan ya da bir NPC'den açılabilir.

## Kurulum

1. `banka` adlı bir script aç, aşağıdaki kodu yapıştır.
2. Script bloğunu (script `banka`, fonksiyon `main`) istediğin yere ekle: `!banka` komutu için `player_chat` tetikleyicisine, gişe için tetik bloğunun sağ tık alanına, banka memuru için NPC'nin etkileşim tetikleyicisine. Üçü birlikte de çalışır.
3. Parayı veren [cüzdan](cuzdan.md) scripti kurulu olsun.

Denemek için `!banka` yaz, 100 TL yatır ve menüyü yeniden aç. Yaratıcı moddaysan tetik bloğuna eğilerek sağ tıkla, yoksa düzenleyicisi açılır.

## Kod

İndir: [banka.js](../../raw/ornekler/sunucu-rp/banka.js)

```javascript
// banka.js: para yatırma, çekme ve günlük faiz menüsü
// Tetikleyici: tetik bloğu, NPC tıklaması ya da player_chat (!banka) -> main

var PARA = "rp_para", BANKA = "rp_banka";
var GUNLUK_FAIZ = 0.01;            // yüzde 1
var EN_COK_GUN = 7;                // girilmeyen günler için en çok bu kadar faiz
var FAIZ_TAVANI = 2000;            // bir seferde verilecek en büyük faiz
var GUN_MS = 86400000;

function main(c)
{
    var p = c.getPlayer();         // NPC tıklamasında oyuncu object olur, bu ikisini de bulur
    var mesaj = c.getValue("message");

    if (!p) return;

    if (mesaj !== null)            // sohbetten geldiyse yalnız kendi komutuna bak
    {
        if (String(mesaj).trim().toLowerCase() !== "!banka") return;

        c.cancel();
    }

    var faiz = faizIsle(p);

    menuAc(c, p, faiz > 0 ? "§aFaiz eklendi: +" + faiz + " TL" : "§7Hoş geldin.");
}
```
