# Örnek: Avcı gözü

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](avci-gozu-2.md)

**Düzey:** başlangıç · **Tetikleyici:** sağ tık · **Fonksiyon:** `main`

**Tam dosya:** [avci-gozu.js](../../raw/ornekler/guc-efekt/avci-gozu.js) (161 satır, yardımcılar içinde). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

## Ne yapar

Kullanınca 24 blok içindeki canlılar 5 saniye parlar. Aksiyon çubuğunda en yakınının adı, uzaklığı ve bakışına göre yönü (↑ önünde, → sağında) sürekli güncellenir.

## Kurulum

- Dosyayı ve ayar dosyasını yerine koy: [kurulum](kurulum.md).
- Eşyanın üç sağ tık tetikleyicisine de aynı script bloğunu ekle, `Script` alanına `avci-gozu.js` yaz.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `menzil` | Tarama yarıçapı (en çok 50) |
| `sure` | Etkinin süresi (saniye) |
| `bekleme` | Yeniden kullanma süresi (saniye) |

## Kod

```javascript
var AYAR = { menzil: 24, sure: 5, bekleme: 15 };
var OKLAR = ["↑", "↗", "→", "↘", "↓", "↙", "←", "↖"];

function main(c)
{
    var p = oyuncu(c);

    if (!p || !hazirMi(p, "avcigozu_bekleme", AYAR.bekleme)) return;

    var w = p.getWorld(), m = p.getPosition();
    var liste = canlilar(w, m, AYAR.menzil, p);

    ses(w, "block.note.pling", m, 0.6, 0.6);
    halka(w, "endRod", { x: m.x, y: m.y + 0.2, z: m.z }, 2, 24, 0);

    if (liste.length === 0)
    {
        p.sendActionBar("§7Çevrede kimse yok");
        return;
    }

    for (var i = 0; i < liste.length; i++)
    {
        liste[i].applyPotion(mappet.getPotion("glowing"), AYAR.sure * 20, 0, false);
    }

    goster(c, String(p.getName()), liste, 0);
}
```
