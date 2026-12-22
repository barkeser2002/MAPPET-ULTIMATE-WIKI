# Örnek: Eriyen zemin

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/8 · [önceki](eriyen-zemin-2.md) · [sonraki](eriyen-zemin-4.md)

## Kod (devam)

```javascript
/* ---- Zemini saklama ve geri koyma ---- */

// Bütün katlar sunucu durumuna yazılır. Oyun yarıda kesilse bile kayıt durur, iptal ya da sonraki oyun onarır.
function sakla(c)
{
    var w = dunya(c), tur = [], sira = {}, blok = [];

    for (var k = 0; k < KAT.length; k++) for (var x = X1; x <= X2; x++) for (var z = Z1; z <= Z2; z++)
    {
        var b = w.getBlock(x, KAT[k], z), ad = b.getBlockId() + "|" + b.getMeta();

        if (sira[ad] === undefined) { sira[ad] = tur.length; tur.push(ad); }

        blok.push(sira[ad]);                 // her blok yerine kısa bir sıra numarası
    }

    c.getServer().getStates().setString("eriyen_zemin", JSON.stringify({ boyut: BOYUT, alan: [X1, Z1, X2, Z2], kat: KAT, tur: tur, blok: blok }));
}
```
