# Hata avı H24: Kendini de vuran alan hasarı

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](ayni-varlik-2.md)

**Düzey:** orta · **Konu:** [hedefleme](../../rehberler/hedefleme/index.md) · **Önceki:** [B8](../baslangic/yakindakileri-say.md)

## Hatalı kod

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var s = p.getPosition();
    var liste = c.getWorld().getEntities(s.x, s.y, s.z, 6);

    for (var i = 0; i < liste.size(); i++)
    {
        var e = liste.get(i);

        if (e === p) continue;                 // kendimi atla
        if (!e.isLivingBase()) continue;

        e.damageAs(p, 8);
    }
}
```

## Belirti

Çevredekiler hasar alıyor, doğru. Yeteneği kullanan oyuncu da alıyor.

## İpucu

`p` sana `getSubject()` ile geldi, `e` ise `getEntities()` ile. İkisi aynı oyuncuyu gösteriyor. Aynı **nesne** mi?

## Neden

Mappet, oyundaki varlığı scripte vermeden önce bir sarmalayıcı nesneyle kaplar ve bunu her çağrıda yeniden yapar. `===` iki nesnenin aynı nesne olup olmadığına bakar. Aynı oyuncuyu saran iki ayrı sarmalayıcı eşit değildir.

Aynı şey `==` ile ve dizide `indexOf(p)` ile de olur: ikisi de bulamaz.

## Düzeltilmiş

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var s = p.getPosition();
    var liste = c.getWorld().getEntities(s.x, s.y, s.z, 6);

    for (var i = 0; i < liste.size(); i++)
    {
        var e = liste.get(i);

        if (e.isSame(p)) continue;
        if (!e.isLivingBase()) continue;

        e.damageAs(p, 8);
    }
}
```
