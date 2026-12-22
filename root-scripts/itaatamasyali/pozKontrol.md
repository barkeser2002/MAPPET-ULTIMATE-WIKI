# itaatamasyali.js — pozKontrol() (satır 266)

[← itaatamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// Egik beklerken poz bozulduysa (morph degistiyse) yeniden uygular.
function pozKontrol(hedef, states)
{
    if (!A.govde || Number(states.getNumber(K_MORPHVAR)) !== 1) return;

    try
    {
        var m = hedef.getMorph();

        if (m === null || m === undefined || morphNbt(m).indexOf(A.poz) < 0) pozVer(hedef, states);
    }
    catch (err) {}
}
```
