# KaranlikPortalPolat.js — üst seviye kod

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

Parça 2/6 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
//    Portal açılır; ona değince Ali'nin O ANKİ konumuna ışınlanırsın (başka boyuttaysa
//    boyut da değişir). Vardığında yine işlevsiz varış portalı açılır.
//    Varsayılan olarak sadece SAHİP kullanır: herkese açmak için OYUNCU_TP_YETKI = "herkes".
//  * SHIFT_GEREKLI = true ise: shift basılıyken menü, shift'siz sadece dönen resim efekti çıkar.
//  * Menünün solundaki "Düzenle" ile kendi butonunu ekleyebilirsin
//    (isim + komut -> Kaydet). Aynı isimle tekrar kaydedersen komutu günceller,
//    "Sil" ile özel butonu silersin.
//
//  Kurulum: Mappet'te script'e bağla (fonksiyon adı "main"). Menüdeki tıklamaları
//  aynı dosyadaki "handler" fonksiyonu işler.
//
//  GÜVENLİK: Butonların komutları sunucu yetkisiyle çalışır ("@s" yerine
//  scripti açan oyuncunun adı konur). Bu yüzden "Düzenle" sadece SAHİBİ içindir. SAHIP_ADI'na kendi
//  oyuncu adını yaz. Boş bırakırsan "Düzenle"ye ilk basan kişi sahip olur.
// ============================================================================
// --- AÇILIŞ ---
var SHIFT_GEREKLI  = false;  // false: script açılınca menü (Düzenle dahil) HER ZAMAN gelir, shift gerekmez
                             // true : eski davranış (shift = menü, shift'siz = sadece dönen resim efekti)
// --- HEDEFLER ---
var VARSAYILAN = [
    { ad: "1545Koy",      komut: "/execute @s ~ ~ ~ /warp 1545koy @s" },
    { ad: "303Mekan",     komut: "/execute @s ~ ~ ~ /warp 303kizilkale @s" },
    { ad: "KonseyKalesi", komut: "/execute @s ~ ~ ~ /warp konsey @s" },
    { ad: "BuzKalesi",   komut: "/execute @s ~ ~ ~ /warp buzkalesi @s" }
];
```
