# itaatamasyali.js — pozKaldir() (satır 248)

[← itaatamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// Govdeyi eski haline dondurur (kaydedilen morph'u geri yukler).
function pozKaldir(hedef, states)
{
    if (Number(states.getNumber(K_MORPHVAR)) !== 1) return;

    try
    {
        var eski = String(states.getString(K_MORPH));

        if (eski.length > 0) hedef.setMorph(mappet.createMorph(eski));
        else hedef.setMorph(null);
    }
    catch (err) {}

    states.setNumber(K_MORPHVAR, 0);
    states.setString(K_MORPH, "");
}
```
