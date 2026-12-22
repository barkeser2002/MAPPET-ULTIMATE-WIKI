# Örnek: Şifa çemberi

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](sifa-cemberi-2.md)

**Düzey:** orta · **Tetikleyici:** sağ tık · **Fonksiyon:** `main`

**Tam dosya:** [sifa-cemberi.js](../../raw/ornekler/guc-efekt/sifa-cemberi.js) (176 satır, yardımcılar içinde). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

## Ne yapar

Durduğun yere 8 saniyelik bir çember kurar. İçindeki oyuncular saniyede yarım kalp iyileşir. Zombi, iskelet gibi ölümsüz moblar ise çemberin içinde hasar alır.

## Kurulum

- Dosyayı ve ayar dosyasını yerine koy: [kurulum](kurulum.md).
- Eşyanın üç sağ tık tetikleyicisine de aynı script bloğunu ekle, `Script` alanına `sifa-cemberi.js` yaz.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `yaricap` | Çemberin yarıçapı (blok) |
| `sure` | Kaç saniye kalsın |
| `can` | Saniyede verilen can (1 = yarım kalp) |
| `kutsal` | Ölümsüz moblara saniyede verilen hasar |

## Kod

```javascript
var AYAR = { yaricap: 5, sure: 8, can: 1, kutsal: 3, bekleme: 25 };
var YESIL = [0.3, 1, 0.45], ALTIN = [1, 0.85, 0.3];

var OLUMSUZ = ["minecraft:zombie", "minecraft:husk", "minecraft:zombie_villager", "minecraft:zombie_pigman",
    "minecraft:skeleton", "minecraft:stray", "minecraft:wither_skeleton"];

function main(c)
{
    var p = oyuncu(c);

    if (!p || !hazirMi(p, "sifa_bekleme", AYAR.bekleme)) return;

    var pos = p.getPosition();
    var m = { x: pos.x, y: zeminBul(p.getWorld(), pos.x, pos.y, pos.z), z: pos.z };

    ses(p.getWorld(), "block.enchantment_table.use", m, 1, 1.2);
    dongu(c, String(p.getName()), m, 0);
}
```
