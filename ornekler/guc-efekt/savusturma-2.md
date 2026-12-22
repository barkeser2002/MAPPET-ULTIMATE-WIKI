# Örnek: Savuşturma

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](savusturma.md) · [sonraki](savusturma-3.md)

```javascript
// Eşya: savuşturma penceresini açar
function main(c)
{
    var p = oyuncu(c);

    if (!p || !hazirMi(p, "savustur_bekleme", AYAR.bekleme)) return;

    PENCERE[String(p.getName())] = Date.now();

    p.swingArm();
    fx(p.getWorld(), "sweepAttack", ileri(goz(p), p.getLook(), 1), 1, 0, 0);
    ses(p.getWorld(), "item.armor.equip_iron", goz(p), 0.7, 1.4);
}

// entity_attacked tetikleyicisi: sunucudaki her saldırıda çalışır, erken çıkmak önemli
function saldiri(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ad = String(p.getName()), acilis = PENCERE[ad];

    if (!acilis) return;

    var gecen = Date.now() - acilis;

    if (gecen > AYAR.pencere)
    {
        delete PENCERE[ad];
        return;
    }

    var saldiran = c.getObject();

    if (!saldiran || saldiran.isSame(p)) return;        // düşme, ateş gibi hasarlar savuşturulmaz

    delete PENCERE[ad];         // bir pencere bir vuruşu karşılar
    c.cancel();
    karsilik(c, p, saldiran, gecen <= AYAR.kusursuz);
}
```
