# İlk adım A7: Kendi fonksiyonunu yaz

[← İlk adımlar](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](kendi-fonksiyonun-2.md)

**Süre:** 20 dk · **Önceki:** [A6](karar-verme.md) · **Sonraki:** [A8](tekrar-ve-diziler.md)

## Neden

Aynı üç satırı dört yerde yazdığını düşün. Birini değiştirince dördünü birden değiştirmen gerekir ve biri unutulur. Fonksiyon, bir işe ad takmaktır: bir kez yazarsın, adıyla çağırırsın.

```javascript
function basari(p, yazi)
{
    p.sendActionBar("§a" + yazi);
    p.playStaticSound("minecraft:entity.experience_orb.pickup", 1.0, 1.0);
}

function hata(p, yazi)
{
    p.sendActionBar("§c" + yazi);
    p.playStaticSound("minecraft:entity.villager.no", 1.0, 1.0);
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    if (p.getHunger() >= 20) { hata(p, "Karnın zaten tok."); return; }

    p.setHunger(20);
    basari(p, "Afiyet olsun!");
}
```

- `basari` ve `hata` kendiliğinden çalışmaz; `main` çağırınca çalışır.
- Parantezdeki `p, yazi` fonksiyonun istediği bilgilerdir (argüman). Çağırırken aynı sırayla verilir.
- Fonksiyonların dosyadaki sırası önemli değildir.

## Cevap veren fonksiyon

`return` ardından bir değer yazarsan fonksiyon o değeri geri verir. Çağrının kendisi o değerin yerine geçer:

```javascript
function kalp(can)
{
    return Math.ceil(can / 2);
}

function durum(p)
{
    var k = kalp(p.getHp());

    if (k <= 3) return "§ctehlikede";
    if (k <= 7) return "§eyaralı";

    return "§asağlam";
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    p.send("§7" + kalp(p.getHp()) + " kalbin var, durumun: " + durum(p));
}
```

`return` satırından sonrası çalışmaz. Bu yüzden `durum` içinde `else` yazmaya gerek yok.
