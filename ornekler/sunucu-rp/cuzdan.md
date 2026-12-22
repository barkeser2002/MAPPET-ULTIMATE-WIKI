# Örnek: Cüzdan ve para gönderme

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](cuzdan-2.md)

Oyuncunun parasını `rp_para` adlı state'te saklar. `!para` bakiyeyi gösterir, `!para gonder` başka oyuncuya para yollar, yetkili `!para ver`, `al` ve `ayarla` ile bakiyeyi değiştirir. Bu bölümdeki bütün paralı örnekler aynı state'i kullanır, bu yüzden ilk kurman gereken script budur.

## Kurulum

1. Mappet panelinde `cuzdan` adlı bir script aç, aşağıdaki kodu yapıştır.
2. Ayarlardaki `player_chat` tetikleyicisine script bloğu ekle: script `cuzdan`, fonksiyon `main`.
3. `player_login` tetikleyicisine aynı scripti `giris` fonksiyonuyla ekle.
4. Kendini yetkili yap: `/mp state set <oyuncu> rp_yetkili 1`.

Denemek için sohbete `!para` yaz. İlk girişte cüzdana 500 TL konur.

## Kod

İndir: [cuzdan.js](../../raw/ornekler/sunucu-rp/cuzdan.js)

```javascript
// cuzdan.js: oyuncunun parası, para gönderme ve yönetici komutları
// Tetikleyiciler: player_chat -> main, player_login -> giris

var PARA = "rp_para";              // bu bölümdeki bütün scriptler aynı anahtarı kullanır
var BIRIM = " TL";
var BASLANGIC = 500;               // ilk girişte verilen para
var EN_COK_GONDER = 100000;        // tek seferde gönderilebilecek en büyük tutar

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ek = komutOku(c, "!para");

    if (!ek) return;

    var alt = String(ek[0] || "").toLowerCase();

    if (alt === "") p.send("§7Cüzdanın: §a" + yazi(oku(p)));
    else if (alt === "gonder" || alt === "gönder") gonder(c, p, ek[1], ek[2]);
    else if (alt === "ver" || alt === "al" || alt === "ayarla") yonet(c, p, alt, ek[1], ek[2]);
    else p.send("§7Kullanım: §f!para §7| §f!para gonder <oyuncu> <tutar>");
}
```
