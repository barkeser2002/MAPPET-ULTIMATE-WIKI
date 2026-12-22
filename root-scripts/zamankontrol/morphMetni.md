# zamankontrol.js — morphMetni() (satır 439)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//   ZAMANGAÇ: kayıt motoru (bellek içi halka tampon)
// =====================================================================
function morphMetni(e)
{
    var m = null;

    try { m = e.getMorph(); } catch (err) { return null; }

    if (m === null || m === undefined) return MORPH_YOK;

    try
    {
        var n = mappet.toNBT(m);

        if (n !== null && n !== undefined) return String(n.stringify());
    }
    catch (e1) {}

    try { return String(m.toNBT()); } catch (e2) {}

    return null;     // okunamadı: bu kare için morph yönetilmez
}
```
