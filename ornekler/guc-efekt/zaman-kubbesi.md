# Örnek: Zaman kubbesi

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](zaman-kubbesi-2.md)

**Düzey:** ileri · **Tetikleyici:** sağ tık · **Fonksiyon:** `main`

**Tam dosya:** [zaman-kubbesi.js](../../raw/ornekler/guc-efekt/zaman-kubbesi.js) (227 satır, yardımcılar içinde). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

## Ne yapar

Bulunduğun yerde 6 blokluk bir kubbe açılır. İçindeki herkes (sen hariç) çok yavaşlar. Kubbeye giren oklar ve atılan nesneler havada donar; kubbe kapanınca kaldıkları hızla uçmaya devam eder.

## Kurulum

- Dosyayı ve ayar dosyasını yerine koy: [kurulum](kurulum.md).
- Eşyanın üç sağ tık tetikleyicisine de aynı script bloğunu ekle, `Script` alanına `zaman-kubbesi.js` yaz.
- Denemek için kubbeyi açıp içine bir arkadaşının ok atmasını iste.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `yaricap` | Kubbenin yarıçapı (blok) |
| `sure` | Kubbenin ömrü (saniye) |
| `yavaslik` | Yavaşlık seviyesi (4 = V. seviye) |
| `bekleme` | Yeniden kullanma süresi (saniye) |

## Kod

```javascript
var AYAR = { yaricap: 6, sure: 6, yavaslik: 4, bekleme: 30 };
var CAM = [0.5, 0.75, 1], SAAT = [1, 0.9, 0.5];

function main(c)
{
    var p = oyuncu(c);

    if (!p || !hazirMi(p, "kubbe_bekleme", AYAR.bekleme)) return;

    var pos = p.getPosition();

    ses(p.getWorld(), "block.end_portal.spawn", pos, 0.5, 1.8);
    dongu(c, String(p.getName()), { x: pos.x, y: pos.y, z: pos.z }, {}, 0);
}
```
