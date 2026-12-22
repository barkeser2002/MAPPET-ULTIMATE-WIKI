# Örnek: İzleme modu

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](izleme-modu-2.md)

Yetkili `!izle <oyuncu>` yazınca izleyici moduna geçer ve oyuncunun yanına ışınlanır. `!izle bitir` onu eski yerine, eski boyutuna ve eski oyun moduna döndürür. Şikâyet edilen bir oyuncuyu fark edilmeden kontrol etmek için kullanılır.

## Kurulum

1. Mappet panelinde `izleme-modu` adlı bir script aç, aşağıdaki kodu yapıştır.
2. Ayarlardaki `player_chat` tetikleyicisine script bloğu ekle: script `izleme-modu`, fonksiyon `main`.
3. `player_login` tetikleyicisine aynı scripti `giris` fonksiyonuyla ekle.
4. `server_tick` tetikleyicisine aynı scripti `denetle` fonksiyonuyla ekle, Frequency 100.
5. Kendini yetkili yap: `/mp state set <oyuncu> rp_yetkili 1`.

Denemek için `!izle <oyuncu>` yaz, sonra sunucudan çıkıp tekrar gir. Yarım saniye sonra eski yerine dönersin.

## Kod

İndir: [izleme-modu.js](../../raw/ornekler/sunucu-rp/izleme-modu.js)

```javascript
// izleme-modu.js: yetkiliyi izleyici modunda bir oyuncunun yanına götürür, bitince eski yerine döndürür
// Tetikleyiciler: player_chat -> main (!izle <oyuncu>, !izle bitir), player_login -> giris,
//                 server_tick (Frequency 100) -> denetle

var ANAHTAR = "rp_izleme";

function yetkili(p)
{
    return p.getStates().getNumber("rp_yetkili") === 1;
}
```
