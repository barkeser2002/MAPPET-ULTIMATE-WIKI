# Örnek: Yer değiştirme

[← Güç ve efekt örnekleri](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](yer-degistirme-2.md)

**Düzey:** başlangıç · **Tetikleyici:** sağ tık · **Fonksiyon:** `main`

**Tam dosya:** [yer-degistirme.js](../../raw/ornekler/guc-efekt/yer-degistirme.js) (119 satır, yardımcılar içinde). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

## Ne yapar

24 blok içinde baktığın canlıyla yer değiştirirsin: sen onun yerine, o senin yerine geçer. İkiniz de eski bakış yönünüzü korursunuz. Dar geçitte sıkışınca ya da bir mobu uçurumun kenarına koymak için kullanışlıdır.

## Kurulum

- Dosyayı ve ayar dosyasını yerine koy: [kurulum](kurulum.md).
- Eşyanın üç sağ tık tetikleyicisine de aynı script bloğunu ekle, `Script` alanına `yer-degistirme.js` yaz.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `menzil` | En uzak hedef (blok) |
| `bekleme` | Yeniden kullanma süresi (saniye) |
| `sersem` | Hedefe verilecek bulantı süresi (saniye), 0 ise verilmez |

## Kod

```javascript
var AYAR = { menzil: 24, bekleme: 8, sersem: 3 };
var MAVI = [0.1, 0.9, 1], TURUNCU = [1, 0.5, 0.05];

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

    if (!hazirMi(p, "yerdegis_bekleme", AYAR.bekleme)) return;

    var w = p.getWorld(), a = p.getPosition(), b = hedef.getPosition();

    p.dismount();
    hedef.dismount();

    tasi(p, b);
    tasi(hedef, a);

    if (AYAR.sersem > 0) hedef.applyPotion(mappet.getPotion("nausea"), AYAR.sersem * 20, 0, false);

    izCiz(w, a, b);
    ses(w, "entity.endermen.teleport", a, 1, 0.8);
    ses(w, "entity.endermen.teleport", b, 1, 1.4);
}
```
