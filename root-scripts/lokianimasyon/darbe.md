# lokianimasyon.js — darbe() (satır 148)

[← lokianimasyon.js](index.md) · [← Master](../../wiki.md)

```javascript
// K\u0131sa s\u00fcreli "darbe" (0..1): s\u00fcrekli dalgan\u0131n sadece tepe noktalar\u0131nda y\u00fckselir (jestler i\u00e7in)
function darbe(x, keskin)
{
    return Math.pow(Math.max(0, Math.sin(x)), keskin);
}
```
