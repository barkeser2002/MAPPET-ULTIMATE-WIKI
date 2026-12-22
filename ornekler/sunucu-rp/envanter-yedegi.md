# Örnek: Envanter yedeği

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](envanter-yedegi-2.md)

Oyuncu ölünce ve her beş dakikada bir envanterinin tamamını (zırh ve ikinci el dahil) yedekler. Yetkili `!yedek <oyuncu>` ile yedeklerin listesini açar ve birini geri yükler. Hata ya da haksız ölüm sonrası kaybolan eşyaları geri vermek için kullanılır.

## Kurulum

1. `envanter-yedegi` adlı bir script aç, aşağıdaki kodu yapıştır.
2. `player_death` tetikleyicisine script bloğu ekle: script `envanter-yedegi`, fonksiyon `olum`.
3. `server_tick` tetikleyicisine `aralik` fonksiyonuyla ekle, `Frequency` 6000 olsun.
4. `player_chat` tetikleyicisine `main` fonksiyonuyla ekle.
5. Kendini yetkili yap: `/mp state set <oyuncu> rp_yetkili 1`.

Denemek için üstüne birkaç eşya al, `/kill` yaz, yeniden doğ ve `!yedek <adın>` ile ölüm yedeğini yükle.

## Kod

İndir: [envanter-yedegi.js](../../raw/ornekler/sunucu-rp/envanter-yedegi.js)

```javascript
// envanter-yedegi.js: ölümde ve aralıklarla envanter yedeği; yetkili ekrandan geri yükler
// Tetikleyiciler: player_death -> olum, server_tick (Frequency 6000) -> aralik, player_chat -> main (!yedek <oyuncu>)

var KAYIT = "rp_yedek";            // liste burada, eşyalar rp_yedek.<an>.<parça> state'lerinde
var PARCA = 20000;                 // tek yazı 64 KB'ı aşarsa oyuncu dosyası kaydedilemez

// Türe göre saklanan yedek: düzenli yedekler ölüm yedeğini listeden itmesin
var EN_COK = { "ölüm": 3, "düzenli": 2, "yükleme öncesi": 1 };

function oku(p)
{
    try { return JSON.parse(String(p.getStates().getString(KAYIT)) || "[]"); }
    catch (e) { return []; }
}

function anahtar(k)
{
    return KAYIT + "." + k.an + ".";
}
```
