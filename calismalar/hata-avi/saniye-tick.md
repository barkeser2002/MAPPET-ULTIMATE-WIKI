# Hata avı H25: Yarım saniyede biten iksir

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](saniye-tick-2.md)

**Düzey:** başlangıç · **Konu:** [zamanlama](../../kopya-kagidi/zamanlama.md) · **Önceki:** [B4](../baslangic/bekleme-sureli-sifa.md)

## Hatalı kod

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var st = p.getStates();

    if (Date.now() - st.getNumber("guc_an") < 30) { p.send("§cBekle."); return; }

    st.setNumber("guc_an", Date.now());

    p.applyPotion(mappet.getPotion("strength"), 10, 1, true);     // 10 saniye güç
    p.setBurning(100);                                            // 5 saniye yan
    p.sendActionBar("§c10 saniye güç!");
}
```

## Belirti

Güç etkisi görünüp hemen kayboluyor. Oyuncu ise 5 saniye değil, sönene kadar yanıyor. "Bekle" yazısı hiç çıkmıyor; yetenek art arda kullanılabiliyor.

## İpucu

Kodda üç ayrı süre var ve üçü de farklı birimde. Her çağrının hangi birimi istediğini tek tek yaz.

## Neden

- `applyPotion` süreyi **tick** ister. 10 tick yarım saniyedir; 10 saniye 200 tick'tir.
- `setBurning` **saniye** ister. 100, bir buçuk dakikadan uzundur.
- `Date.now()` farkı **milisaniyedir**. 30, saniyenin otuzda biridir; 30 saniye 30000'dir.

Hiçbiri hata vermez, çünkü üçü de geçerli birer sayıdır.

## Düzeltilmiş

```javascript
var SANIYE = 20, MS = 1000;

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var st = p.getStates();

    if (Date.now() - st.getNumber("guc_an") < 30 * MS) { p.send("§cBekle."); return; }

    st.setNumber("guc_an", Date.now());

    p.applyPotion(mappet.getPotion("strength"), 10 * SANIYE, 1, true);
    p.setBurning(5);
    p.sendActionBar("§c10 saniye güç!");
}
```
