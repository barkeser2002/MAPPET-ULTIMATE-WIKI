# PolatCiftPortal.js — hasarVer() (satır 711)

[← PolatCiftPortal.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  GEÇİŞ: alt portala "girer" -> hasar -> üst portaldan çıkar -> yavaş süzülür
// ---------------------------------------------------
function hasarVer(c, sahip, q)
{
    var once = Number(q.getHp());

    try { q.damage(HASAR); } catch (err) {}

    if (Number(q.getHp()) < once) return;

    try { q.damageAs(sahip, HASAR); } catch (err2) {}

    if (Number(q.getHp()) < once) return;

    // Son çare: canı doğrudan düşür
    try { q.setHp(Math.max(0, once - HASAR)); } catch (err3) {}
}
```
