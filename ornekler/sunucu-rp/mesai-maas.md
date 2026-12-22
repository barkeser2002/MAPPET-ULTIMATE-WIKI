# Örnek: Mesai ve maaş

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](mesai-maas-2.md)

Polis, doktor ve taksici `!mesai` yazarak göreve başlar, yeniden yazınca bitirir. Mesaide geçen süre birikir ve on dakikada bir maaş olarak cüzdana yatar. Oyuncu oyundan çıkarsa mesai kapanır, biriken tam dakikalar ödenir.

## Kurulum

1. `mesai-maas` adlı bir script aç, aşağıdaki kodu yapıştır.
2. `player_chat` tetikleyicisine script bloğu ekle: script `mesai-maas`, fonksiyon `main`.
3. `server_tick` tetikleyicisine aynı scripti `tik` fonksiyonuyla ekle ve `Frequency` alanına 20 yaz.
4. `player_logout` tetikleyicisine aynı scripti `cikis` fonksiyonuyla ekle.

Meslek vermek için [meslek menüsünü](meslek-menusu.md) kullan. Denemek için `ODEME_DK` değerini geçici olarak 1 yap, `!mesai` yaz ve bir dakika bekle.

## Kod

İndir: [mesai-maas.js](../../raw/ornekler/sunucu-rp/mesai-maas.js)

```javascript
// mesai-maas.js: mesaiye giriş çıkış ve dakika başına biriken maaş
// Tetikleyiciler: player_chat -> main (!mesai), server_tick (Frequency 20) -> tik, player_logout -> cikis

var PARA = "rp_para";
var ODEME_DK = 10;                 // maaş kaç dakikada bir ödenir

// Yalnız bu meslekler mesaiye girebilir: dakika başına ücret
var UCRET = { polis: 25, doktor: 30, taksi: 12 };
```
