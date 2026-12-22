# Örnek: Tuzak rünü

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](tuzak-runesi-2.md)

**Düzey:** orta · **Tetikleyici:** `InteractWithBlock` · **Fonksiyon:** `main`

**Tam dosya:** [tuzak-runesi.js](../../raw/ornekler/guc-efekt/tuzak-runesi.js) (230 satır, yardımcılar içinde). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

## Ne yapar

Bir bloğa sağ tıklayınca üstüne rün yerleşir. Rünü yalnızca sen görürsün. Kurulduktan 2 saniye sonra üstüne basan ilk canlı hasar alır ve 3 saniye yerinden kıpırdayamaz. Aynı anda en çok üç rünün olabilir; dördüncüsü en eskisini siler.

## Kurulum

- Dosyayı ve ayar dosyasını yerine koy: [kurulum](kurulum.md).
- Eşyanın `InteractWithBlock` tetikleyicisine script bloğu ekle, `Script` alanına `tuzak-runesi.js` yaz. Yalnızca bu tetikleyici yeter.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `enCok` | Bir oyuncunun aynı anda kurabileceği rün sayısı |
| `omur` | Rünün ömrü (saniye) |
| `kurulma` | Kurulduktan kaç tick sonra çalışsın |
| `yaricap` | Basılma alanı (blok) |
| `kok` | Yakalananın kıpırdayamayacağı süre (saniye) |

## Kod

```javascript
var AYAR = { enCok: 3, omur: 60, kurulma: 40, yaricap: 1.3, hasar: 5, kok: 3 };
var RENK = [0.7, 0.1, 0.9];

var RUNLER = {};        // oyuncu adı -> [{ m, bitti }], eskiden yeniye
```
