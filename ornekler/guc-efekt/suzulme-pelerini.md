# Örnek: Süzülme pelerini

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](suzulme-pelerini-2.md)

**Düzey:** başlangıç · **Tetikleyici:** sağ tık · **Fonksiyon:** `main`

**Tam dosya:** [suzulme-pelerini.js](../../raw/ornekler/guc-efekt/suzulme-pelerini.js) (113 satır, yardımcılar içinde). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

## Ne yapar

Güç açıkken yüksekten atla ve eğilme tuşunu basılı tut: düşüş yavaşlar, baktığın yöne doğru süzülürsün, düşme hasarı almazsın. Aşağı bakarsan hızlanır, yukarı bakarsan yavaşlarsın.

## Kurulum

- Dosyayı ve ayar dosyasını yerine koy: [kurulum](kurulum.md).
- Eşyanın üç sağ tık tetikleyicisine de aynı script bloğunu ekle, `Script` alanına `suzulme-pelerini.js` yaz. İlk tıklama açar, ikincisi kapatır.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `dusus` | Süzülürken düşüş hızı (blok/tick) |
| `hiz` | Düz bakarken ileri hız |
| `dalis` | Aşağı bakmanın hıza etkisi |

## Kod

```javascript
var AYAR = { dusus: 0.12, hiz: 0.5, dalis: 0.6 };
var IZ = [0.75, 0.9, 1];

var ACIK = {}, SIRA = 0;

function main(c)
{
    var p = oyuncu(c);

    if (!p || !tekTik(p)) return;

    var no = acKapa(p, "Süzülme");

    if (no) dongu(c, String(p.getName()), no, p.getPosition().y);
}

function dongu(c, ad, no, oncekiY)
{
    var p = acikOyuncu(c, ad, no);

    if (!p) return;

    var pos = p.getPosition();
    var dusuyor = pos.y < oncekiY - 0.05;

    if (dusuyor && p.isSneaking() && !p.isOnGround() && !p.isInWater() && !p.isFlying()) suzul(p.getWorld(), p, pos);

    c.scheduleScript(0, function (ctx) { dongu(ctx, ad, no, pos.y); });
}
```
