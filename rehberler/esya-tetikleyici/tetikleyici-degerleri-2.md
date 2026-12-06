# Rehber: Eşya tetikleyicilerinin scripte gönderdikleri

[← Scriptli eşyalar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](tetikleyici-degerleri.md)

```javascript
function main(c)
{
    var hasar = c.getValue("damage");

    if (hasar !== null && c.getObject() && c.getObject().isPlayer())
    {
        vurusla(c, c.getObject(), c.getSubject());   // AttackEntity: vuran, vurulan
        return;
    }

    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    if (c.getObject()) varligaTikla(c, p, c.getObject());   // InteractWithEntity
    else if (c.getValue("block") !== null) blogaTikla(c, p);   // InteractWithBlock
    else havayaTikla(c, p);                                   // InteractWithAir
}
```

`c.cancel()` asıl olayı iptal eder: `InteractWithBlock` içinde çağrılırsa sandık açılmaz ya da blok konmaz, `AttackEntity` içinde çağrılırsa vuruşun hasarı işlemez, `BreakBlock` içinde blok kırılmaz. Elde tutma ve tick tetikleyicilerinde iptal edilecek bir olay yoktur.

Kaynak scriptler: [`DeicideFreeze.js`](../../scripts/DeicideFreeze/index.md), `Telekinezi.js`, [`TP.js`](../../scripts/TP/index.md)
