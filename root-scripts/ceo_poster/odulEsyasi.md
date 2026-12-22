# ceo_poster.js — odulEsyasi() (satır 167)

[← ceo_poster.js](index.md) · [← Master](../../wiki.md)

```javascript
function odulEsyasi(o)
{
    if (o.ozel === "ceo") return makePoster();
    if (o.ozel === "kaybolma") return mappet.createItemNBT(KAYBOLMA_NBT);
    return mappet.createItemNBT(o.nbt);
}
```
