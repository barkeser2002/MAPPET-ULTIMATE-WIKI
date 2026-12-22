# Örnek: Zincir şimşek

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](zincir-simsek-2.md)

**Düzey:** orta · **Tetikleyici:** sağ tık · **Fonksiyon:** `main`

**Tam dosya:** [zincir-simsek.js](../../raw/ornekler/guc-efekt/zincir-simsek.js) (212 satır, yardımcılar içinde). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

## Ne yapar

Baktığın canlıya şimşek çarpar, oradan 7 blok içindeki en yakın canlıya, oradan bir sonrakine sıçrar. Her sıçramada hasar azalır. Sudaki hedefler bir buçuk kat hasar alır.

## Kurulum

- Dosyayı ve ayar dosyasını yerine koy: [kurulum](kurulum.md).
- Eşyanın üç sağ tık tetikleyicisine de aynı script bloğunu ekle, `Script` alanına `zincir-simsek.js` yaz.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `menzil` | İlk hedefin en uzak mesafesi |
| `sicrama` | İki hedef arası en uzak mesafe |
| `enCok` | Toplam vurulacak canlı sayısı |
| `hasar` | İlk vuruşun hasarı |
| `azalma` | Her sıçramada hasarın çarpılacağı sayı |

## Kod

```javascript
var AYAR = { menzil: 20, sicrama: 7, enCok: 6, hasar: 8, azalma: 0.8, bekleme: 7 };
var ACIK_MAVI = [0.55, 0.8, 1], BEYAZ = [0.95, 0.98, 1];

function main(c)
{
    var p = oyuncu(c);

    if (!p) return;

    var iz = p.rayTrace(AYAR.menzil);
    var hedef = iz && iz.isEntity() ? iz.getEntity() : null;

    if (!hedefMi(hedef, p))
    {
        p.sendActionBar("§cBir canlıya bakmalısın");
        return;
    }

    if (!hazirMi(p, "zincir_bekleme", AYAR.bekleme)) return;

    var el = ileri(goz(p), p.getLook(), 0.7);

    el.y -= 0.3;
    p.swingArm();
    sicra(c, String(p.getName()), el, hedef, {}, 1, AYAR.hasar);
}
```
