# Hata avı H21: Bedelsiz satın alma

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](parantezsiz-if-2.md)

**Düzey:** başlangıç · **Konu:** if ve bloklar · **Önceki:** [A6](../ilk-adimlar/karar-verme.md)

## Hatalı kod

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    if (p.getXpLevel() < 10)
        p.send("§c10 seviye gerekir.");
        return;

    p.setXp(p.getXpLevel() - 10, 0);
    p.giveItem(mappet.createItem("minecraft:diamond"));
}
```

## Belirti

Seviyesi yetmeyen "10 seviye gerekir" yazısını görüyor, doğru. Seviyesi yeten ise hiçbir şey görmüyor: ne mesaj, ne elmas, ne hata.

## İpucu

Girintiyi yok say ve satırları sola yaslayıp yeniden oku. `return` kime ait?

## Neden

Süslü parantez yoksa `if` yalnızca kendisinden sonraki **bir** cümleyi kapsar. `return` koşula ait değildir, her oyuncuda çalışır ve fonksiyonu bitirir. Alttaki iki satıra hiç ulaşılmaz.

Girinti insan içindir. JavaScript boşluklara bakmaz; kod içeride göründüğü için koşula aitmiş gibi okunur, ama değildir.

## Düzeltilmiş

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    if (p.getXpLevel() < 10)
    {
        p.send("§c10 seviye gerekir.");
        return;
    }

    p.setXp(p.getXpLevel() - 10, 0);
    p.giveItem(mappet.createItem("minecraft:diamond"));
}
```
