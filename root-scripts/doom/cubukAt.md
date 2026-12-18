# doom.js — cubukAt() (satır 2572)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Q ile atilan yetenek esyasi: yere dusmez, secim menusu acilir
function cubukAt(c)
{
    var p = c.getSubject();

    try { var ei = c.getValue("entityItem"); if (ei) ei.remove(); } catch (err) {}

    if (!p || !p.isPlayer()) return;

    var r = rtAl(p);

    r.cubukImza = [];

    try { cubukKur(p, r, true); } catch (e1) {}

    try { panelAc(c, p); } catch (e2) { hataYaz("cubukAt", e2); }
}
```
