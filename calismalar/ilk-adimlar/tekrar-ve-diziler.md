# İlk adım A8: Tekrar: for döngüsü ve diziler

[← İlk adımlar](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](tekrar-ve-diziler-2.md)

**Süre:** 25 dk · **Önceki:** [A7](kendi-fonksiyonun.md) · **Sonraki:** [A9](hatirlama.md)

## Sayarak tekrar

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    for (var i = 1; i <= 5; i++)
    {
        p.send("§7Satır " + i);
    }
}
```

Parantezin üç bölümü: `var i = 1` nereden başla, `i <= 5` ne sürece devam et, `i++` her turda bir artır. İçerisi beş kez çalışır, `i` sırayla 1, 2, 3, 4, 5 olur.

Beş tur aynı anda, gözle görülmeyecek kadar kısa sürede biter. `for` beklemek için değildir; bekletme [A11](bekletme.md)'de.

## Dizi: sıralı kutular

Dizi, birden çok değeri sırayla tutan tek kutudur. Köşeli parantezle yazılır ve saymaya **sıfırdan** başlanır:

```javascript
var ODULLER = ["minecraft:apple", "minecraft:bread", "minecraft:cookie", "minecraft:diamond"];

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    p.send("§7Kaç ödül var: §f" + ODULLER.length);     // 4
    p.send("§7İlk ödül: §f" + ODULLER[0]);             // elma
    p.send("§7Son ödül: §f" + ODULLER[ODULLER.length - 1]);

    for (var i = 0; i < ODULLER.length; i++)
    {
        p.send("§8" + (i + 1) + ". §f" + ODULLER[i]);
    }

    var sira = Math.floor(Math.random() * ODULLER.length);

    p.giveItem(mappet.createItem(ODULLER[sira], 1));
    p.send("§aŞansına çıkan: §f" + ODULLER[sira]);
}
```
