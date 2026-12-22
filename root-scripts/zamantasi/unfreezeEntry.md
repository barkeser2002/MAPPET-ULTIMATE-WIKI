# zamantasi.js — unfreezeEntry() (satır 627)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function unfreezeEntry(en)
{
    var e = en.kind === "living" && en.player ? PL[en.name] : en.e;

    if (e === undefined || e === null) return;

    if (en.kind === "proj")
    {
        e.setMotion(en.mx, en.my, en.mz);
        return;
    }

    e.unlockPosition();

    if (en.player) e.unlockRotation();
    else if (en.ai) e.setAIEnabled(true);
}
```
