# Örnek: Duvara tırmanma

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](duvar-tirmanisi-2.md)

**Düzey:** orta · **Tetikleyici:** sağ tık · **Fonksiyon:** `main`

**Tam dosya:** [duvar-tirmanisi.js](../../raw/ornekler/guc-efekt/duvar-tirmanisi.js) (144 satır, yardımcılar içinde). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

## Ne yapar

Güç açıkken bir duvarın dibinde yukarı bak: tırmanmaya başlarsın. Eğilirsen duvara tutunup asılı kalırsın, aşağı bakarsan yavaşça kayarsın. Duvarın tepesine varınca kendini üstüne çekersin.

## Kurulum

- Dosyayı ve ayar dosyasını yerine koy: [kurulum](kurulum.md).
- Eşyanın üç sağ tık tetikleyicisine de aynı script bloğunu ekle, `Script` alanına `duvar-tirmanisi.js` yaz. İlk tıklama açar, ikincisi kapatır.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `hiz` | Tırmanma hızı (blok/tick) |
| `kayma` | Aşağı bakarken kayma hızı |
| `uzanma` | Duvar en çok ne kadar uzakta olabilir |
| `yukariAci` | Tırmanma için bakışın en az yukarı açısı (derece) |

## Kod

```javascript
var AYAR = { hiz: 0.24, kayma: 0.15, uzanma: 0.7, yukariAci: 20 };

var ACIK = {}, SIRA = 0;

function main(c)
{
    var p = oyuncu(c);

    if (!p || !tekTik(p)) return;

    var no = acKapa(p, "Tırmanma");

    if (no) dongu(c, String(p.getName()), no, 0);
}

function dongu(c, ad, no, tick)
{
    var p = acikOyuncu(c, ad, no);

    if (!p) return;
    if (!p.isFlying() && !p.isInWater()) tirman(p, tick);

    c.scheduleScript(0, function (ctx) { dongu(ctx, ad, no, tick + 1); });
}
```
