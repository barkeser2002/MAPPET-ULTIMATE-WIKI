# Örnek: Gece dönüşümü

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](gece-donusumu-2.md)

**Düzey:** orta · **Tetikleyici:** sağ tık ve `player_login` · **Fonksiyon:** `main`, `giris`

**Tam dosya:** [gece-donusumu.js](../../raw/ornekler/guc-efekt/gece-donusumu.js) (213 satır, yardımcılar içinde). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

## Ne yapar

Lanet açıkken gece olunca kurda dönüşürsün: hız, güç ve gece görüşü kazanırsın. Gün doğunca eski morph'un geri gelir ve 10 saniye halsiz kalırsın. Eşyaya yeniden tıklamak laneti kaldırır.

## Kurulum

- Dosyayı ve ayar dosyasını yerine koy: [kurulum](kurulum.md).
- Eşyanın üç sağ tık tetikleyicisine de aynı script bloğunu ekle, `Script` alanına `gece-donusumu.js` yaz.
- `player_login` sunucu tetikleyicisine aynı dosyayı `Function: giris` ile bağla; lanet sen çıkıp girince de sürer.
- Denemek için: `/time set 14000` ve `/time set 0`.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `morph` | Gece takılacak morph'un NBT metni; oyunda hazırlayıp kopyalayabilirsin |
| `gucler` | Gece verilen iksir etkileri: ad ve seviye (0 = I, 1 = II) |
| `baslangic`, `bitis` | Gecenin başladığı ve bittiği saat (0 ile 24000 arası) |
| `halsizlik` | Gün doğunca zayıflık süresi (saniye) |

## Kod

```javascript
var AYAR = {
    morph: '{Name:"minecraft:wolf"}',
    gucler: [["speed", 1], ["strength", 1], ["night_vision", 0], ["jump_boost", 1]],
    baslangic: 13000, bitis: 23000, halsizlik: 10
};

var ACIK = {}, SIRA = 0;
```
