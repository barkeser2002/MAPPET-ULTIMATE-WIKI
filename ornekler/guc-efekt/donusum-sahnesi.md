# Örnek: Dönüşüm sahnesi

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/7 · [sonraki](donusum-sahnesi-2.md)

**Düzey:** ileri · **Tetikleyici:** sağ tık, `entity_attacked` ve `player_login` · **Fonksiyon:** `main`, `koru`, `giris`

**Tam dosya:** [donusum-sahnesi.js](../../raw/ornekler/guc-efekt/donusum-sahnesi.js) (372 satır, yardımcılar içinde). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

## Ne yapar

Kullanınca yerden yükselir, çevrenden enerji çekersin; üç saniye sonra patlamayla üst biçime geçersin. Üst biçimde 45 saniye hızlı, güçlü ve dayanıklısın, çevrende alev gibi bir aura yanar. Süre bitince ya da yeniden tıklayınca eski haline dönersin ve kısa süre yorgun kalırsın.

## Kurulum

- Dosyayı ve ayar dosyasını yerine koy: [kurulum](kurulum.md).
- Eşyanın üç sağ tık tetikleyicisine de `donusum-sahnesi.js` script bloğunu ekle (`Function` boş).
- `entity_attacked` sunucu tetikleyicisine `Function: koru` ile bağla; sahne sırasında vurulmazsın. İsteğe bağlıdır.
- `player_login` sunucu tetikleyicisine `Function: giris` ile bağla; üst biçimdeyken çıkan oyuncunun eski morph'unu geri verir.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `toplama` | Güç toplama süresi (tick). 80'i geçerse uçuşa kapalı sunucu oyuncuyu atabilir |
| `sure` | Üst biçimin süresi (saniye) |
| `morph` | Üst biçimde takılacak morph'un NBT metni; boşsa görünüş değişmez |
| `gucler` | Üst biçimde verilen iksir etkileri: ad ve seviye (0 = I, 1 = II) |
| `yorgunluk` | Bitince zayıflık ve yavaşlık süresi (saniye) |

## Kod

```javascript
var AYAR = {
    toplama: 60, sure: 45, bekleme: 90, yorgunluk: 8, morph: "",
    gucler: [["speed", 2], ["strength", 2], ["resistance", 1], ["jump_boost", 2]],
    ic: [1, 1, 0.75], dis: [1, 0.75, 0.1]
};
```
