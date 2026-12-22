# Örnek: Mıknatıs tılsımı

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](miknatis-tilsim-2.md)

**Düzey:** başlangıç · **Tetikleyici:** sağ tık · **Fonksiyon:** `main`

**Tam dosya:** [miknatis-tilsim.js](../../raw/ornekler/guc-efekt/miknatis-tilsim.js) (144 satır, yardımcılar içinde). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

## Ne yapar

Tılsım açıkken 7 blok içindeki yerde duran eşyalar sana doğru uçar. Eğildiğinde çekim durur; böylece eşya atabilir ya da bir şeyi yerde bırakabilirsin.

## Kurulum

- Dosyayı ve ayar dosyasını yerine koy: [kurulum](kurulum.md).
- Eşyanın üç sağ tık tetikleyicisine de aynı script bloğunu ekle, `Script` alanına `miknatis-tilsim.js` yaz.
- Yere birkaç eşya at, birkaç blok uzaklaş ve tılsımı aç.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `yaricap` | Çekim yarıçapı (blok) |
| `hiz` | Eşyanın sana gelme hızı (blok/tick) |
| `aralik` | Kaç tick'te bir taransın |
| `enCok` | Bir turda en çok kaç eşya çekilsin |

## Kod

```javascript
var AYAR = { yaricap: 7, hiz: 0.45, aralik: 4, enCok: 24 };

var ACIK = {}, SIRA = 0;

function main(c)
{
    var p = oyuncu(c);

    if (!p || !tekTik(p)) return;

    var no = acKapa(p, "Mıknatıs");

    if (no) dongu(c, String(p.getName()), no);
}

function dongu(c, ad, no)
{
    var p = acikOyuncu(c, ad, no);

    if (!p) return;
    if (!p.isSneaking()) cek(p.getWorld(), p);

    c.scheduleScript(AYAR.aralik - 1, function (ctx) { dongu(ctx, ad, no); });
}
```
