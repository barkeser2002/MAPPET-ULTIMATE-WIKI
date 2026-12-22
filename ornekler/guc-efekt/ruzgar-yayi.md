# Örnek: Rüzgâr yayı

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](ruzgar-yayi-2.md)

**Düzey:** başlangıç · **Tetikleyici:** `UseStop` · **Fonksiyon:** `main`

**Tam dosya:** [ruzgar-yayi.js](../../raw/ornekler/guc-efekt/ruzgar-yayi.js) (75 satır, yardımcılar içinde). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

## Ne yapar

Yayı ne kadar uzun gerersen bıraktığında o kadar uzağa fırlarsın. Eğilerek bırakırsan yay normal çalışır ve ok atar.

## Kurulum

- Dosyayı ve ayar dosyasını yerine koy: [kurulum](kurulum.md).
- Bir yay al, `UseStop` tetikleyicisine script bloğu ekle, `Script` alanına `ruzgar-yayi.js` yaz. Yayın gerilebilmesi için envanterde ok bulunmalı.
- Yaya Sonsuzluk büyüsü ver. Yoksa sunucuda ok azalmaz ama oyuncunun ekranındaki ok sayısı envanter yenilenene kadar eksik görünür.
- Yayı ger, bir yere bak ve bırak.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `tamGerme` | Tam güce ulaşmak için gereken tick (20 = 1 saniye) |
| `hiz` | Tam güçteki fırlatma hızı (blok/tick) |
| `koruma` | Düşme hasarından korunma süresi (tick) |

## Kod

```javascript
var AYAR = { tamGerme: 20, hiz: 2.2, koruma: 100 };
var YAY_SURESI = 72000;     // Minecraft'ta yayın en uzun kullanım süresi (tick)
```
