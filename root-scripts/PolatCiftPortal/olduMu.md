# PolatCiftPortal.js — olduMu() (satır 742)

[← PolatCiftPortal.js](index.md) · [← Master](../../wiki.md)

```javascript
function olduMu(q)
{
    try
    {
        if (Number(q.getHp()) <= 0) return true;

        return !!q.getMinecraftEntity().field_70128_L;   // isDead
    }
    catch (err)
    {
        return false;
    }
}
```
