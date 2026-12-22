# Örnek: Alev nefesi

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](alev-nefesi-2.md)

**Düzey:** orta · **Tetikleyici:** sağ tık · **Fonksiyon:** `main`

**Tam dosya:** [alev-nefesi.js](../../raw/ornekler/guc-efekt/alev-nefesi.js) (185 satır, yardımcılar içinde). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

## Ne yapar

Ağzından 8 blokluk bir alev konisi çıkar ve bakışını izler. Koninin içindekiler yarım saniyede bir hasar alır ve yanar. Duvarın arkasındakilere işlemez. Eğilirsen nefesi erken kesersin.

## Kurulum

- Dosyayı ve ayar dosyasını yerine koy: [kurulum](kurulum.md).
- Eşyanın üç sağ tık tetikleyicisine de aynı script bloğunu ekle, `Script` alanına `alev-nefesi.js` yaz.
- Soğuk nefes için `CustomData` alanına `{buz:1}` yaz.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `menzil` | Koninin boyu (blok) |
| `aci` | Koninin yarı açısı (derece) |
| `sure` | Nefesin süresi (tick) |
| `hasar` | Yarım saniyede bir verilen hasar |
| `bekleme` | Yeniden kullanma süresi (saniye) |

## Kod

```javascript
var AYAR = { menzil: 8, aci: 24, sure: 40, hasar: 3, bekleme: 10 };

function main(c)
{
    var p = oyuncu(c);

    if (!p || !hazirMi(p, "nefes_bekleme", AYAR.bekleme)) return;

    var buz = Number(c.getValue("buz")) === 1;

    ses(p.getWorld(), "entity.enderdragon.growl", goz(p), 0.6, 1.6);
    p.applyPotion(mappet.getPotion("slowness"), AYAR.sure, 1, false);
    pusk(c, String(p.getName()), buz, 0);
}
```
