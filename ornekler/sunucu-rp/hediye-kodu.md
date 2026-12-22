# Örnek: Hediye kodu

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](hediye-kodu-2.md)

Yetkili `!kod olustur` ile bir kod hazırlar, oyuncular `!kod <kod>` yazıp parayı alır. Her oyuncu bir kodu bir kez kullanabilir. Kodun kaç kişiye yeteceğini ve istersen kaç gün geçerli olacağını sen belirlersin.

## Kurulum

1. Mappet panelinde `hediye-kodu` adlı bir script aç, aşağıdaki kodu yapıştır.
2. Ayarlardaki `player_chat` tetikleyicisine script bloğu ekle: script `hediye-kodu`, fonksiyon `main`.
3. Kendini yetkili yap: `/mp state set <oyuncu> rp_yetkili 1`.

Denemek için `!kod olustur ACILIS 500 20 7` yaz: 500 TL'lik, 20 kişilik, 7 gün geçerli bir kod oluşur. Sonra `!kod acilis` ile kullan. `!kod liste` ve `!kod sil ACILIS` de yalnız yetkiliye açıktır.

## Kod

İndir: [hediye-kodu.js](../../raw/ornekler/sunucu-rp/hediye-kodu.js)

```javascript
// hediye-kodu.js: yöneticinin oluşturduğu tek ya da çok kullanımlık kodlar
// Tetikleyici: player_chat -> main
// Komutlar: !kod <kod>, !kod olustur <kod> <para> <kişi sayısı> [gün], !kod liste, !kod sil <kod>

var PARA = "rp_para", KAYIT = "rp_kodlar";
var DENEME_ARASI = 5000;           // kod tahmin etmeyi zorlaştırır
var KOMUTLAR = ["OLUSTUR", "LISTE", "SIL"];

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ek = sade(String(c.getValue("message") || "").trim()).split(/\s+/);

    if (ek[0] !== "!KOD") return;

    c.cancel();

    if (KOMUTLAR.indexOf(ek[1]) >= 0) yonet(c, p, ek);
    else if (ek[1]) kullan(c, p, ek[1]);
    else p.send("§7Kullanım: §f!kod <kod>");
}

// Büyük harf ve Türkçe harf farkını yok sayar: "yılbaşı" ile "YILBASI" aynı kod
function sade(s)
{
    return s.toUpperCase().replace(/[İŞĞÜÖÇ]/g, function (h) { return "ISGUOC".charAt("İŞĞÜÖÇ".indexOf(h)); });
}
```
